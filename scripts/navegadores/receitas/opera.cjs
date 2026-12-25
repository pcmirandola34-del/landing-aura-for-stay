// Homio Stay: receita do Opera para as ferramentas de scripts/navegadores/
//
// O que é. O Opera é um navegador feito sobre o Chromium, o mesmo motor do
// Chrome. Aqui é o Opera comum, que hoje se chama Opera One, e não o Opera GX.
// Esta receita diz de onde ele vem, como se desempacota, onde fica o programa e
// o que a medição precisa saber para comandá-lo.
//
// De onde vem. Dos servidores da própria Opera. Para Windows a Opera só publica
// instalador, e o instalador completo de 64 bits (o que traz o navegador inteiro
// dentro, sem baixar mais nada) é, por dentro, um pacote 7z com a pasta do
// programa:
//   https://get.geo.opera.com/pub/opera/desktop/<versão>/win/Opera_<versão>_Setup_x64.exe
// A versão estável em vigor é lida na hora, na listagem desse endereço: as
// versões são postas em ordem, e vale a última que já traz o instalador de
// Windows de 64 bits. Se a listagem não responder, vale a versão escrita aqui
// embaixo, em FIXA.
//
// Nada é instalado no Windows. O instalador não é rodado: a receita só o abre com
// o 7-Zip e tira de dentro a pasta do programa. Ficam de fora, e nem chegam ao
// disco, os programas que instalam e que atualizam (a lista está em DE_FORA): são
// eles que criam atalho, tarefa agendada e entrada em "Adicionar ou remover
// programas" e que trocam a versão. O navegador os chama pelo nome e, nesta
// cópia, não os acha. Por cima disso, a medição abre o Opera com
// --disable-update (em `args`), que é o argumento do próprio Opera para não
// procurar atualização. Depois das provas de 24/12/2026 o Windows não tinha
// atalho, tarefa agendada nem entrada de desinstalação do Opera.
//
// O que a receita confere antes de dar o navegador por baixado:
//   - a soma de verificação (SHA-256) do instalador, contra a que a Opera publica
//     ao lado dele (<instalador>.sha256sum). Para a versão fixa, a soma também
//     está escrita aqui, e as duas têm de bater;
//   - a assinatura digital do instalador, que cobre tudo o que vem dentro dele, e
//     depois a do opera.exe desempacotado. As duas têm de valer e de ser da Opera
//     (em 24/12/2026, a empresa que assina é a Opera Norway AS).
//
// Como se roda. A receita não se roda sozinha: quem a carrega é o baixar.cjs. Só
// no Windows, com o Node 20 ou mais novo e com internet.
//   node scripts/navegadores/baixar.cjs opera             baixa e desempacota (uns 150 MB de download)
//   node scripts/navegadores/baixar.cjs opera --de-novo   apaga o que havia e baixa outra vez
//   node scripts/navegadores/baixar.cjs --lista           mostra se já está baixado e onde
//
// Onde fica: na pasta dos navegadores portáteis (ver apoio.cjs), em opera/:
//   opera/pacote/opera.exe    o programa, com o resto do pacote ao lado (uns 450 MB)
//   opera/receita.json        gravado por último: versão, endereço, soma e onde está o programa
// Sem o receita.json o navegador não conta como baixado. Assim, uma rodada
// interrompida no meio não deixa um navegador pela metade passando por inteiro.
//
// O que o Opera escreve fora da pasta dele. O perfil e o cache ficam na pasta
// temporária que a medição cria e apaga a cada abertura. Fora disso, o Opera
// grava no registro do Windows, em HKCU\Software\Opera Software, a hora em que
// rodou e uma chave pequena para cada pasta de perfil usada (está explicado em
// `notas`). Não é instalação, mas apagar a pasta dos navegadores não tira essas
// chaves.
//
// Esta cópia é para as ferramentas, que sempre dizem ao Opera onde pôr o perfil
// (--user-data-dir). Abrir o opera.exe à mão, com dois cliques, não foi testado:
// sem esse argumento o Opera costuma guardar o perfil na pasta do usuário do
// Windows (%APPDATA%\Opera Software).

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const LISTA = 'https://get.geo.opera.com/pub/opera/desktop/';

// A versão usada quando a listagem não responde: a estável de 24/12/2026, com a
// soma de verificação que a Opera publicou para o instalador dela. O servidor
// guarda as versões antigas (a listagem vai até 2023): se um dia esta sumir de
// lá, trocar pela estável do dia, com a soma do arquivo .sha256sum dela.
const FIXA = { versao: '142.0.6098.63', soma: 'c23c35d10b1b41713309a02b00fc8de4c4acef3a58891579cbdb81ef7b5bef2a' };

