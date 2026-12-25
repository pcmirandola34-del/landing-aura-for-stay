// Homio Stay: receita do Zen para as ferramentas de scripts/navegadores/
//
// O que é. O Zen é um navegador feito sobre o Firefox, com o mesmo motor (Gecko)
// e com a interface trocada: as abas ficam numa barra lateral e são separadas em
// espaços. Esta receita diz de onde ele vem, como se desempacota, onde fica o
// programa e o que a medição precisa saber para comandá-lo.
//
// De onde vem. Só do repositório de versões do próprio Zen no GitHub:
//   https://github.com/zen-browser/desktop/releases
// A versão estável em vigor é perguntada ao GitHub na hora. A "twilight", que é a
// versão de testes do Zen, fica de fora. Se o GitHub não responder (ele aceita 60
// perguntas por hora de cada endereço de internet), vale a versão escrita aqui
// embaixo, em FIXA.
//
// O Zen não publica pacote .zip para Windows: publica só o instalador,
// zen.installer.exe. Esse instalador é um pacote 7z com a pasta do programa
// dentro (core/) e, ao lado dela, o setup.exe, que é quem instalaria. A receita
// abre o pacote com o 7-Zip e tira de lá só a pasta core/. O instalador não é
// rodado em momento nenhum, e o setup.exe nem sai do pacote. Nada é instalado no
// Windows.
//
// O que a receita confere antes de dar o navegador por baixado:
//   - a soma de verificação (SHA-256) do instalador, contra a que o GitHub
//     publica para o arquivo. Para a versão fixa, a soma está escrita aqui;
//   - a assinatura digital do zen.exe, que tem de valer. Em 24/12/2026 quem
//     assina é o certificado "Open Source Developer Oscar Gonzalez Moreno".
// Se uma das duas não conferir, o que foi baixado é apagado e a receita para.
//
// Como se roda. A receita não se roda sozinha: quem a carrega é o baixar.cjs.
//   node scripts/navegadores/baixar.cjs zen             baixa e desempacota (uns 120 MB de download)
//   node scripts/navegadores/baixar.cjs zen --de-novo   apaga o que havia e baixa outra vez
//   node scripts/navegadores/baixar.cjs --lista         mostra se já está baixado e onde
//
// Onde fica: na pasta dos navegadores portáteis (ver apoio.cjs), em zen/:
//   zen/core/zen.exe     o programa, com o resto do navegador em volta
//   zen/receita.json     gravado por último: versão, endereço, soma e quem assinou
// Sem o receita.json o navegador não conta como baixado. Assim, uma rodada
// interrompida no meio não deixa um navegador pela metade passando por inteiro.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PAGINA = 'https://github.com/zen-browser/desktop/releases';
const LISTA = 'https://api.github.com/repos/zen-browser/desktop/releases/latest';
const DEPOSITO = 'https://github.com/zen-browser/desktop/releases/download/';
const INSTALADOR = 'zen.installer.exe'; // o do Windows de 64 bits (x64). O de ARM é outro arquivo

// A versão usada quando o GitHub não responde: a estável de 24/12/2026, feita
// sobre o Firefox 162.0.2, com a soma de verificação que o GitHub publica para o
// instalador dela.
const FIXA = { versao: '1.28b', soma: '5f29eb21ebc749bda9d576b6dc0145c1218dab2ce83c2410ac7c06fff45c2f17' };

const MARCA = 'receita.json';
const enderecoDoInstalador = (versao) => `${DEPOSITO}${versao}/${INSTALADOR}`;

/** A versão estável em vigor, perguntada ao GitHub. Para com erro se a resposta não servir. */
async function versaoDaLista(apoio) {
  const ultima = await apoio.json(LISTA);
  const versao = String(ultima.tag_name || '');
  if (!versao || /twilight/i.test(versao) || ultima.draft || ultima.prerelease) throw new Error(`o GitHub devolveu uma versão que não é a estável: "${versao}"`);
  const instalador = (ultima.assets || []).find((a) => a.name === INSTALADOR);
  if (!instalador) throw new Error(`a versão ${versao} não traz o ${INSTALADOR}`);
  const url = String(instalador.browser_download_url || '');
  if (!url.startsWith(DEPOSITO)) throw new Error(`o instalador da versão ${versao} está em outro endereço (${url}), e não no repositório do Zen`);
  const soma = /^sha256:([0-9a-f]{64})$/i.exec(instalador.digest || '');
  if (!soma) throw new Error(`o GitHub não informou a soma de verificação do instalador da versão ${versao}`);
  return { versao, url, soma: soma[1].toLowerCase() };
}

/** O que tentar, em ordem: a versão que o GitHub informa e, depois, a fixa. */
async function candidatas(apoio) {
  const fixa = { versao: FIXA.versao, url: enderecoDoInstalador(FIXA.versao), soma: FIXA.soma };
  try {
    const daLista = await versaoDaLista(apoio);
    return daLista.versao === FIXA.versao ? [fixa] : [daLista, fixa];
  } catch (e) {
    console.log(`  não li a versão no GitHub (${e.message}): fico com a versão ${FIXA.versao}`);
    return [fixa];
  }
}

