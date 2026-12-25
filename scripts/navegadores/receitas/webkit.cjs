// Homio Stay: receita do WebKit, o motor do Safari, para as ferramentas de scripts/navegadores/
//
// O que é. O Safari não existe para Windows. O que dá para usar num computador
// com Windows é o WebKit, o motor que desenha as páginas dentro do Safari, na
// versão que a Playwright (ferramenta de testes de página, mantida pela
// Microsoft) prepara e distribui para Windows. Esta receita diz de onde ele vem,
// onde fica o programa e o que a medição precisa saber sobre ele. Não é o
// Safari: o que fica de fora está em `notas`, no fim deste arquivo.
//
// De onde vem. Só do caminho oficial da Playwright, em dois passos:
//   1. o pacote playwright-core, do npm, na versão fixa escrita em
//      scripts/navegadores/package.json. O package-lock.json guarda a soma de
//      verificação do pacote, e o npm a confere ao instalar;
//   2. o comando de instalar navegador desse mesmo pacote ("install webkit"),
//      que busca o WebKit no depósito da Playwright (cdn.playwright.dev).
// Cada versão da Playwright só comanda a revisão do WebKit feita para ela. Por
// isso a versão do pacote é fixa, e o WebKit é baixado de novo quando ela muda.
//
// Antes de baixar, uma vez neste computador (Node 20 ou mais novo), na raiz do projeto:
//   npm ci --prefix scripts/navegadores
// O "npm install --prefix scripts/navegadores" não serve no Windows: com
// --prefix, o npm do Windows tenta instalar a pasta em que se está como se ela
// fosse um pacote, e para com erro. Para trocar a versão da Playwright: mudar o
// número no package.json, entrar em scripts/navegadores e rodar "npm install".
//
// Como se roda. A receita não se roda sozinha: quem a carrega é o baixar.cjs.
//   node scripts/navegadores/baixar.cjs webkit             baixa (uns 70 MB de download, 195 MB no disco)
//   node scripts/navegadores/baixar.cjs webkit --de-novo   apaga o que havia e baixa outra vez
//   node scripts/navegadores/baixar.cjs --lista            mostra se já está baixado e onde
//
// Nada é instalado no Windows. A Playwright guardaria os navegadores dela numa
// pasta do usuário (%LOCALAPPDATA%\ms-playwright). Aqui a variável
// PLAYWRIGHT_BROWSERS_PATH a manda guardar na pasta dos navegadores portáteis
// (ver apoio.cjs), em webkit/, e só o WebKit é pedido: o Chromium e o Firefox da
// Playwright não vêm. Não se roda o "install-deps" nem o "--with-deps", que
// pedem permissão de administrador.
//
// Onde fica:
//   webkit/webkit-<revisão>/Playwright.exe   o programa (no Windows)
//   webkit/ffmpeg-<revisão>/                 ajudante de gravar vídeo, que a Playwright traz junto (a medição não usa)
//   webkit/winldd-<revisão>/                 ajudante que confere se falta alguma biblioteca do Windows
//   webkit/.links/                           anotação da Playwright: qual instalação usa esta pasta
//   webkit/receita.json                      gravado por último: versões e onde está o programa
// Sem o receita.json o WebKit não conta como baixado: rodada interrompida no
// meio não deixa um navegador pela metade passando por inteiro. Ele também deixa
// de contar quando a Playwright instalada é de outra versão que a anotada.
//
// A assinatura digital que o baixar.cjs mostra: o programa do WebKit não é
// assinado, e a linha "assinatura" sai como "NÃO CONFERE (NotSigned)". É assim
// que a Playwright o distribui. A garantia de origem aqui é outra: a soma de
// verificação do pacote do npm e o endereço do depósito, escrito dentro dele.

const fs = require('fs');
const path = require('path');

const PACOTE = path.join(__dirname, '..', 'node_modules', 'playwright-core');
const INSTALAR = 'npm ci --prefix scripts/navegadores';
const MARCA = 'receita.json';

/** A Playwright instalada em scripts/navegadores/node_modules: { pasta, versao }, ou null se não está lá. */
function playwright() {
  try {
    const { version } = JSON.parse(fs.readFileSync(path.join(PACOTE, 'package.json'), 'utf8'));
    return { pasta: PACOTE, versao: String(version) };
  } catch (e) {
    return null;
  }
}

/** O que a Playwright instalada diz do WebKit dela: revisão e versão (a do Safari de que ele é a base). */
function doPacote() {
  try {
    const lista = JSON.parse(fs.readFileSync(path.join(PACOTE, 'browsers.json'), 'utf8')).browsers || [];
    const webkit = lista.find((b) => b.name === 'webkit') || {};
    return { revisao: String(webkit.revision || ''), versao: String(webkit.browserVersion || '') };
  } catch (e) {
    return { revisao: '', versao: '' };
  }
}

/** O ambiente em que a Playwright roda: com a pasta dos navegadores dela apontada para `pasta`. */
const ambiente = (pasta) => ({ ...process.env, PLAYWRIGHT_BROWSERS_PATH: path.resolve(pasta) });

