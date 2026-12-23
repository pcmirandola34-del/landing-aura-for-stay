// Medida avulsa da Homio Stay: abre a página por um servidor local, numa largura
// e num tema, espera ficar pronta e imprime o resultado de uma conta feita
// dentro dela (largura de um texto, cor calculada, posição de um bloco).
//
// Como rodar (de qualquer pasta; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/sonda/medir.cjs <largura[xaltura]> <tema> <conta ou arquivo .js> [espera em ms]
//   node scripts/sonda/medir.cjs 1440 claro "document.querySelector('.titulo').offsetWidth"
//   node scripts/sonda/medir.cjs 1440,1024,390c claro "getComputedStyle(document.querySelector('.mapa')).display"
//   node scripts/sonda/medir.cjs 390x844 escuro C:/Temp/minha-conta.js 4000
// A conta é o corpo de uma função: pode ter várias linhas e um `return`; se
// for uma expressão só, o `return` é posto sozinho. Pode usar `await`.
// Várias larguras de uma vez: separe por vírgula (1440,1024,390).
// Um "c" no fim da medida emula celular (tela de toque, sem barra de rolagem
// clássica): 390c ou 390x844c. Sem o "c", a janela tem a barra de rolagem do
// Windows, e a página fica uns 15 px mais estreita que a largura pedida, como
// num computador de verdade.
// Antes, montar a página: node scripts/montar.cjs

const fs = require('fs');
const { servir, esperar: dormir, puppeteer, CHROME } = require('../chrome.cjs');

const [larguras = '1440', tema = 'claro', conta, espera = '2500'] = process.argv.slice(2);
if (!conta) { console.log('Uso: node scripts/sonda/medir.cjs <largura[xaltura]> <tema> <conta ou arquivo .js> [espera em ms]'); process.exit(1); }
let corpo = fs.existsSync(conta) && conta.endsWith('.js') ? fs.readFileSync(conta, 'utf8') : conta;
if (!/\breturn\b/.test(corpo)) corpo = 'return (' + corpo.trim().replace(/;$/, '') + ');';

(async () => {
  if (!CHROME) throw new Error('Não achei o Chrome. Dizer onde está: CHROME="C:/caminho/chrome.exe" node ...');
  const site = await servir();
  // Aqui o Chrome não é aberto pelo abrir() de scripts/chrome.cjs porque ele esconde
  // a barra de rolagem, e esta medida quer a janela como a do computador, com a barra.
  // O caminho do Chrome continua vindo de lá.
  const browser = await puppeteer().launch({
    executablePath: CHROME, headless: 'new', ignoreDefaultArgs: ['--hide-scrollbars'],
    args: ['--window-size=1440,900', '--force-color-profile=srgb'],
  });
  try {
    for (const medida of larguras.split(',')) {
      const celular = /c$/.test(medida);
      const [L, A] = medida.replace(/c$/, '').split('x').map(Number);
      const page = await browser.newPage();
      const erros = [];
      page.on('pageerror', (e) => erros.push('[pageerror] ' + e.message));
      page.on('console', (m) => { if (m.type() === 'error') erros.push('[console] ' + m.text()); });
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema === 'escuro' ? 'dark' : 'light' }]);
      await page.setViewport({ width: L, height: A || (L <= 520 ? Math.round(L * 2.16) : 900), deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
      await page.goto(site.url + 'index.html', { waitUntil: 'load' });
      // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
      for (let t0 = Date.now(); Date.now() - t0 < 15000;) {
        if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) break;
        await dormir(150);
      }
      await dormir(Number(espera));
      const resultado = await page.evaluate(`(async () => { ${corpo} })()`);
      console.log(`--- ${medida} ${tema}`);
      console.log(typeof resultado === 'string' ? resultado : JSON.stringify(resultado, null, 2));
      if (erros.length) console.log('erros: ' + erros.join(' | '));
      await page.close();
    }
  } finally {
    await browser.close();
    await site.fechar();
  }
})().catch((e) => { console.error(e); process.exit(1); });