/** A soma SHA-256 de um arquivo, em letras minúsculas. */
function somaDoArquivo(arquivo) {
  return new Promise((ok, erro) => {
    const conta = crypto.createHash('sha256');
    fs.createReadStream(arquivo).on('data', (pedaco) => conta.update(pedaco)).on('end', () => ok(conta.digest('hex'))).on('error', erro);
  });
}

/** O valor de uma linha "Chave=valor" de um arquivo .ini do programa, ou ''. */
function doIni(arquivo, chave) {
  try {
    const linha = fs.readFileSync(arquivo, 'utf8').split(/\r?\n/).find((l) => l.startsWith(`${chave}=`));
    return linha ? linha.slice(chave.length + 1).trim() : '';
  } catch (e) {
    return '';
  }
}

/**
 * Tira a pasta core/ de dentro do instalador, sem rodá-lo. O 7-Zip portátil é
 * preparado pelo apoio.cjs na primeira vez em que alguém precisa dele: se outra
 * rodada estiver preparando no mesmo instante, esta pode pegar o 7-Zip pela
 * metade. Por isso uma falha ganha uma segunda tentativa, depois de uma espera.
 */
async function desempacotar(apoio, instalador, pasta) {
  for (let vez = 1; ; vez++) {
    try {
      await apoio.apagar(path.join(pasta, 'core'));
      await apoio.extrair7z(instalador, pasta, { extras: ['core'] });
      return;
    } catch (e) {
      if (vez >= 2) throw e;
      console.log(`  o 7-Zip falhou (${e.message}): espero 8 s e tento outra vez`);
      await apoio.esperar(8000);
    }
  }
}

/** A assinatura digital do programa. Com o computador ocupado a conferência às vezes não responde: nesse caso, repete uma vez. */
async function assinaturaDe(apoio, exe) {
  let assinado = apoio.assinatura(exe);
  if (!assinado.vale && /^não deu para conferir/.test(assinado.estado)) {
    await apoio.esperar(3000);
    assinado = apoio.assinatura(exe);
  }
  return assinado;
}

/** Baixa uma versão, confere, desempacota e grava o receita.json. Para com erro se algo não conferir. */
async function trazer(pasta, apoio, { versao, url, soma }) {
  const instalador = path.join(pasta, '_baixado', INSTALADOR);
  const programa = path.join('core', 'zen.exe');
  fs.rmSync(path.join(pasta, MARCA), { force: true });

  console.log(`  versão ${versao}: ${url}`);
  try {
    // 1. O instalador e a soma de verificação dele. Se uma rodada anterior parou
    //    depois de baixar, o arquivo que ficou serve, desde que a soma confira
    if (!(fs.existsSync(instalador) && (await somaDoArquivo(instalador)) === soma)) {
      await apoio.baixar(url, instalador);
      const baixada = await somaDoArquivo(instalador);
      if (baixada !== soma) {
        fs.rmSync(instalador, { force: true });
        throw new Error(`a soma de verificação do instalador (${baixada}) não bate com a publicada (${soma})`);
      }
    }
    console.log(`  soma de verificação: confere com a publicada (${soma})`);

    // 2. Só a pasta core/ sai do pacote
    await desempacotar(apoio, instalador, pasta);
    const exe = path.join(pasta, programa);
    if (!fs.existsSync(exe)) throw new Error('o instalador não trouxe o core/zen.exe');

    // 3. A assinatura digital do programa
    const assinado = await assinaturaDe(apoio, exe);
    if (!assinado.vale) throw new Error(`a assinatura digital do zen.exe não confere (${assinado.estado})`);

    fs.writeFileSync(path.join(pasta, MARCA), JSON.stringify({
      versao,
      firefox: doIni(path.join(pasta, 'core', 'platform.ini'), 'Milestone'),
      url,
      sha256: soma,
      assinadoPor: assinado.quem,
      programa,
      baixadoEm: new Date().toISOString(),
    }, null, 2));
  } catch (e) {
    await apoio.apagar(path.join(pasta, 'core')); // o que não conferiu não fica no disco
    throw e;
  }
  await apoio.apagar(path.join(pasta, '_baixado')); // desempacotado e conferido, o instalador não faz mais falta
}

