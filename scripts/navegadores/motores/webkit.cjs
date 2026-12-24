// Homio Stay: o motor que comanda o WebKit, o motor do Safari
//
// O Safari não existe para Windows. Este motor abre o WebKit que a Playwright
// distribui (ver receitas/webkit.cjs) como um aparelho: tamanho da página,
// densidade da tela, celular (vale a meta viewport), tela de toque, User-Agent e
// a preferência "reduzir movimento". Usa o playwright-core de
// scripts/navegadores/node_modules. Na primeira vez neste computador, na raiz
// do projeto:
//   npm ci --prefix scripts/navegadores
//   node scripts/navegadores/baixar.cjs webkit
//
// Este arquivo não se roda: é usado pelo navegadores.cjs. O que um motor entrega
// está escrito no começo do chromium.cjs:
//   const sessao = await abrir({ executavel, receita, aparelho, reduzir, janela });
//   await sessao.pagina.goto(url);  ...  await sessao.fechar();
// Quem chama já está com a vez (apoio.vez): o motor não a pede.
//
// A página entregue é a da Playwright, sem embrulho. Tudo o que o roteiro usa
// tem nela o mesmo nome que no Puppeteer: goto, url, close, evaluate(funcao,
// umArgumento), screenshot({ path }), mouse.move, mouse.down, mouse.up,
// mouse.click, keyboard.press, click, tap, hover e on('pageerror' | 'console' |
// 'requestfailed' | 'response'). O que se comporta diferente do Puppeteer:
//   - click, tap e hover por seletor. O Puppeteer acha o elemento e age na hora.
//     A Playwright antes espera o elemento existir, estar à vista, parar de se
//     mexer e ser ele mesmo quem recebe o clique (nada por cima). Se isso não
//     acontece, ela esperaria 30 s. Aqui o prazo é PRAZO_DA_ACAO, e o erro que
//     sai diz o que faltou;
//   - tap só existe quando o aparelho tem tela de toque. Sem ela, dá erro;
//   - mouse.wheel não funciona quando o aparelho é celular (a Playwright recusa)
//     e, quando funciona, recebe (deltaX, deltaY), e não um objeto;
//   - touchscreen só tem tap(x, y): não há touchStart, touchMove nem touchEnd;
//   - na escuta de 'console', o aviso vem com type() igual a 'warning' (no
//     Puppeteer é 'warn'). O 'error' é igual nos dois;
//   - screenshot em JPEG: o WebKit só entrega PNG, e a Playwright converte
//     depois. A foto sai certa, e demora mais que nos outros motores.
//
// O que este motor não entrega, porque a Playwright não oferece para o WebKit:
//   arrastarDedo e rolarComDedo   o gesto de dedo de verdade. O WebKit baixado até tem o comando
//                                 de toque no protocolo dele, mas a Playwright só usa o toque
//                                 simples. Quem chama cai no mouse
//   marcador                      o marcador de quadros das ferramentas de desenvolvedor
//   lentidao                      o processador mais lento
//   rastro                        a contagem de imagens da placa de vídeo
//
// O navegador abre com perfil novo, criado pela Playwright na pasta temporária
// do sistema e apagado por ela ao fechar. A variável PLAYWRIGHT_BROWSERS_PATH é
// apontada para a pasta do WebKit portátil antes de a Playwright ser carregada:
// a pasta padrão dela (%LOCALAPPDATA%\ms-playwright) não é criada nem lida.

const fs = require('fs');
const path = require('path');

const PACOTE = path.join(__dirname, '..', 'node_modules', 'playwright-core');
const INSTALAR = 'npm ci --prefix scripts/navegadores';

// Quanto click, tap, hover e screenshot esperam antes de desistir, em ms
const PRAZO_DA_ACAO = 10000;
// O prazo de goto quando quem chama não diz outro: o mesmo do Puppeteer
const PRAZO_DE_NAVEGAR = 30000;

