// Fotografa a página no Chrome sem janela, para ver como ela ficou.
//
//   node scripts/foto.cjs                          a primeira tela, em 1366 x 800
//   node scripts/foto.cjs --largura 390 --altura 844
//   node scripts/foto.cjs --seletor "#planos"      a seção, tela por tela
//   node scripts/foto.cjs --telas                  a página inteira, tela por tela
//   node scripts/foto.cjs --movimento              com as animações (o padrão é
//                                                  "reduzir movimento": tudo à vista e parado)
//   node scripts/foto.cjs --nome planos            o nome dos arquivos
//   node scripts/foto.cjs --arquivo 404.html
//   node scripts/foto.cjs --pasta C:/Temp/copia    outra cópia da página (ver scripts/chrome.cjs)
//   node scripts/foto.cjs --ingles                 (só serve à galeria dos desenhos)
//
// As fotos vão para .tmp/fotos/<nome>-<largura>-NN.png, e o programa diz os nomes.
// Cada foto é a janela do navegador, e não um recorte do elemento: o recorte perde
// o 3D do topo.

const fs = require('fs');
const path = require('path');
const { abrir, esperar, servir, RAIZ } = require('./chrome.cjs');

const args = process.argv.slice(2);
const valor = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : padrao;
};
const tem = (nome) => args.includes(`--${nome}`);

const largura = Number(valor('largura', 1366));
const altura = Number(valor('altura', 800));
const seletor = valor('seletor', '');
const arquivo = valor('arquivo', 'index.html');
const nome = valor('nome', seletor ? seletor.replace(/[^a-z0-9]+/gi, '') : 'pagina');
const pasta = path.join(RAIZ, '.tmp', 'fotos');

(async () => {
  fs.mkdirSync(pasta, { recursive: true });
  const site = await servir();
  const navegador = await abrir({ largura, altura });
  try {
    const pagina = await navegador.newPage();
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(e.message));
    pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    if (!tem('movimento')) await pagina.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await pagina.goto(site.url + arquivo, { waitUntil: 'load' });
    await pagina.evaluate(() => (document.fonts ? document.fonts.ready : null));
    await esperar(tem('movimento') ? 2200 : 900);

    const medida = await pagina.evaluate((s) => {
      const el = s ? document.querySelector(s) : null;
      if (s && !el) return null;
      const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho')) || 0;
      const r = el ? el.getBoundingClientRect() : null;
      return {
        topo: el ? r.top + window.scrollY : 0,
        fim: el ? r.bottom + window.scrollY : document.documentElement.scrollHeight,
        total: document.documentElement.scrollHeight,
        cab,
      };
    }, seletor);
    if (!medida) throw new Error(`Não achei ${seletor} na página.`);

    const feitas = [];
    const passo = altura - medida.cab - 40;
    const umaSo = !seletor && !tem('telas');
    let y = seletor ? Math.max(0, medida.topo - medida.cab) : 0;
    for (let n = 1; n <= 40; n++) {
      await pagina.evaluate((alvo) => window.scrollTo({ top: alvo, left: 0, behavior: 'instant' }), y);
      await esperar(tem('movimento') ? 1600 : 350);
      const saida = path.join(pasta, `${nome}-${largura}-${String(n).padStart(2, '0')}.png`);
      await pagina.screenshot({ path: saida, captureBeyondViewport: false });
      feitas.push(saida);
      const real = await pagina.evaluate(() => window.scrollY);
      if (umaSo || real + altura >= medida.fim - 4 || real + altura >= medida.total - 2) break;
      y = real + passo;
    }
    feitas.forEach((f) => console.log(f.replace(/\\/g, '/')));
    if (erros.length) console.log(`ERROS NA PÁGINA (${erros.length}):\n  ${[...new Set(erros)].join('\n  ')}`);
  } finally {
    await navegador.close();
    await site.fechar();
  }
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
