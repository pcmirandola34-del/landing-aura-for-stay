// Homio Stay: quadros por segundo do calendário do topo, com o mouse andando
//
// O peso.cjs mede a página com o mouse parado. Este mede o que o calendário custa
// em três cenas: parado, com o mouse dando voltas no topo (o painel inclina) e
// com o mouse passeando pelas reservas. Serve para comparar versões na mesma
// hora: cada pasta é medida duas vezes, alternadas, e o número é a média.
//
//   node scripts/sonda/fps.cjs                          esta pasta
//   node scripts/sonda/fps.cjs C:/Temp/antes .          duas versões, alternadas
//   node scripts/sonda/fps.cjs --trabalho .             também o trabalho por quadro (mais demorado)
//   node scripts/sonda/fps.cjs . ".=css:.mapa{color:red}"   a mesma, com um CSS a mais
//
// Colunas: qps (60 é o teto), lentos (% de quadros acima de 25 ms), pior (95% são
// mais rápidos que isto, em ms), maior (o maior engasgo, em ms); com --trabalho, o custo em ms por quadro: página (js, estilo,
// layout, pintura), raster (redesenhar as peças) e gpu (compor). Camadas é quantas
// imagens a placa de vídeo empilha. Com outro programa pesado aberto o qps cai;
// o trabalho por quadro continua servindo para comparar.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { abrir, servir, esperar, RAIZ } = require('../chrome.cjs');

const TIPOS = {
  pagina: ['FunctionCall', 'FireAnimationFrame', 'EventDispatch', 'UpdateLayoutTree', 'Layout', 'Paint', 'PrePaint', 'Layerize', 'Commit'],
  raster: ['RasterTask'],
  gpu: ['DirectRenderer::DrawFrame', 'SkiaOutputSurfaceImplOnGpu::SwapBuffers', 'SkiaOutputSurfaceImplOnGpu::FinishPaintRenderPass'],
};
function somar(eventos, nomes) {
  const linhas = {};
  eventos.forEach((e) => { if (e.ph === 'X' && nomes.includes(e.name)) (linhas[`${e.pid}/${e.tid}`] ||= []).push([e.ts, e.ts + (e.dur || 0)]); });
  let soma = 0;
  for (const l of Object.values(linhas)) {
    l.sort((a, b) => a[0] - b[0]);
    let fim = -Infinity;
    for (const [a, b] of l) { soma += Math.max(0, b - Math.max(a, fim)); fim = Math.max(fim, b); }
  }
  return soma / 1000;
}

// Anda com o mouse dentro da página, um passo por quadro, e conta os quadros
const cena = (page, qual, ms) => page.evaluate((qual, ms) => new Promise((ok) => {
  const hero = document.querySelector('.hero');
  const h = hero.getBoundingClientRect();
  const c = document.querySelector('.mapa').getBoundingClientRect();
  const tempos = [];
  let ultimo = 0;
  let antes = null;
  const t0 = performance.now();
  const q = (t) => {
    if (ultimo) tempos.push(t - ultimo);
    ultimo = t;
    const s = (t - t0) / 1000;
    if (qual !== 'parado') {
      const area = qual === 'topo' ? h : c;
      const x = area.left + area.width * (0.5 + 0.42 * Math.sin(s * 2.1));
      const y = area.top + area.height * (0.5 + 0.38 * Math.sin(s * 3.3));
      const alvo = document.elementFromPoint(x, y) || hero;
      const o = { bubbles: true, pointerType: 'mouse', clientX: x, clientY: y };
      if (antes && antes !== alvo) {
        alvo.dispatchEvent(new PointerEvent('pointerover', o));
        const g = antes.closest('.mapa__grade');
        if (g && !g.contains(alvo)) g.dispatchEvent(new PointerEvent('pointerleave', { ...o, bubbles: false }));
      }
      alvo.dispatchEvent(new PointerEvent('pointermove', o));
      antes = alvo;
    }
    if (t - t0 < ms) return requestAnimationFrame(q);
    const total = tempos.reduce((a, b) => a + b, 0);
    const ordem = [...tempos].sort((a, b) => a - b);
    ok({ n: tempos.length, qps: 1000 * tempos.length / total, lentos: 100 * tempos.filter((v) => v > 25).length / tempos.length, pior: ordem[Math.floor(ordem.length * 0.95)], maior: ordem[ordem.length - 1] });
  };
  requestAnimationFrame(q);
}), qual, ms);

(async () => {
  const trabalho = process.argv.includes('--trabalho');
  const pedidas = process.argv.slice(2).filter((a) => a !== '--trabalho');
  const versoes = (pedidas.length ? pedidas : ['.']).map((v) => {
    const [pasta, css] = v.split('=css:');
    return { nome: css ? `+css ${css.slice(0, 26)}` : (pasta === '.' ? 'esta pasta' : path.basename(pasta)), pasta: path.resolve(RAIZ, pasta), css, medidas: {} };
  });
  const arquivo = path.join(os.tmpdir(), `homio-stay-fps-${process.pid}.json`);
  const navegador = await abrir({ largura: 1406, altura: 940, args: ['--no-first-run', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=d3d11'] });
  try {
    for (let volta = 0; volta < 2; volta++) {
      for (const v of versoes) {
        const site = await servir(v.pasta);
        const page = await navegador.newPage();
        await page.setViewport({ width: 1366, height: 800 });
        await page.goto(site.url, { waitUntil: 'load' });
        if (v.css) await page.addStyleTag({ content: v.css });
        const cdp = await page.createCDPSession();
        let camadas = 0;
        cdp.on('LayerTree.layerTreeDidChange', (e) => { if (e.layers) camadas = e.layers.filter((l) => l.drawsContent).length; });
        await cdp.send('LayerTree.enable');
        await esperar(3200); // a entrada do topo termina
        for (const qual of ['parado', 'topo', 'reservas']) {
          if (trabalho) await page.tracing.start({ path: arquivo, categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'viz', 'gpu'] });
          const q = await cena(page, qual, 2000);
          const m = { qps: q.qps, lentos: q.lentos, pior: q.pior, maior: q.maior, camadas };
          if (trabalho) {
            await page.tracing.stop();
            const { traceEvents } = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
            for (const [t, nomes] of Object.entries(TIPOS)) m[t] = somar(traceEvents, nomes) / q.n;
          }
          console.log(`  ${v.nome}, ${qual}: ${q.qps.toFixed(0)} qps, ${q.lentos.toFixed(0)}% lentos, ${camadas} camadas`);
          (v.medidas[qual] ||= []).push(m);
        }
        await page.close();
        await site.fechar();
      }
    }
  } finally {
    await navegador.close();
    fs.rmSync(arquivo, { force: true });
  }
  const colunas = ['qps', 'lentos', 'pior', 'maior', ...(trabalho ? ['pagina', 'raster', 'gpu'] : []), 'camadas'];
  for (const qual of ['parado', 'topo', 'reservas']) {
    console.log(`\n${qual.padEnd(34)}${colunas.map((c) => c.padStart(9)).join('')}`);
    for (const v of versoes) {
      const l = v.medidas[qual];
      console.log(v.nome.padEnd(34) + colunas.map((c) => (l.reduce((a, m) => a + m[c], 0) / l.length).toFixed(c === 'qps' || c === 'camadas' || c === 'lentos' ? 0 : 1).padStart(9)).join(''));
    }
  }
})();
