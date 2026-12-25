// Homio Stay: receita do LibreWolf para as ferramentas de scripts/navegadores/
//
// O que é. O LibreWolf é um navegador derivado do Firefox, com o mesmo motor
// (Gecko) e com as proteções de privacidade ligadas de fábrica. Esta receita diz
// de onde ele vem, como se desempacota, onde fica o programa e o que a medição
// precisa saber para comandá-lo.
//
// De onde vem. Do pacote portátil oficial para Windows de 64 bits, um .zip, no
// endereço que a página de instalação do próprio LibreWolf aponta
// (https://librewolf.net/installation/windows/, parte "Portable Version"):
//   https://dl.librewolf.net/librewolf/<versão>/librewolf-<versão>-windows-x86_64-portable.zip
// A versão estável em vigor é lida na hora, na lista de versões que essa mesma
// página indica (https://librewolf.dev/librewolf/bsys6/releases). Se a lista não
// responder, vale a versão escrita aqui embaixo, em FIXA.
//
// O que a receita confere antes de dar o navegador por baixado:
//   - a soma de verificação (SHA-256) do pacote, contra a que o LibreWolf publica
//     ao lado dele (<pacote>.sha256sum). Para a versão fixa, a soma também está
//     escrita aqui, e as duas têm de bater;
//   - a assinatura digital do librewolf.exe, que tem de valer. Quem assina os
//     programas do LibreWolf para Windows é a OSSign (Scheibling Consulting AB),
//     como a página de instalação informa.
// Se uma das duas não conferir, o que foi desempacotado é apagado e a receita para.
//
// Nada é instalado no Windows. O pacote traz um lançador (LibreWolf-Portable.exe),
// um atualizador (LibreWolf-WinUpdater.exe) e dois roteiros de tarefa agendada, e
// nenhum deles é rodado. A medição usa direto o LibreWolf/librewolf.exe, com um
// perfil temporário criado pelo Puppeteer e sempre com --no-remote, para ele não
// conversar com o Firefox de quem usa o computador.
//
// Como se roda. A receita não se roda sozinha: quem a carrega é o baixar.cjs.
//   node scripts/navegadores/baixar.cjs librewolf             baixa e desempacota (uns 175 MB de download)
//   node scripts/navegadores/baixar.cjs librewolf --de-novo   apaga o que havia e baixa outra vez
//   node scripts/navegadores/baixar.cjs --lista               mostra se já está baixado e onde
//
// Onde fica: na pasta dos navegadores portáteis (ver apoio.cjs), em librewolf/:
//   librewolf/pacote/...          o pacote desempacotado, como veio
//   librewolf/receita.json        gravado por último: versão, endereço, soma e onde está o programa
// Sem o receita.json o navegador não conta como baixado. Assim, uma rodada
// interrompida no meio não deixa um navegador pela metade passando por inteiro.
//
// EM QUE PONTO ESTÁ (24/12/2026). Baixar, conferir e desempacotar funcionam, do
// zero. O LibreWolf abre sem janela, obedece à automação e carrega a página. A
// armadilha dele é a primeira navegação de um perfil novo, que fica presa para
// sempre: ver depoisDeAbrir, mais abaixo, que é quem a contorna. Ele também
// esconde da página o pedido de "reduzir movimento": ver escondeReduzirMovimento.

const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');

const PAGINA = 'https://librewolf.net/installation/windows/';
const LISTA = 'https://librewolf.dev/api/v1/repos/librewolf/bsys6/releases/latest';
const DEPOSITO = 'https://dl.librewolf.net/librewolf/';

// A versão usada quando a lista de versões não responde: a estável de 24/12/2026,
// com a soma de verificação que o LibreWolf publicou para o pacote dela. O
// depósito guarda as versões antigas por um tempo, e não para sempre: se esta
// sumir de lá, trocar pela estável do dia (a versão e a soma estão na lista).
const FIXA = { versao: '162.0.1-1', soma: '3ca1bfc67e3dcc41852f99f8f7886d50e6463981d96574d0c7dce2882d704e2d' };

const MARCA = 'receita.json';
const nomeDoPacote = (versao) => `librewolf-${versao}-windows-x86_64-portable.zip`;
const enderecoDoPacote = (versao) => `${DEPOSITO}${versao}/${nomeDoPacote(versao)}`;

