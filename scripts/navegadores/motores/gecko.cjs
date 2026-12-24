// Homio Stay: o motor que comanda os navegadores feitos sobre o Gecko
// (Firefox, LibreWolf e Zen)
//
// Abre o navegador como um aparelho. O Firefox não tem, por automação, o "modo
// de design responsivo" das ferramentas de desenvolvedor dele: aqui o mesmo
// efeito vem do tamanho e da densidade da página (pelo WebDriver BiDi) e de
// preferências do navegador (tela de toque, barra de rolagem por cima da página
// e User-Agent). Usa o puppeteer-core de scripts/sonda.
//
// Este arquivo não se roda: é usado pelo navegadores.cjs. O que um motor entrega
// está escrito no começo do chromium.cjs. Deste motor não saem o marcador de
// quadros das ferramentas de desenvolvedor, o processador mais lento nem a
// contagem de imagens da placa de vídeo: o Firefox não oferece isso por automação.
//
// O perfil. O navegador abre com perfil novo, criado aqui em
// homio-stay-navegadores/_perfis/ (pasta temporária do sistema), e com
// --no-remote: não conversa com o Firefox de quem usa o computador nem toca no
// perfil dele. Quem apaga o perfil é este motor, depois de o navegador sair de
// verdade. Com o perfil temporário do Puppeteer, um navegador que demora a sair
// (o Zen leva mais de 5 s) deixava o perfil para trás e soltava um erro de
// arquivo ocupado que derrubava a ferramenta.
//
// O nome. O Puppeteer 23 só trata como Firefox o navegador que se apresenta à
// automação com o nome "firefox". O LibreWolf e o Zen se apresentam com o nome
// deles, e a esses o Puppeteer pede também os eventos do protocolo do Chrome, que
// o Gecko não conhece: o navegador recusa ("Module cdp does not exist") e não
// abre. Por isso a lista desses eventos fica vazia enquanto o navegador abre, e
// volta ao que era logo depois (puppeteer-core/lib/cjs/puppeteer/bidi/Browser.js).
//
// O que uma receita pode trazer a mais, para este motor:
//   prefs                       preferências do navegador (about:config)
//   antesDeAbrir(puppeteer)     um ajuste antes de abrir
//   depoisDeAbrir(navegador)    uma espera depois de abrir e antes de criar a aba da página.
//                               Devolve quanto esperou, em ms (o LibreWolf espera o bloqueador
//                               dele soltar a rede)

const fs = require('fs');
const path = require('path');
const { puppeteer } = require('../../chrome.cjs');
const apoio = require('../apoio.cjs');

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Roda `fazer` com a lista de eventos do Chrome vazia, e a devolve no fim. Se este Puppeteer for arrumado de outro jeito, roda sem o ajuste. */
async function semEventosDoChrome(pptr, fazer) {
  let eventos = null;
  try {
    const carregado = Object.values(require.cache).find((m) => m && m.exports === pptr);
    const { BidiBrowser } = require(path.join(path.dirname(carregado.filename), 'bidi', 'Browser.js'));
    if (Array.isArray(BidiBrowser.subscribeCdpEvents)) eventos = BidiBrowser.subscribeCdpEvents;
  } catch (e) { /* abre sem o ajuste: se o erro existir, aparece na hora de abrir */ }
  const guardados = eventos ? eventos.splice(0) : [];
  try { return await fazer(); } finally { if (eventos && !eventos.length) eventos.push(...guardados); }
}

/** Espera o processo do navegador sair. Se passar do prazo, encerra (é um processo que este motor abriu). */
async function sair(processo, prazo = 20000) {
  if (!processo || processo.exitCode !== null) return;
  await Promise.race([new Promise((ok) => processo.once('exit', ok)), esperar(prazo)]);
  if (processo.exitCode === null) { try { processo.kill(); } catch (e) { /* já saiu */ } await esperar(800); }
}

