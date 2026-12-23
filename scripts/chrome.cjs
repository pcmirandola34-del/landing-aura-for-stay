// Onde está o Chrome e como abri-lo. Usado por todas as ferramentas de scripts/.
//
//   const { abrir, servir } = require('../chrome.cjs');
//   const site = await servir();                    // a pasta do projeto, numa porta livre
//   const navegador = await abrir({ largura: 1366, altura: 800 });
//   await pagina.goto(site.url);  ...  await navegador.close(); await site.fechar();
//
// O caminho do Chrome mora só aqui. Para usar outro navegador:
//   CHROME="C:/caminho/chrome.exe" node scripts/...
//
// Outra cópia da página (a de antes de uma mudança, ou uma cópia com um defeito
// plantado para provar que a ferramenta acusa): toda ferramenta que usa este
// arquivo aceita
//   node scripts/... --pasta C:/Temp/copia        (ou --pasta=C:/Temp/copia)
//   HOMIO_PASTA="C:/Temp/copia" node scripts/...
// Caminho inteiro, ou a partir da raiz do projeto. A ferramenta passa a olhar essa
// pasta em tudo: serve a página de lá e grava os relatórios e as fotos na .tmp
// dela, sem tocar nos do projeto. O --pasta é tirado dos argumentos aqui mesmo,
// para as ferramentas de argumento por posição não tropeçarem nele.
//
// O puppeteer-core vem de scripts/sonda: na primeira vez neste computador,
//   npm install --prefix scripts/sonda

const fs = require('fs');
const http = require('http');
const path = require('path');

// A raiz do projeto, onde este arquivo mora, e a pasta da página que a ferramenta
// olha (RAIZ): a mesma, a não ser que se peça outra cópia
const PROJETO = path.resolve(__dirname, '..');

function pastaPedida() {
  const a = process.argv;
  for (let i = 2; i < a.length; i++) {
    if (a[i] === '--pasta' && a[i + 1]) return a.splice(i, 2)[1];
    if (a[i].startsWith('--pasta=')) return a.splice(i, 1)[0].slice('--pasta='.length);
  }
  return process.env.HOMIO_PASTA || '';
}

const RAIZ = ((pedida) => {
  if (!pedida) return PROJETO;
  const pasta = path.resolve(PROJETO, pedida);
  if (!fs.existsSync(path.join(pasta, 'index.html'))) {
    console.error(`Não achei index.html em ${pasta} (pedida com --pasta ou HOMIO_PASTA).`);
    process.exit(1);
  }
  return pasta;
})(pastaPedida());

const CANDIDATOS = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const CHROME = CANDIDATOS.find((c) => fs.existsSync(c));

function puppeteer() {
  try {
    return require(path.join(__dirname, 'sonda', 'node_modules', 'puppeteer-core'));
  } catch (e) {
    throw new Error('Falta o puppeteer-core. Rodar: npm install --prefix scripts/sonda');
  }
}

/**
 * Abre o Chrome sem janela. O tamanho vai também em --window-size: sem ele, o
 * Chrome sem janela abre com 800 px de largura e a página se arruma para isso.
 *
 * A barra de rolagem fica escondida, para a página ter a largura pedida inteira
 * e a foto sair sem ela. Com barraDeRolagem: true a janela fica como a de um
 * computador com Windows: a barra aparece e a página perde uns 15 px de largura
 * (o puppeteer também esconde a barra por conta própria, por isso o
 * ignoreDefaultArgs).
 */
async function abrir({ largura = 1366, altura = 800, args = [], barraDeRolagem = false } = {}) {
  if (!CHROME) throw new Error('Não achei o Chrome. Dizer onde está: CHROME="C:/caminho/chrome.exe" node ...');
  return puppeteer().launch({
    executablePath: CHROME,
    headless: 'new',
    defaultViewport: { width: largura, height: altura, deviceScaleFactor: 1 },
    ...(barraDeRolagem ? { ignoreDefaultArgs: ['--hide-scrollbars'] } : {}),
    args: [`--window-size=${largura},${altura}`, ...(barraDeRolagem ? [] : ['--hide-scrollbars']), '--force-color-profile=srgb', ...args],
  });
}

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Endereço da página no disco, para page.goto */
const endereco = (arquivo = 'index.html') => 'file:///' + path.join(RAIZ, arquivo).replace(/\\/g, '/');

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
};

/**
 * Serve a pasta do projeto numa porta livre, como a Vercel serviria. Do disco
 * (file://) o Chrome barra a letra do grifo, por ser de outra "origem".
 * Devolve { url, fechar }. A porta é sorteada: várias ferramentas rodam juntas.
 */
function servir(pasta = RAIZ) {
  const servidor = http.createServer((pedido, resposta) => {
    let caminho = decodeURIComponent(pedido.url.split('?')[0]);
    if (caminho.endsWith('/')) caminho += 'index.html';
    const arquivo = path.join(pasta, caminho);
    if (!arquivo.startsWith(pasta) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
      resposta.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      resposta.end('não achei');
      return;
    }
    resposta.writeHead(200, { 'content-type': TIPOS[path.extname(arquivo).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(arquivo).pipe(resposta);
  });
  return new Promise((ok) => {
    servidor.listen(0, '127.0.0.1', () => ok({
      url: `http://127.0.0.1:${servidor.address().port}/`,
      fechar: () => new Promise((fim) => { servidor.closeAllConnections?.(); servidor.close(fim); }),
    }));
  });
}

module.exports = { CHROME, PROJETO, RAIZ, abrir, esperar, endereco, puppeteer, servir };
