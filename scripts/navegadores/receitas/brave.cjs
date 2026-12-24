// Homio Stay: receita do Brave para as ferramentas de scripts/navegadores/
//
// O que é. O Brave é um navegador feito sobre o Chromium, o mesmo motor do Chrome
// e do Edge, com um bloqueador de anúncio e de rastreador ligado de fábrica (os
// "Shields", escudos). Esta receita diz de onde ele vem, como se desempacota,
// onde fica o programa e o que a medição precisa saber para comandá-lo.
//
// De onde vem. Do repositório de versões do próprio Brave no GitHub
// (https://github.com/brave/brave-browser/releases), no pacote .zip para Windows
// de 64 bits, que traz o programa pronto, sem instalador:
//   https://github.com/brave/brave-browser/releases/download/v<versão>/brave-v<versão>-win32-x64.zip
//
// Qual versão. A estável em vigor, lida na hora pela API do GitHub. O Brave
// publica três canais no mesmo lugar (Nightly, Beta e Release), e a marca de
// "pré-lançamento" do GitHub sozinha não separa um do outro: em 24/12/2026 havia
// Nightly e Beta sem a marca, e uma Release com ela (a 1.102.72, a seguinte, que
// ainda não tinha chegado ao público). Por isso a receita pergunta qual é a
// versão que o Brave marca como a última (releases/latest) e só aceita se o nome
// começar com "Release", se não for rascunho nem pré-lançamento e se o pacote
// para Windows estiver lá. Se essa não servir, procura do mesmo jeito nas 100
// últimas entradas. Se a API não responder (sem autenticação, o GitHub atende 60
// perguntas por hora por endereço de internet), vale a versão escrita aqui
// embaixo, em FIXA.
//
// O que a receita confere antes de dar o navegador por baixado:
//   - a soma de verificação (SHA-256) do pacote, contra a que o Brave publica ao
//     lado dele (<pacote>.sha256). Para a versão fixa, a soma também está escrita
//     aqui, e as duas têm de bater;
//   - a assinatura digital do brave.exe e da chrome.dll, que é onde está quase
//     todo o navegador: as duas têm de valer e ser da Brave Software, Inc.
//
// Nada é instalado no Windows. O pacote traz os programas de serviço que o
// instalador registraria (o da VPN e o de elevação), e nenhum deles é
// registrado: depois das provas não havia serviço nem tarefa agendada do Brave.
// Não vem o atualizador (BraveUpdate), que só o instalador põe: o Brave baixado
// assim fica na versão em que veio.
//
// Uma ressalva: baixar não mexe no registro do Windows, mas abrir o Brave mexe.
// Ao rodar, ele grava algumas chaves pequenas no registro do usuário, em
// HKCU\Software\BraveSoftware (BLBeacon, PreferenceMACs, StabilityMetrics,
// ThirdParty e Update\ClientState). São anotações de uso do próprio navegador,
// não instalam nada, e apagar a pasta dos navegadores não as tira de lá.
//
// Como se roda. A receita não se roda sozinha: quem a carrega é o baixar.cjs.
//   node scripts/navegadores/baixar.cjs brave             baixa e desempacota (uns 265 MB de download)
//   node scripts/navegadores/baixar.cjs brave --de-novo   apaga o que havia e baixa outra vez
//   node scripts/navegadores/baixar.cjs --lista           mostra se já está baixado e onde
//
// Onde fica: na pasta dos navegadores portáteis (ver apoio.cjs), em brave/:
//   brave/pacote/brave.exe      o programa, com o resto do pacote ao lado, como veio
//   brave/receita.json          gravado por último: versão, endereço, soma e quem assinou
// Sem o receita.json o navegador não conta como baixado. Assim, uma rodada
// interrompida no meio não deixa um navegador pela metade passando por inteiro.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PAGINA = 'https://github.com/brave/brave-browser/releases';
const API = 'https://api.github.com/repos/brave/brave-browser/releases';
const DEPOSITO = 'https://github.com/brave/brave-browser/releases/download/';