module.exports = {
  nome: 'zen',
  titulo: 'Zen',
  motor: 'gecko',
  origem: PAGINA,

  /** Caminho inteiro do zen.exe dentro de `pasta`, ou '' se ainda não foi baixado por inteiro. */
  executavel(pasta) {
    try {
      const marca = JSON.parse(fs.readFileSync(path.join(pasta, MARCA), 'utf8'));
      const exe = path.join(pasta, marca.programa);
      return fs.existsSync(exe) ? exe : '';
    } catch (e) {
      return '';
    }
  },

  /** Baixa e desempacota em `pasta`. Não instala nada no sistema. */
  async baixar(pasta, apoio) {
    if (process.platform !== 'win32') throw new Error('esta receita só sabe trazer o Zen para Windows');
    let ultimoErro = null;
    for (const candidata of await candidatas(apoio)) {
      try {
        await trazer(pasta, apoio, candidata);
        return;
      } catch (e) {
        ultimoErro = e;
        console.log(`  a versão ${candidata.versao} não serviu: ${e.message}`);
      }
    }
    throw ultimoErro;
  },

  /**
   * O que o motor tem de chamar antes de abrir o Zen: receita.antesDeAbrir(puppeteer()).
   *
   * O Zen se apresenta à automação com o nome "zen". O Puppeteer 23 só trata como
   * Firefox o navegador que se apresenta com o nome "firefox": a qualquer outro
   * ele pede também os eventos do Chrome (a lista subscribeCdpEvents), que o
   * Gecko não conhece. O Zen recusa o pedido e o Puppeteer desiste de abrir, com
   * o erro "Module cdp does not exist". Aqui a lista é esvaziada. Navegador do
   * Chrome não sente falta: ele é comandado por outro caminho, que não passa por
   * essa lista.
   *
   * Recebe o puppeteer-core que o motor usa. Devolve false se este Puppeteer for
   * arrumado de outro jeito e a lista não estiver onde se espera: nesse caso não
   * há o que tirar, e o erro, se ainda existir, aparece na hora de abrir.
   */
  antesDeAbrir(puppeteer) {
    try {
      const principal = Object.values(require.cache).find((modulo) => modulo && modulo.exports === puppeteer);
      const { BidiBrowser } = require(path.join(path.dirname(principal.filename), 'bidi', 'Browser.js'));
      BidiBrowser.subscribeCdpEvents.length = 0;
      return true;
    } catch (e) {
      return false;
    }
  },

  // Conferido em 24/12/2026 com o Zen 1.28b, sem janela, em 390 x 844: a página
  // abriu inteira, sem erro, e desenhou 120 quadros em 1983 ms. Não precisou de
  // argumento nem de preferência a mais. Com janela (--janela), no mesmo dia e no
  // tamanho de computador: 52 conferências certas de 52, 59 quadros por segundo
  // rolando a página e 60 no calendário com o mouse e no carrossel, também sem
  // preferência a mais.
  semJanela: true,
  args: [],
  prefs: {},
  notas: [
    'O motor tem de chamar receita.antesDeAbrir(puppeteer()) antes de abrir o Zen. Sem isso o Zen não abre pelo Puppeteer 23: ele se apresenta com o nome "zen", o Puppeteer não o trata como Firefox e pede eventos do Chrome, que o Zen recusa (erro "Module cdp does not exist").',
    'A versão que o Zen informa à automação é a dele (zen/1.28b). A do Firefox em que ele se baseia fica no receita.json da pasta dele (campo firefox) e aparece no User-Agent da página (Firefox/162.0).',
    'O Zen abre com 3 abas dele. A aba pedida pela automação é a quarta, e veio com o tamanho pedido.',
    'Sem janela, o Zen pula sozinho a tela de boas-vindas. Com janela e perfil novo, o código dele mostra essa tela por cima da página. Na medida com janela de 24/12/2026 a página respondeu a tudo e desenhou a 59 quadros por segundo na rolagem e a 60 no calendário com o mouse e no carrossel, sem preferência a mais. As fotos da medição são só da página: não mostram se a tela de boas-vindas ficou por cima dela na janela. Se ela atrapalhar, passar a preferência zen.welcome-screen.seen com true.',
    'O Zen demora a sair: nas duas vezes medidas não saiu nos 5 s que o Puppeteer espera depois do pedido de fechar. Por isso o motor (motores/gecko.cjs) cria ele mesmo o perfil, espera o Zen sair de verdade e só então apaga o perfil. Com o perfil temporário do Puppeteer, a pasta ficava para trás e a limpeza soltava um erro de arquivo ocupado que derrubava a ferramenta.',
    'Só de rodar, mesmo com perfil temporário, o Zen escreve fora da pasta dele: o atalho Zen.lnk no menu Iniciar do usuário, criado de novo a cada abertura (a medição apaga depois de cada rodada), a chave HKCU\\Software\\Mozilla\\Zen no registro, as pastas vazias %APPDATA%\\zen e %LOCALAPPDATA%\\zen e arquivos de controle em C:\\ProgramData\\Mozilla-1de4eec8-1241-4177-a864-e594e8d1fb38. Apagar a pasta dos navegadores não desfaz isso. O segundo atalho, o da navegação privativa (que saía com o nome quebrado, "{-brand-shortcut-name} Private Browsing.lnk"), deixou de ser criado com a preferência browser.privacySegmentation.createdShortcut, que o motor passa: visto em 24/12/2026.',
    'As preferências de fábrica do Zen mudam a rolagem em relação ao Firefox: o passo da roda do mouse é o dobro (mousewheel.default.delta_multiplier_y = 200) e a rolagem suave usa outra física (general.smoothScroll.msdPhysics). Pesa em medida feita com a roda.',
    'A atualização automática fica desligada pela preferência que o Puppeteer já passa (app.update.disabledForTesting): pelo código do Zen 1.28b ela vale enquanto a automação está ligada. Foi lido no código, e não visto rodando.',
  ],
};