async function abrir({ executavel, receita = {}, aparelho, reduzir = false, janela = false }) {
  const comJanela = janela || receita.semJanela === false;
  const notas = [];
  const pptr = puppeteer();
  const perfis = path.join(apoio.PASTA, '_perfis');
  fs.mkdirSync(perfis, { recursive: true });
  const perfil = fs.mkdtempSync(path.join(perfis, `${receita.nome || 'firefox'}-`));
  const opcoes = {
    browser: 'firefox',
    executablePath: executavel,
    headless: !comJanela,
    defaultViewport: null,
    protocolTimeout: 180000,
    userDataDir: perfil,
    args: ['--no-remote', ...(receita.args || [])],
    // Com a tecla Shift apertada na hora de abrir, o Firefox pergunta se é para
    // entrar no modo de segurança e fica esperando resposta. Isto o faz ignorar a tecla
    env: { ...process.env, MOZ_DISABLE_SAFE_MODE_KEY: '1' },
    extraPrefsFirefox: {
      'ui.prefersReducedMotion': reduzir ? 1 : 0,
      // Tela de toque: a barra de rolagem fica por cima da página, o ponteiro é o
      // dedo (1 = impreciso e sem "passar por cima") e os eventos de toque existem
      ...(aparelho.toque ? { 'ui.useOverlayScrollbars': 1, 'ui.primaryPointerCapabilities': 1, 'ui.allPointerCapabilities': 1, 'dom.w3c_touch_events.enabled': 1 } : {}),
      ...(aparelho.agente ? { 'general.useragent.override': aparelho.agente } : {}),
      // Navegador de teste não deixa atalho no menu Iniciar de quem usa o computador
      // (o da navegação privativa é criado na primeira abertura de um perfil novo)
      'browser.privacySegmentation.createdShortcut': true,
      'browser.shell.checkDefaultBrowser': false,
      'default-browser-agent.enabled': false,
      ...(receita.prefs || {}),
    },
  };
  let navegador = null;
  let processo = null;
  let esperaDaRede = 0;
  const fechar = async () => {
    if (navegador) await navegador.close().catch(() => {});
    await sair(processo);
    await apoio.apagar(perfil).catch(() => {});
  };
  try {
    if (typeof receita.antesDeAbrir === 'function') receita.antesDeAbrir(pptr);
    navegador = await semEventosDoChrome(pptr, () => pptr.launch(opcoes));
    processo = navegador.process();
    if (typeof receita.depoisDeAbrir === 'function') esperaDaRede = await receita.depoisDeAbrir(navegador);
    const pagina = await navegador.newPage();
    await pagina.setViewport({ width: aparelho.largura, height: aparelho.altura, deviceScaleFactor: aparelho.densidade });
    if (aparelho.celular) notas.push('Neste motor o aparelho é imitado pelo tamanho e pela densidade da página e por preferências do navegador (toque, barra de rolagem, User-Agent). É o navegador de computador numa janela do tamanho do celular, e não a versão dele para Android.');
    const versao = await navegador.version(); // "firefox/162.0.2", "zen/1.28b"
    return {
      pagina,
      versao: /^firefox\//i.test(versao) ? versao.replace(/^firefox\//i, 'Gecko (Firefox) ') : `Gecko (${versao.replace('/', ' ')})`,
      comJanela,
      notas,
      esperaDaRede,
      fechar,

      // Gesto de dedo pelo WebDriver BiDi. O roteiro prova, numa página em branco, se
      // o toque chega à página e se rola: se não, ele arrasta com o mouse
      async arrastarDedo(x1, y1, x2, y2, ms = 300) {
        const passos = Math.max(6, Math.round(ms / 24));
        await pagina.touchscreen.touchStart(x1, y1);
        for (let i = 1; i <= passos; i++) {
          await pagina.touchscreen.touchMove(x1 + ((x2 - x1) * i) / passos, y1 + ((y2 - y1) * i) / passos);
          await esperar(ms / passos);
        }
        await pagina.touchscreen.touchEnd();
      },
    };
  } catch (e) {
    await fechar();
    throw e;
  }
}

module.exports = { abrir };