module.exports = {
  nome: 'webkit',
  titulo: 'WebKit (motor do Safari)',
  motor: 'webkit',
  origem: 'https://playwright.dev',

  /** Caminho inteiro do programa do WebKit dentro de `pasta`, ou '' se ainda não foi baixado (ou se é de outra versão da Playwright). */
  executavel(pasta) {
    try {
      const marca = JSON.parse(fs.readFileSync(path.join(pasta, MARCA), 'utf8'));
      const instalada = playwright();
      // Playwright de outra versão: o WebKit baixado pode ser de outra revisão, e ela não saberia comandá-lo
      if (instalada && instalada.versao !== marca.playwright) return '';
      const exe = path.join(pasta, marca.programa);
      return fs.existsSync(exe) ? exe : '';
    } catch (e) {
      return '';
    }
  },

  /** Baixa o WebKit para `pasta`, pela Playwright. Não instala nada no sistema. */
  async baixar(pasta, apoio) {
    const instalada = playwright();
    if (!instalada) throw new Error(`falta a Playwright, que é quem baixa e comanda o WebKit. Rodar antes, na raiz do projeto: ${INSTALAR}`);
    const onde = path.resolve(pasta);
    const marca = path.join(onde, MARCA);
    fs.rmSync(marca, { force: true });

    // 1. O download, pelo comando da própria Playwright. O andamento aparece na hora
    console.log(`  Playwright ${instalada.versao}: install webkit, em ${onde}`);
    try {
      apoio.rodar(process.execPath, [path.join(instalada.pasta, 'cli.js'), 'install', 'webkit'], { env: ambiente(onde), stdio: 'inherit' });
    } catch (e) {
      throw new Error(`a Playwright não conseguiu baixar o WebKit (o motivo está nas linhas acima). ${e.message}`);
    }

    // 2. Onde o programa ficou: quem sabe é a Playwright, e o caminho muda de sistema para sistema
    const exe = apoio.rodar(process.execPath, ['-e', `process.stdout.write(require(${JSON.stringify(instalada.pasta)}).webkit.executablePath())`], { env: ambiente(onde) }).trim();
    if (!exe || !fs.existsSync(exe)) throw new Error(`a Playwright diz que o WebKit está em "${exe}", e ele não está lá`);
    if (path.relative(onde, exe).startsWith('..')) throw new Error(`a Playwright pôs o WebKit fora da pasta pedida: ${exe}`);

    fs.writeFileSync(marca, JSON.stringify({
      playwright: instalada.versao, ...doPacote(), programa: path.relative(onde, exe), baixadoEm: new Date().toISOString(),
    }, null, 2));
  },

  semJanela: true,
  args: [],

  // Erros que são deste programa, e não da página: o roteiro tira da conta e
  // escreve como nota, com o motivo
  errosDoPrograma: [
    {
      padrao: /HTTP2 framing layer/i,
      motivo: 'O WebKit para Windows busca as páginas com outra biblioteca de rede (a curl), que o Safari não usa. "Error in the HTTP2 framing layer" é uma falha dela, que aparece de vez em quando numa navegação. Em 24/12/2026 apareceu uma vez, no botão de idioma; na prova feita logo depois, com o mesmo botão e a página parada por dois minutos antes do clique, a página em inglês abriu.',
    },
  ],

  // Frases para o relatório. O que o motor não faz (gesto de dedo, roda do mouse
  // em celular) é dito por ele mesmo, em motores/webkit.cjs
  notas: [
    'Isto é o WebKit, o motor que desenha as páginas dentro do Safari, na versão que a Playwright distribui para Windows. Não é o Safari. Ficam de fora a placa de vídeo e a tela de um iPhone ou de um Mac, a rolagem com o dedo, as barras do Safari que encolhem e esticam a área da página no iPhone, e as letras e os controles de formulário da Apple. O que esta medição mostra é se o motor do Safari entende o HTML, o CSS e o JavaScript da página.',
    'Os quadros por segundo medidos aqui não valem como os do Safari. No Windows a Playwright abre este WebKit com a composição pela placa de vídeo desligada (--disable-accelerated-compositing): todo quadro é desenhado pelo processador deste computador. Fluidez em iPhone ou em Mac só se confere no aparelho.',
    'Este WebKit sai do ramo principal do código do WebKit, que costuma estar à frente do Safari que já chegou aos aparelhos. Um recurso de CSS pode funcionar aqui e ainda faltar no Safari de um iPhone que não foi atualizado.',
    'Este WebKit traz ligada a âncora de rolagem (no CSS, overflow-anchor). Pelas tabelas públicas de compatibilidade lidas em 24/12/2026, o Safari que já chegou aos aparelhos ainda não tem esse recurso. Com ela, a rolagem desta página recua alguns pixels sozinha quando um bloco entra na tela. A rodada de tela em tela anota a parada em que isso aconteceu, e o roda.cjs conta os recuos com a roda do mouse (decisoes/navegadores.md, "A rolagem que recua sozinha").',
  ],
};