// A versão usada quando a API do GitHub não responde: a estável de 24/12/2026,
// com a soma de verificação que o Brave publicou para o pacote dela.
const FIXA = { versao: '1.101.68', soma: '3b0d195a71f5264e5bd22195adc22cd7d97ec1189b217d6e9c1a7b1dab6db891' };

const MARCA = 'receita.json';
const ASSINANTE = /Brave Software/i;
const nomeDoPacote = (versao) => `brave-v${versao}-win32-x64.zip`;
const enderecoDoPacote = (versao) => `${DEPOSITO}v${versao}/${nomeDoPacote(versao)}`;

/** Se a entrada da lista do GitHub é uma versão estável com o pacote para Windows de 64 bits, devolve a versão. Se não, ''. */
function estavel(entrada) {
  const versao = (/^v(\d+\.\d+\.\d+)$/.exec(String((entrada && entrada.tag_name) || '')) || [])[1];
  if (!versao || entrada.draft || entrada.prerelease) return '';
  if (!/^Release\b/.test(String(entrada.name || '').trim())) return '';
  const pacote = (entrada.assets || []).find((a) => a.name === nomeDoPacote(versao));
  return pacote && pacote.state === 'uploaded' && pacote.browser_download_url === enderecoDoPacote(versao) ? versao : '';
}

/** A versão estável em vigor, lida na API do GitHub. Para com erro se a API não responder ou não trouxer nenhuma. */
async function versaoEstavel(apoio) {
  const marcada = estavel(await apoio.json(`${API}/latest`));
  if (marcada) return marcada;
  const lista = await apoio.json(`${API}?per_page=100`);
  if (!Array.isArray(lista)) throw new Error('a API devolveu uma lista de versões que não entendi');
  const estaveis = lista.map(estavel).filter(Boolean).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  if (!estaveis.length) throw new Error('nenhuma das 100 últimas entradas é uma versão estável com o pacote para Windows de 64 bits');
  return estaveis.pop();
}

