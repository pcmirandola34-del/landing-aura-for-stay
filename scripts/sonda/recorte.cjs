// Recorte da Homio Stay: abre a página por um servidor local, rola até um
// elemento e fotografa só ele, ampliado, para olhar um detalhe de perto (o mapa
// de reservas do topo, a conta da comissão, um cartão de plano).
//
// Como rodar (de qualquer pasta; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/sonda/recorte.cjs <seletor> [nome] [largura] [tema] [ampliação] [espera em ms] [folga em px] [altura da janela]
//   node scripts/sonda/recorte.cjs ".mapa" mapa 1440 claro 2 4000
//   node scripts/sonda/recorte.cjs ".conta" conta 390 claro 3
//   node scripts/sonda/recorte.cjs "#reservas" reservas 1440 claro 1 3500 0 2600
// A espera é o tempo entre a página ficar pronta e a foto (padrão 3500 ms,
// para as entradas terminarem). A folga é quanto sobra em volta do elemento.
// O recorte não passa da janela: para um elemento alto, aumente a altura dela.
// Com --pairar=<seletor> em qualquer posição, o mouse para em cima desse
// elemento antes da foto (o efeito de passar o mouse):
//   node scripts/sonda/recorte.cjs ".vitrine" pairar 1440 claro 1 4500 0 1500 --pairar=".ficha:nth-child(2)"
// Com --pasta <caminho>, fotografa outra cópia da página (ver scripts/chrome.cjs).
// Fotos em <projeto>/.tmp/recorte/.

const fs = require('fs');
const path = require('path');
const { abrir, servir, esperar: dormir, RAIZ } = require('../chrome.cjs');

const SAIDA = path.join(RAIZ, '.tmp', 'recorte');
fs.mkdirSync(SAIDA, { recursive: true });

const args = process.argv.slice(2);
const pairar = (args.find((a) => a.startsWith('--pairar=')) || '').slice('--pairar='.length);
const [seletor, nome = 'recorte', largura = '1440', tema = 'claro', ampliar = '2', espera = '3500', folga = '24', altura = ''] = args.filter((a) => !a.startsWith('--pairar='));
if (!seletor) { console.log('Uso: node scripts/sonda/recorte.cjs <seletor> [nome] [largura] [tema] [ampliação] [espera em ms] [folga em px] [altura da janela]'); process.exit(1); }

(async () => {
  const site = await servir();
  const browser = await abrir({ largura: Number(largura), altura: Number(altura) || (Number(largura) < 700 ? 844 : 900) });
  try {
    const page = await browser.newPage();
    const L = Number(largura);
    await page.setViewport({ width: L, height: Number(altura) || (L < 700 ? 844 : 900), deviceScaleFactor: Number(ampliar) });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema === 'escuro' ? 'dark' : 'light' }]);
    const erros = [];
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    await page.goto(site.url + 'index.html', { waitUntil: 'load' });
    // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
    for (let t0 = Date.now(); Date.now() - t0 < 15000;) {
      if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) break;
      await dormir(150);
    }
    const achou = await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      // Põe o elemento no meio da janela (sem animação) para as revelações dispararem
      window.scrollTo({ top: Math.max(0, r.top + window.scrollY - (window.innerHeight - r.height) / 2), behavior: 'instant' });
      return true;
    }, seletor);
    if (!achou) { console.log('Elemento não encontrado: ' + seletor); process.exitCode = 1; return; }
    await dormir(Number(espera));
    if (pairar) {
      if (!(await page.$(pairar))) { console.log('Elemento para o mouse não encontrado: ' + pairar); process.exitCode = 1; return; }
      await page.hover(pairar);
      await dormir(900); // as transições de passar o mouse terminarem
    }
    // Recorte dentro da janela (captureBeyondViewport: false): a foto "além da
    // janela" do Chrome refaz a pintura e perde o que é 3D ou está animando.
    // O que passar da altura da janela fica de fora. As medidas do recorte são
    // contadas do começo da página (o puppeteer cruza o recorte com a janela).
    const caixa = await page.evaluate((s, f) => {
      const r = document.querySelector(s).getBoundingClientRect();
      const x = Math.max(0, r.left - f);
      const cima = Math.max(0, r.top - f);                       // dentro da janela
      const baixo = Math.min(window.innerHeight, r.bottom + f);
      return {
        x, y: cima + window.scrollY,
        width: Math.min(document.documentElement.clientWidth - x, r.width + f * 2),
        height: baixo - cima,
      };
    }, seletor, Number(folga));
    if (caixa.width < 1 || caixa.height < 1) {
      console.log('O elemento ficou fora da janela: ' + JSON.stringify(caixa));
      process.exitCode = 1;
      return;
    }
    const arquivo = path.join(SAIDA, `${nome}-${largura}-${tema}.png`);
    await page.screenshot({ path: arquivo, clip: caixa, captureBeyondViewport: false });
    console.log(`${arquivo}  (${Math.round(caixa.width)} x ${Math.round(caixa.height)} px, ampliado ${ampliar}x)`);
    if (erros.length) console.log('erros de console: ' + erros.join(' | '));
  } finally {
    await browser.close();
    await site.fechar();
  }
})().catch((e) => { console.error(e); process.exit(1); });
