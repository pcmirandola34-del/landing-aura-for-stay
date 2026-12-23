// A imagem que aparece quando alguém compartilha o link da Homio Stay (WhatsApp,
// LinkedIn, e-mail): o topo da própria página, em 1200 × 630 px.
//
// Abre a página por um servidor local (do disco o Chrome barra a letra do grifo),
// tira da foto o que não se lê naquele tamanho (menu, subtítulo, botões e a linha
// de prova), põe o logo da Homio e fotografa o título ao lado do mapa de reservas.
// Mudou o título ou o desenho do topo: rodar de novo. Quem aponta para a imagem é
// a linha og:image do <head> do index.html, que só entra quando a página tiver
// endereço público (a imagem precisa de endereço inteiro, com https://). Com a
// linha lá, o caso "previa-do-link" de scripts/varrer/casos.cjs confere o arquivo.
//
// Como rodar (da raiz do projeto; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/marca/previa-do-link.cjs                          grava assets/marca/previa-do-link.jpg
//   node scripts/marca/previa-do-link.cjs --saida=.tmp/marca/previa.jpg   grava em outro lugar, para olhar antes

const fs = require('fs');
const path = require('path');
const { abrir, servir, esperar, RAIZ } = require('../chrome.cjs');

const pedido = (process.argv.find((a) => a.startsWith('--saida=')) || '').slice('--saida='.length);
const SAIDA = pedido ? path.resolve(RAIZ, pedido) : path.join(RAIZ, 'assets', 'marca', 'previa-do-link.jpg');

(async () => {
  const site = await servir();
  const browser = await abrir({ largura: 1200, altura: 630 });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    // Sem movimento: a entrada do topo já chega pronta e o mapa não inclina, então a foto sai sempre igual
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(site.url + 'index.html', { waitUntil: 'load' });
    // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
    for (let t0 = Date.now(); Date.now() - t0 < 15000;) {
      if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) break;
      await esperar(150);
    }
    if (!(await page.$('.hero')) || !(await page.$('.titulo'))) throw new Error('A página não tem o topo (.hero com .titulo): a foto é dele');
    await page.addStyleTag({ content: `
      .cabecalho, .topo, .hero__sub, .hero__acoes, .hero__prova { display: none !important; }
      .hero { box-sizing: border-box; height: 630px; min-height: 0 !important; padding: 132px 0 0 !important; }
      .hero__inner { padding-inline: 56px !important; max-width: none !important; gap: 40px !important; align-items: center !important; grid-template-columns: minmax(0, 1fr) 470px !important; }
      .hero .tarja { font-size: 18px !important; }
      .titulo { font-size: 56px !important; line-height: 1.08 !important; }
      /* O arquivo do logo tem margem transparente: 20 px dela ficam para fora da coluna */
      #logo-da-previa { position: absolute; left: 36px; top: 44px; height: 48px; width: auto; z-index: 5; }` });
    const logo = await page.evaluate(async () => {
      // Logo branco em topo escuro, o de cor em topo claro: decide pela cor do título
      const cor = getComputedStyle(document.querySelector('.titulo')).color.match(/[\d.]+/g).map(Number);
      const claro = (cor[0] * 299 + cor[1] * 587 + cor[2] * 114) / 1000 > 150;
      const img = new Image();
      img.id = 'logo-da-previa';
      img.alt = '';
      img.src = claro ? 'assets/marca/homio-logo-branco.png' : 'assets/marca/homio-logo.png';
      await img.decode();
      document.querySelector('.hero').append(img);
      await document.fonts.ready;
      return img.getAttribute('src');
    });
    // O mapa acende as reservas uma a uma; espera o que ainda estiver andando no topo (até 6 s)
    for (let t0 = Date.now(); Date.now() - t0 < 6000;) {
      const andando = await page.evaluate(() => document.querySelector('.hero').getAnimations({ subtree: true })
        .filter((a) => a.playState === 'running' && a.effect && a.effect.getComputedTiming().iterations !== Infinity).length);
      if (!andando) break;
      await esperar(200);
    }
    await esperar(600);
    const mapa = await page.evaluate(() => { const m = document.querySelector('.mapa'); return !!m && m.getClientRects().length > 0; });
    fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
    // captureBeyondViewport desligado: ligado, a foto refaz a pintura e perde o que é 3D (a inclinação do mapa)
    await page.screenshot({ path: SAIDA, type: 'jpeg', quality: 88, captureBeyondViewport: false });
    console.log(`${SAIDA}: 1200 × 630 px, ${(fs.statSync(SAIDA).size / 1024).toFixed(0)} KB (logo ${logo}; mapa de reservas ${mapa ? 'na foto' : 'FORA da foto'})`);
  } finally {
    await browser.close();
    await site.fechar();
  }
})().catch((e) => { console.error(e); process.exit(1); });
