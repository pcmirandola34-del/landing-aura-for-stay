// Homio Stay: o calendário do topo, com o mouse de verdade
//
// Confere o pisca por canal do mapa de reservas: sozinho, os três canais se
// revezam (um aceso por vez, com as reservas dele); com o mouse numa reserva,
// só ela e o canal dela acendem e o revezamento sai de cena; ao sair, o revezamento volta. Fotografa cada momento em .tmp/calendario/.
//
//   node scripts/sonda/calendario.cjs
//
// Sai com código 1 se algo falhar. Precisa do Chrome (scripts/chrome.cjs).

const fs = require('fs');
const path = require('path');
const { abrir, servir, esperar, RAIZ } = require('../chrome.cjs');

const SAIDA = path.join(RAIZ, '.tmp', 'calendario');
fs.mkdirSync(SAIDA, { recursive: true });

(async () => {
  const site = await servir();
  const navegador = await abrir({ largura: 1366, altura: 800 });
  let falhas = 0;
  const conferir = (certo, texto) => {
    if (!certo) falhas++;
    console.log(`${certo ? 'ok    ' : 'FALHOU'}  ${texto}`);
  };
  try {
    const pagina = await navegador.newPage();
    await pagina.setViewport({ width: 1366, height: 800, deviceScaleFactor: 2 });
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(e.message));
    await pagina.goto(site.url);
    await pagina.mouse.move(5, 790);
    await esperar(3200);

    const foto = async (nome) => {
      // Sem captureBeyondViewport a janela não muda de tamanho, e o painel não sai da inclinação
      await pagina.screenshot({ path: path.join(SAIDA, `${nome}.png`), captureBeyondViewport: false, clip: { x: 700, y: 120, width: 640, height: 520 } });
    };
    const estado = () => pagina.evaluate(() => {
      const mapa = document.querySelector('.mapa');
      return {
        sozinho: ['direto', 'ota1', 'ota2'].map((c) => (mapa.classList.contains(`mapa--vez-${c}`) ? 1 : 0)),
        acesas: [...document.querySelectorAll('.mapa__reserva--acesa')].map((r) => r.textContent.trim()),
        canal: [...document.querySelectorAll('.mapa__canal--aceso')].map((c) => c.textContent.trim()),
      };
    });

    // Uma volta e um pouco, de 150 em 150 ms: quais canais chegaram a acender
    const vistos = new Set();
    const juntos = [];
    for (let i = 0; i < 34; i++) {
      const e = await estado();
      const acesos = e.sozinho.map((v, k) => (v > 0.6 ? k : -1)).filter((k) => k >= 0);
      acesos.forEach((k) => vistos.add(k));
      if (acesos.length > 1) juntos.push(acesos);
      if (acesos.length === 1 && !fs.existsSync(path.join(SAIDA, `sozinho-${acesos[0]}.png`)) && e.sozinho[acesos[0]] > 0.9) await foto(`sozinho-${acesos[0]}`);
      await esperar(150);
    }
    conferir(vistos.size === 3 && !juntos.length, `sozinho: ${vistos.size} dos 3 canais acenderam, um de cada vez`);

    // Mouse sobre a reserva da Júlia (site próprio)
    const julia = await pagina.evaluateHandle(() => [...document.querySelectorAll('.mapa__reserva')].find((r) => r.textContent.trim() === 'Júlia'));
    const c = await julia.boundingBox();
    await pagina.mouse.move(c.x + c.width / 2, c.y + c.height / 2, { steps: 12 });
    await esperar(900);
    await pagina.mouse.move(c.x + c.width / 2 + 1, c.y + c.height / 2);
    await esperar(400);
    const sobre = await estado();
    await foto('mouse-julia');
    conferir(sobre.acesas.join() === 'Júlia' && sobre.canal.join() === 'Site próprio', `mouse na Júlia: acesa "${sobre.acesas}", canal "${sobre.canal}"`);
    conferir(sobre.sozinho.every((v) => v === 0), 'o revezamento saiu de cena com o mouse dentro');

    // De uma reserva a outra, de outro canal
    const carla = await pagina.evaluateHandle(() => [...document.querySelectorAll('.mapa__reserva')].find((r) => r.textContent.trim() === 'Carla'));
    const d = await carla.boundingBox();
    await pagina.mouse.move(d.x + d.width / 2, d.y + d.height / 2, { steps: 12 });
    await esperar(700);
    await pagina.mouse.move(d.x + d.width / 2 + 1, d.y + d.height / 2);
    await esperar(400);
    const outra = await estado();
    await foto('mouse-carla');
    conferir(outra.acesas.join() === 'Carla' && outra.canal.join() === 'Airbnb', `mouse na Carla: acesa "${outra.acesas}", canal "${outra.canal}"`);

    // A inclinação: com o mouse nos cantos do topo o painel vira, sem alargar a página
    for (const [nome, x, y] of [['esquerda', 60, 110], ['direita', 1330, 600]]) {
      await pagina.mouse.move(x, y, { steps: 6 });
      await esperar(1300);
      const t = await pagina.evaluate(() => ({
        sim: document.querySelector('.mapa').classList.contains('mapa--inclina'),
        graus: parseFloat((/rotateY\(([-\d.]+)/.exec(document.querySelector('.mapa__inclina').style.transform) || [])[1]),
        sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
      await foto(`inclina-${nome}`);
      conferir(t.sim && Math.abs(t.graus) > 9 && t.sobra <= 0, `mouse à ${nome}: inclina (${t.graus} graus), sem alargar a página`);
    }

    // Fora: tudo apaga e o revezamento volta
    await pagina.mouse.move(40, 790, { steps: 8 });
    await esperar(2500); // a mola assenta
    let voltou = false;
    for (let i = 0; i < 34 && !voltou; i++) {
      await esperar(150);
      voltou = (await estado()).sozinho.some((v) => v > 0.6);
    }
    const fora = await estado();
    const deFrente = await pagina.evaluate(() => !document.querySelector('.mapa--inclina'));
    conferir(!fora.acesas.length && !fora.canal.length && voltou && deFrente, 'mouse fora: nada aceso à mão, o revezamento voltou e o painel está de frente');
    conferir(!erros.length, `erros de JavaScript: ${erros.join('; ') || 'nenhum'}`);
  } finally {
    await navegador.close();
    await site.fechar();
  }
  process.exit(falhas ? 1 : 0);
})();