// Os arquivos do pacote que servem para instalar e para atualizar. Não são
// desempacotados, e o navegador roda sem eles. Aberto sem o --disable-update, o
// Opera até procura atualização, mas não acha o programa que a faria: a página
// "Sobre o Opera" fica em "Verificando atualizações" e nada é trocado.
const DE_FORA = [
  'installer.exe', // o instalador: também desinstala, cria atalho e troca o navegador padrão
  'installer_helper_64.exe', // ajudante do instalador
  'opera_autoupdate.exe', // o atualizador: procura versão nova, baixa, instala e cria tarefa agendada
  'opera_autoupdate.licenses',
  'opera_autoupdate.version',
  'assistant_package', // o Opera Browser Assistant, um programa à parte que o instalador instala junto
];

const MARCA = 'receita.json';
const nomeDoInstalador = (versao) => `Opera_${versao}_Setup_x64.exe`;
const enderecoDoInstalador = (versao) => `${LISTA}${versao}/win/${nomeDoInstalador(versao)}`;

/** Lê uma página de texto dos servidores da Opera. Desiste depois de 30 segundos sem resposta. */
async function ler(url) {
  const resposta = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000) });
  if (!resposta.ok) throw new Error(`${resposta.status} ao ler ${url}`);
  return resposta.text();
}

/** Põe duas versões em ordem, número por número: 142.0.6098.9 vem antes de 142.0.6098.63. */
function emOrdem(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 4; i++) {
    if (x[i] !== y[i]) return x[i] - y[i];
  }
  return 0;
}

/** A versão estável em vigor, lida na listagem oficial. Para com erro se a listagem não servir. */
async function versaoDaLista() {
  const achadas = [...(await ler(LISTA)).matchAll(/href="(\d+\.\d+\.\d+\.\d+)\/"/g)].map((m) => m[1]);
  const versoes = [...new Set(achadas)].sort(emOrdem).reverse();
  if (!versoes.length) throw new Error('a listagem não trouxe nenhuma versão');
  // Uma versão recém-publicada pode ainda não ter a pasta de Windows completa: desce até achar uma que tenha
  const novas = versoes.slice(0, 6);
  for (const versao of novas) {
    let pasta = '';
    try { pasta = await ler(`${LISTA}${versao}/win/`); } catch (e) { continue; }
    if (pasta.includes(`"${nomeDoInstalador(versao)}"`) && pasta.includes(`"${nomeDoInstalador(versao)}.sha256sum"`)) return versao;
  }
  throw new Error(`nenhuma das versões do fim da listagem (${novas.join(', ')}) traz o instalador de Windows de 64 bits`);
}