const mesmoArquivo = (a, b) => path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase();

/**
 * Carrega a Playwright com a pasta dos navegadores dela apontada para `pasta`.
 * Ela lê a variável uma vez só, ao ser carregada: por isso vem antes do require.
 */
function playwright(pasta) {
  if (!fs.existsSync(path.join(PACOTE, 'package.json'))) throw new Error(`Falta a Playwright, que é quem comanda o WebKit. Rodar, na raiz do projeto: ${INSTALAR}`);
  process.env.PLAYWRIGHT_BROWSERS_PATH = pasta;
  const { version } = JSON.parse(fs.readFileSync(path.join(PACOTE, 'package.json'), 'utf8'));
  return { webkit: require(PACOTE).webkit, versaoDoPacote: version };
}

async function abrir({ executavel, receita = {}, aparelho, reduzir = false, janela = false }) {
  if (!executavel || !fs.existsSync(executavel)) throw new Error(`Não achei o WebKit em "${executavel}". Para baixar: node scripts/navegadores/baixar.cjs webkit`);
  const comJanela = janela || receita.semJanela === false;
  const notas = [];
  // O programa fica em <pasta dos navegadores>/webkit-<revisão>/
  const { webkit, versaoDoPacote } = playwright(path.dirname(path.dirname(path.resolve(executavel))));

  // Se o programa pedido é o que a Playwright espera achar, ela mesma o localiza
  // e confere antes se falta alguma biblioteca do sistema (e diz qual). Um
  // programa de outro lugar é aberto pelo caminho, sem essa conferência
  const oDela = mesmoArquivo(webkit.executablePath(), executavel);
  const navegador = await webkit.launch({
    ...(oDela ? {} : { executablePath: executavel }),
    headless: !comJanela,
    args: [...(receita.args || [])],
  });
  try {
    const contexto = await navegador.newContext({
      viewport: { width: aparelho.largura, height: aparelho.altura },
      deviceScaleFactor: aparelho.densidade,
      isMobile: !!aparelho.celular,
      hasTouch: !!aparelho.toque,
      // Sem User-Agent pedido, vale o da Playwright para o WebKit: o do Safari num Mac
      ...(aparelho.agente ? { userAgent: aparelho.agente } : {}),
      // Dito nos dois casos: assim a preferência do Windows deste computador não entra na medida
      reducedMotion: reduzir ? 'reduce' : 'no-preference',
    });
    contexto.setDefaultTimeout(PRAZO_DA_ACAO);
    contexto.setDefaultNavigationTimeout(PRAZO_DE_NAVEGAR);
    const pagina = await contexto.newPage();

    if (aparelho.toque) notas.push('Neste motor não há gesto de dedo de verdade: para o WebKit a Playwright só oferece o toque simples. O arrastar é feito com o mouse, e a rolagem com o dedo, com a inércia que ela tem no iPhone, não é medida.');
    if (!aparelho.celular) notas.push('Neste motor a barra de rolagem não ocupa lugar: a página fica com a largura inteira do aparelho, como no Safari de um Mac com a barra por cima da página. Nos navegadores do Chromium desta medição ela perde uns 15 px para a barra.');
    if (aparelho.celular) notas.push('O aparelho é imitado pelo tamanho e pela densidade da página, pela meta viewport, pela tela de toque e pelo User-Agent. É o WebKit de computador no formato do celular: as barras do Safari do iPhone, que mudam a altura da página ao rolar, e a área do recorte da tela não existem aqui.');

    return {
      pagina,
      versao: `WebKit ${navegador.version()} (Playwright ${versaoDoPacote})`,
      comJanela,
      notas,
      // Fecha as páginas, o navegador e o perfil temporário que a Playwright criou
      fechar: () => navegador.close(),
    };
  } catch (e) {
    await navegador.close().catch(() => {});
    throw e;
  }
}

module.exports = { abrir };