/** A versão estável em vigor, lida na lista oficial. Para com erro se a lista não servir. */
async function versaoDaLista(apoio) {
  const ultima = await apoio.json(LISTA);
  const versao = String(ultima.tag_name || '');
  if (!/^\d+(\.\d+)+-\d+$/.test(versao)) throw new Error(`a lista devolveu uma versão que não entendi: "${versao}"`);
  if (ultima.draft || ultima.prerelease) throw new Error(`a versão ${versao} está marcada como rascunho ou como teste`);
  const pacote = (ultima.assets || []).find((a) => a.name === nomeDoPacote(versao));
  if (!pacote) throw new Error(`a versão ${versao} não traz o pacote portátil para Windows de 64 bits`);
  const url = String(pacote.browser_download_url || '');
  if (!url.startsWith(DEPOSITO)) throw new Error(`o pacote da versão ${versao} está em outro endereço (${url}), e não no depósito oficial`);
  return { versao, url };
}

/** O que tentar, em ordem: a versão da lista e, depois, a fixa. */
async function candidatas(apoio) {
  const fixa = { versao: FIXA.versao, url: enderecoDoPacote(FIXA.versao), somaEscrita: FIXA.soma };
  try {
    const daLista = await versaoDaLista(apoio);
    return daLista.versao === FIXA.versao ? [fixa] : [daLista, fixa];
  } catch (e) {
    console.log(`  não li a lista de versões (${e.message}): fico com a versão ${FIXA.versao}`);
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

/** A soma que o LibreWolf publica ao lado do pacote. */
async function somaPublicada(apoio, url, pasta) {
  const arquivo = path.join(pasta, 'pacote.zip.sha256sum');
  try {
    await apoio.baixar(`${url}.sha256sum`, arquivo);
    const achada = /\b[0-9a-f]{64}\b/i.exec(fs.readFileSync(arquivo, 'utf8'));
    if (!achada) throw new Error(`o arquivo ${url}.sha256sum não traz uma soma SHA-256`);
    return achada[0].toLowerCase();
  } finally {
    fs.rmSync(arquivo, { force: true });
  }
}

/** Baixa uma versão, confere, desempacota e grava o receita.json. Para com erro se algo não conferir. */
async function trazer(pasta, apoio, { versao, url, somaEscrita = '' }) {
  const zip = path.join(pasta, 'pacote.zip');
  const destino = path.join(pasta, 'pacote');
  fs.rmSync(path.join(pasta, MARCA), { force: true });
  await apoio.apagar(destino);

  console.log(`  versão ${versao}: ${url}`);
  try {
    await apoio.baixar(url, zip);

    // 1. A soma de verificação do pacote
    const publicada = await somaPublicada(apoio, url, pasta);
    const soma = await somaDoArquivo(zip);
    if (soma !== publicada) throw new Error(`a soma de verificação do pacote (${soma}) não bate com a publicada (${publicada})`);
    if (somaEscrita && soma !== somaEscrita) throw new Error(`a soma de verificação do pacote (${soma}) não bate com a escrita na receita (${somaEscrita})`);
    console.log(`  soma de verificação: confere com a publicada (${soma})`);

    // 2. Desempacota e acha o programa: o librewolf.exe, e não o lançador
    apoio.extrairZip(zip, destino);
    const exe = apoio.achar(destino, 'librewolf.exe');
    if (!exe) throw new Error('o pacote não trouxe o librewolf.exe');

    // 3. A assinatura digital do programa
    const assinado = apoio.assinatura(exe);
    if (!assinado.vale) throw new Error(`a assinatura digital do librewolf.exe não confere (${assinado.estado})`);

    fs.writeFileSync(path.join(pasta, MARCA), JSON.stringify({
      versao, url, sha256: soma, assinadoPor: assinado.quem, programa: path.relative(pasta, exe), baixadoEm: new Date().toISOString(),
    }, null, 2));
  } catch (e) {
    await apoio.apagar(destino); // o que não conferiu não fica no disco
    throw e;
  } finally {
    fs.rmSync(zip, { force: true });
    fs.rmSync(`${zip}.baixando`, { force: true });
  }
}

// Quanto o depoisDeAbrir espera o LibreWolf aceitar uma navegação, em ms, e de
// quanto em quanto tempo ele tenta de novo
const PRAZO_DA_REDE = 90e3;
const CADA_TENTATIVA = 4e3;

module.exports = {
  nome: 'librewolf',
  titulo: 'LibreWolf',
  motor: 'gecko',
  origem: PAGINA,

  /** Caminho inteiro do librewolf.exe dentro de `pasta`, ou '' se ainda não foi baixado por inteiro. */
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
   * O que o motor tem de chamar antes de abrir o LibreWolf: receita.antesDeAbrir(puppeteer()).
   * É o mesmo gancho, com o mesmo motivo, da receita do Zen.
   *
   * O LibreWolf se apresenta à automação com o nome "librewolf". O Puppeteer 23
   * só trata como Firefox o navegador que se apresenta com o nome "firefox": a
   * qualquer outro ele pede também os eventos do Chrome (a lista
   * subscribeCdpEvents), que o Gecko não conhece. O LibreWolf recusa o pedido e o
   * Puppeteer desiste de abrir, com o erro "Module cdp does not exist"
   * (puppeteer-core/lib/cjs/puppeteer/bidi/Browser.js, linha 106 da versão
   * 23.11.1). Aqui a lista é esvaziada. Nada muda no navegador, e nenhuma
   * preferência ou argumento resolve isso: o nome vem de dentro do programa.
   * Navegador do Chrome não sente falta: ele é comandado por outro caminho.
   *
   * Recebe o puppeteer-core que o motor usa. Devolve false se este Puppeteer for
   * arrumado de outro jeito e a lista não estiver onde se espera: nesse caso não
   * há o que tirar, e o erro, se ainda existir, aparece na hora de abrir.
   *
   * Conferido em 24/12/2026 com uma forma anterior desta função, que esvaziava a
   * mesma lista: sem esvaziar, a abertura falhou com o erro acima. Com a lista
   * vazia, o LibreWolf abriu sem janela nas cinco vezes. Nesta forma, igual à do
   * Zen, a função foi chamada e a lista ficou vazia, mas não abriu navegador.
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

  /**
   * O que o motor chama logo depois de abrir, com a aba da página já criada:
   * await receita.depoisDeAbrir(navegador, pagina).
   *
   * O motivo. O LibreWolf baixa e instala sozinho o bloqueador uBlock Origin em
   * todo perfil novo (distribution/policies.json). Enquanto o bloqueador carrega
   * as listas dele, segura os pedidos de rede do navegador. E o pedido que ele
   * segurou nessa hora não é solto depois: a navegação pedida nos primeiros
   * segundos fica parada para sempre, sem erro, e nenhum pedido chega ao servidor.
   * Uma navegação nova, pedida uns segundos depois, passa na hora. A medição abre
   * sempre um perfil novo, e por isso acontece em toda abertura.
   *
   * Medido em 24/12/2026, três vezes: a primeira navegação não saiu em 100 s e em
   * 170 s (duas rodadas inteiras da medição perdidas assim); pedida de novo, abriu
   * em 0,2 a 0,7 s. Com tentativas de 5 em 5 s, a segunda já passou, 8,6 s depois
   * de o navegador abrir.
   *
   * O que a função faz: gasta essa primeira navegação num endereço servido aqui
   * mesmo, na aba que o motor já criou para a página, e tenta de novo de 4 em 4 s
   * até uma passar. Depois devolve a aba em branco. Não cria nem fecha aba: pedir
   * uma aba nova depois de uma navegação presa trava o LibreWolf (o pedido de aba
   * ficou 120 s e 180 s sem resposta, nas duas vezes em que aconteceu). Por isso o
   * motor cria a aba antes e a entrega aqui. Devolve quanto esperou, em ms, e para
   * com erro se nenhuma tentativa passar no prazo.
   *
   * Conferido em 24/12/2026, na medição da página publicada como Pixel 7: a
   * espera foi de 5 s na rodada normal, e a página abriu e passou em 52 de 52
   * conferências.
   */
  async depoisDeAbrir(navegador, pagina, prazo = PRAZO_DA_REDE) {
    const servidor = http.createServer((pedido, resposta) => {
      resposta.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      resposta.end('<!doctype html><title>pronto</title>');
    });
    await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
    const comeco = Date.now();
    try {
      const aba = pagina || (await navegador.pages())[0];
      for (;;) {
        try {
          await aba.goto(`http://127.0.0.1:${servidor.address().port}/`, { waitUntil: 'load', timeout: CADA_TENTATIVA });
          break;
        } catch (e) {
          // Outro erro que não o prazo (uma página de erro do navegador, por
          // exemplo): a rede já responde, e era isso que se queria saber
          if (!/timeout|timed out/i.test(e.message)) break;
          if (Date.now() - comeco > prazo) throw new Error(`o LibreWolf não aceitou nenhuma navegação em ${Math.round(prazo / 1000)} s depois de abrir`);
        }
      }
      await aba.goto('about:blank').catch(() => {});
      return Date.now() - comeco;
    } finally {
      if (servidor.closeAllConnections) servidor.closeAllConnections();
      servidor.close();
    }
  },

  // Conferido em 24/12/2026 com o LibreWolf 162.0.1-1: sem janela ele abre (em 3 a
  // 18 s neste computador) e obedece à automação, e a página veio com o tamanho
  // pedido. Com janela não foi conferido. Argumento a mais não precisou.
  semJanela: true,
  args: [],

  // Uma preferência só. O LibreWolf troca http por https em todo endereço, também
  // nos locais (librewolf.cfg, linha 125: dom.security.https_only_mode.upgrade_local
  // = true). O depoisDeAbrir e a medição da cópia da página usam http://127.0.0.1,
  // sem https. Com false, que é o valor do Firefox, só o endereço local fica de
  // fora da troca. Não muda nada do que a página faz. Com ela, o endereço local
  // abriu (24/12/2026); sem ela não foi tentado.
  prefs: {
    'dom.security.https_only_mode.upgrade_local': false,
  },

  // O LibreWolf esconde da página o pedido de "reduzir movimento". A medição liga
  // a preferência (como no Firefox e no Zen, em que ela chega) e a página continua
  // ouvindo que ninguém pediu. Visto em 24/12/2026. Com este texto, a rodada de
  // "reduzir movimento" vira uma nota no resumo, e não uma falha da página
  escondeReduzirMovimento: 'a proteção contra impressão digital do LibreWolf responde sempre que o visitante não pediu. Quem usa LibreWolf vê esta página, e qualquer outra, com movimento, mesmo tendo pedido menos no sistema. A página não tem como saber',

  notas: [
    'O LibreWolf traz de fábrica o bloqueador uBlock Origin e a proteção contra impressão digital do Firefox (privacy.resistFingerprinting). Quem usa LibreWolf vê a página assim, e é assim que ela foi medida.',
    'Por causa da proteção contra impressão digital, a página não fica sabendo de várias coisas do aparelho. Vistos em 24/12/2026: a densidade da tela aparece sempre como 2, o User-Agent é sempre o de um Firefox no Windows, o fuso é sempre o de Reykjavik e o relógio da página anda de 16,67 em 16,67 ms (o tempo de um quadro a 60 por segundo). O ponteiro aparece sempre como mouse e o pedido de "reduzir movimento" não chega à página: quem usa LibreWolf vê a página com movimento, mesmo tendo pedido menos. Não é defeito da página: ela não tem como saber.',
    'O LibreWolf só existe para computador. Os aparelhos de celular, nele, são a janela do computador no tamanho do celular: a página monta o layout de celular, mas enxerga mouse, e não dedo.',
    'Em todo perfil novo o LibreWolf instala o uBlock Origin, que segura os pedidos de rede enquanto carrega as listas dele. A navegação pedida nessa hora fica presa para sempre, sem erro; pedida de novo uns segundos depois, passa na hora. A medição gasta essa primeira navegação num endereço dela mesma e só então abre a página (receita.depoisDeAbrir): essa espera, de 5 a 9 s, não entra nos quadros por segundo.',
    'O motor tem de chamar receita.antesDeAbrir(puppeteer()) antes de abrir o LibreWolf. Sem isso ele não abre pelo Puppeteer 23: apresenta-se com o nome "librewolf", o Puppeteer não o trata como Firefox e pede eventos do Chrome, que o LibreWolf recusa (erro "Module cdp does not exist"). É o mesmo caso do Zen. Nenhuma preferência ou argumento resolve.',
    'Só de rodar, mesmo com perfil temporário, o LibreWolf escreve fora da pasta dele: o atalho LibreWolf.lnk no menu Iniciar do usuário (a medição apaga depois de cada rodada; o da navegação privativa deixou de ser criado com uma preferência que o motor passa), a chave HKCU\\Software\\Mozilla\\LibreWolf no registro, as pastas vazias %APPDATA%\\librewolf e %LOCALAPPDATA%\\librewolf e arquivos de controle em C:\\ProgramData\\Mozilla-1de4eec8-1241-4177-a864-e594e8d1fb38. Não agendou tarefa e não apareceu na lista de navegadores do Windows. Apagar a pasta dos navegadores não desfaz isso.',
    'A versão que o LibreWolf informa à automação é a dele (librewolf/162.0.1). É feito sobre o Firefox 162.0.1.',
  ],
};