/** O que tentar, em ordem: a versão da listagem e, depois, a fixa. */
async function candidatas() {
  const fixa = { versao: FIXA.versao, somaEscrita: FIXA.soma };
  try {
    const daLista = await versaoDaLista();
    return daLista === FIXA.versao ? [fixa] : [{ versao: daLista }, fixa];
  } catch (e) {
    console.log(`  não li a listagem de versões (${e.message}): fico com a versão ${FIXA.versao}`);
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

/** A soma que a Opera publica ao lado do instalador. */
async function somaPublicada(url) {
  const achada = /\b[0-9a-f]{64}\b/i.exec(await ler(`${url}.sha256sum`));
  if (!achada) throw new Error(`o arquivo ${url}.sha256sum não traz uma soma SHA-256`);
  return achada[0].toLowerCase();
}

/** Confere a assinatura digital de um programa: tem de valer e de ser da Opera. Devolve quem assinou. */
function assinadoPelaOpera(apoio, arquivo) {
  const selo = apoio.assinatura(arquivo);
  const nome = path.basename(arquivo);
  if (!selo.vale) throw new Error(`a assinatura digital do ${nome} não confere (${selo.estado})`);
  // O campo O= do certificado traz o nome da empresa que assinou. Vale qualquer um que comece por Opera
  if (!/(^|,\s*)O="?Opera\b/.test(selo.quem)) throw new Error(`o ${nome} está assinado por outra empresa, e não pela Opera: ${selo.quem}`);
  return selo.quem;
}

/** Apaga os instaladores do Opera que estiverem na pasta, inteiros ou pela metade. */
function tirarInstaladores(pasta) {
  for (const nome of fs.readdirSync(pasta)) {
    if (/^Opera_[\d.]+_Setup_x64\.exe(\.baixando)?$/.test(nome)) fs.rmSync(path.join(pasta, nome), { force: true });
  }
}

/** Baixa uma versão, confere, desempacota e grava o receita.json. Para com erro se algo não conferir. */
async function trazer(pasta, apoio, { versao, somaEscrita = '' }) {
  const url = enderecoDoInstalador(versao);
  const instalador = path.join(pasta, nomeDoInstalador(versao));
  const destino = path.join(pasta, 'pacote');
  fs.rmSync(path.join(pasta, MARCA), { force: true });
  await apoio.apagar(destino);
  tirarInstaladores(pasta); // sobra de uma rodada que parou no meio

  console.log(`  versão ${versao}: ${url}`);
  try {
    // 1. A soma de verificação do instalador. A publicada é lida antes, para não baixar 150 MB à toa
    const publicada = await somaPublicada(url);
    if (somaEscrita && publicada !== somaEscrita) throw new Error(`a soma publicada pela Opera (${publicada}) não bate com a escrita na receita (${somaEscrita})`);
    await apoio.baixar(url, instalador);
    const soma = await somaDoArquivo(instalador);
    if (soma !== publicada) throw new Error(`a soma de verificação do instalador (${soma}) não bate com a publicada (${publicada})`);
    console.log(`  soma de verificação: confere com a publicada (${soma})`);

    // 2. A assinatura digital do instalador: cobre o arquivo inteiro, com o pacote que vem dentro
    const assinadoPor = assinadoPelaOpera(apoio, instalador);

    // 3. Desempacota, sem rodar o instalador e sem os programas de instalar e de atualizar
    await apoio.extrair7z(instalador, destino, { extras: DE_FORA.map((nome) => `-xr!${nome}`) });
    for (const nome of DE_FORA) {
      for (let sobra = apoio.achar(destino, nome); sobra; sobra = apoio.achar(destino, nome)) fs.rmSync(sobra, { force: true });
    }
    const exe = path.join(destino, 'opera.exe');
    if (!fs.existsSync(exe)) throw new Error('o instalador não trouxe o opera.exe: a Opera mudou o jeito de empacotar, e a receita precisa ser revista');

    // 4. A assinatura digital do programa desempacotado
    assinadoPelaOpera(apoio, exe);

    fs.writeFileSync(path.join(pasta, MARCA), JSON.stringify({
      versao, url, sha256: soma, assinadoPor, programa: path.relative(pasta, exe), deixadoDeFora: DE_FORA, baixadoEm: new Date().toISOString(),
    }, null, 2));
  } catch (e) {
    await apoio.apagar(destino); // o que não conferiu não fica no disco
    throw e;
  } finally {
    tirarInstaladores(pasta); // desempacotado ou não, o instalador não fica
  }
}

module.exports = {
  nome: 'opera',
  titulo: 'Opera',
  motor: 'chromium',
  origem: LISTA,

  /** Caminho inteiro do opera.exe dentro de `pasta`, ou '' se ainda não foi baixado por inteiro. */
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
    if (process.platform !== 'win32') throw new Error('esta receita só serve para o Windows: ela desempacota o instalador .exe da Opera');
    let ultimoErro = null;
    for (const candidata of await candidatas()) {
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

  // Roda sem janela. O --disable-update é do próprio Opera: com ele o navegador
  // não procura atualização (a página "Sobre o Opera" passa a dizer que o
  // verificador de atualizações está desabilitado).
  semJanela: true,
  args: ['--disable-update'],
  notas: [
    'O relatório traz duas versões: ao lado do nome do navegador, a do próprio Opera (142 em 24/12/2026), e na linha que começa com "Chromium", a do Chromium que vem dentro dele (159 na mesma data). A do Opera também está no arquivo receita.json da pasta dele e no fim do texto de User-Agent, depois de "OPR/".',
    'Esta cópia do Opera não se atualiza sozinha: é aberta com --disable-update e não traz os programas de instalar e de atualizar. Para medir uma versão mais nova, baixar de novo com --de-novo.',
    'O Opera mantém a página inicial dele (a discagem rápida, o papel de parede e a lista da barra de endereço) carregada em segundo plano, em processos próprios: com uma página aberta eram 11 processos. Parado, isso gastou perto de 5% de um núcleo do processador, medido uma vez.',
    'A interface do Opera toma mais da janela que a do Chrome, por causa da barra lateral: de 68 a 76 px da largura e 130 px da altura. A janela dele também não fica com menos de 676 px de largura.',
    'O bloqueador de anúncios e a VPN do Opera vêm desligados e assim ficam: a página carregou inteira, com as letras do Google Fonts.',
    'O Opera grava no registro do Windows, em HKCU\\Software\\Opera Software, a hora em que rodou e uma chave pequena para cada pasta de perfil usada (são as somas com que ele confere as próprias preferências). A medição usa um perfil temporário novo a cada abertura, então cada abertura deixa uma chave a mais, com nome de 32 letras e números. Não é instalação e nada depende delas, mas apagar a pasta dos navegadores não as tira.',
  ],
};