/** O que tentar, em ordem: a versão lida na API e, depois, a fixa. */
async function candidatas(apoio) {
  const fixa = { versao: FIXA.versao, somaEscrita: FIXA.soma };
  try {
    const versao = await versaoEstavel(apoio);
    return versao === FIXA.versao ? [fixa] : [{ versao }, fixa];
  } catch (e) {
    console.log(`  não li a versão em vigor na API do GitHub (${e.message}): fico com a versão ${FIXA.versao}`);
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

/** A soma que o Brave publica ao lado do pacote. */
async function somaPublicada(apoio, url, pasta) {
  const arquivo = path.join(pasta, 'pacote.zip.sha256');
  try {
    await apoio.baixar(`${url}.sha256`, arquivo);
    const achada = /\b[0-9a-f]{64}\b/i.exec(fs.readFileSync(arquivo, 'utf8'));
    if (!achada) throw new Error(`o arquivo ${url}.sha256 não traz uma soma SHA-256`);
    return achada[0].toLowerCase();
  } finally {
    fs.rmSync(arquivo, { force: true });
  }
}

/** Confere a assinatura digital de um programa do pacote. Devolve quem assinou, ou para com erro. */
function assinadoPeloBrave(apoio, arquivo) {
  const assinado = apoio.assinatura(arquivo);
  const nome = path.basename(arquivo);
  if (!assinado.vale) throw new Error(`a assinatura digital do ${nome} não confere (${assinado.estado})`);
  if (!ASSINANTE.test(assinado.quem)) throw new Error(`o ${nome} está assinado por outro nome, e não pela Brave Software (${assinado.quem})`);
  return assinado.quem;
}

/** Baixa uma versão, confere, desempacota e grava o receita.json. Para com erro se algo não conferir. */
async function trazer(pasta, apoio, { versao, somaEscrita = '' }) {
  const url = enderecoDoPacote(versao);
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

    // 2. Desempacota: o brave.exe vem na raiz do pacote, e o resto numa pasta com o número da versão
    apoio.extrairZip(zip, destino);
    const exe = path.join(destino, 'brave.exe');
    if (!fs.existsSync(exe)) throw new Error('o pacote não trouxe o brave.exe');
    const dll = apoio.achar(destino, 'chrome.dll', 1);
    if (!dll) throw new Error('o pacote não trouxe a chrome.dll');

    // 3. A assinatura digital do programa e da biblioteca que ele carrega
    const assinadoPor = assinadoPeloBrave(apoio, exe);
    assinadoPeloBrave(apoio, dll);

    fs.writeFileSync(path.join(pasta, MARCA), JSON.stringify({
      versao, url, sha256: soma, assinadoPor, programa: path.relative(pasta, exe), baixadoEm: new Date().toISOString(),
    }, null, 2));
  } catch (e) {
    await apoio.apagar(destino); // o que não conferiu não fica no disco
    throw e;
  } finally {
    fs.rmSync(zip, { force: true });
    fs.rmSync(`${zip}.baixando`, { force: true });
  }
}

module.exports = {
  nome: 'brave',
  titulo: 'Brave',
  motor: 'chromium',
  origem: PAGINA,

  /** Caminho inteiro do brave.exe dentro de `pasta`, ou '' se ainda não foi baixado por inteiro. */
  executavel(pasta) {
    const exe = path.join(pasta, 'pacote', 'brave.exe');
    return fs.existsSync(path.join(pasta, MARCA)) && fs.existsSync(exe) ? exe : '';
  },

  /** Baixa e desempacota em `pasta`. Não instala nada no sistema. */
  async baixar(pasta, apoio) {
    if (process.platform !== 'win32') throw new Error('esta receita só traz o Brave para Windows de 64 bits');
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

  semJanela: true,

  // O --disable-component-update é um argumento do Chromium (está em
  // chrome/common/chrome_switches.h) e o Brave obedece a ele. Sem ele, o Brave
  // aberto com perfil novo, que é como a medição abre, passa os primeiros minutos
  // baixando os componentes dele (listas de bloqueio, imagens da aba nova, dados
  // de segurança), mesmo com o --disable-background-networking que o Puppeteer já
  // passa. Na prova de 24/12/2026 foram 29 MB nos três primeiros segundos e 54 MB
  // em dois minutos e meio. Com o argumento, na mesma prova, não houve nenhum
  // desses downloads. O Brave não tem argumento próprio para isto: o
  // --disable-brave-update dele só vale para o atualizador do macOS.
  args: ['--disable-component-update'],

  notas: [
    'Roda sem janela e não abre tela de boas-vindas: bastam os argumentos que o Puppeteer já passa (o --no-first-run entre eles). Só ficam abertas a aba em branco e a da página.',
    'Aberto com perfil novo, o Brave baixa os componentes dele pela internet (listas de bloqueio, imagens da aba nova, dados de segurança): na prova de 24/12/2026 foram 29 MB nos três primeiros segundos e 54 MB em dois minutos e meio. A receita passa o --disable-component-update, que desliga esse download, para ele não disputar rede e processador com a página durante a medição.',
    'Por isso a medição roda com os Shields (o bloqueador do Brave) ligados, mas sem as listas de bloqueio. Para esta página dá no mesmo: numa prova à parte, com as listas carregadas e barrando quatro endereços de anúncio usados como controle, a página carregou os mesmos arquivos, a Montserrat veio do Google Fonts nos cinco pesos e nenhum elemento a mais ficou escondido.',
    'O Brave se apresenta como Chrome: o user agent não traz a palavra Brave (sem janela, traz HeadlessChrome). Para confirmar que é ele, a página pode perguntar a navigator.brave.isBrave().',
    'O programa não se atualiza sozinho: o atualizador do Brave só vem com o instalador, e o pacote .zip não traz. Ele fica na versão baixada até alguém rodar o baixar.cjs com --de-novo.',
    'Mesmo com esse argumento, a cada abertura com perfil novo o Brave manda à Brave um aviso de uso sem dado pessoal (sistema, versão e semana), marcado como instalação nova.',
  ],
};
