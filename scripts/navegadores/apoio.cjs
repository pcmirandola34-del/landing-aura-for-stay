// Homio Stay: apoio das ferramentas de scripts/navegadores/
//
// Os navegadores que não estão instalados no computador (Brave, Opera, Vivaldi,
// LibreWolf, Zen e o WebKit, que é o motor do Safari) são baixados para a pasta
// temporária do sistema, desempacotados lá e usados dali. Nada é instalado no
// Windows e o navegador padrão não muda. Apagar a pasta desfaz o download.
//
// O que fica fora da pasta. Navegador não é instalado, mas alguns escrevem fora
// da pasta deles só de rodar. O Zen e o LibreWolf criam atalho no menu Iniciar de
// quem usa o computador: a medição apaga esses atalhos depois de cada rodada
// (apoio.atalhosDe). Também deixam uma chave no registro do usuário e arquivos de
// controle em C:\ProgramData, que ficam: estão listados nas notas da receita de
// cada um. O Brave, o Opera e o Vivaldi deixam só uma chave no registro do usuário.
//
// Este arquivo não se roda sozinho. É usado pelo baixar.cjs, pelas receitas
// (scripts/navegadores/receitas/) e pela medição:
//   const apoio = require('./apoio.cjs');
//   apoio.PASTA                               onde os navegadores portáteis ficam
//   await apoio.baixar(url, arquivo)          baixa um arquivo, seguindo redirecionamento
//   await apoio.json(url)                     lê uma resposta em JSON (lista de versões, por exemplo)
//   apoio.extrairZip(zip, pasta)              desempacota um .zip
//   await apoio.extrair7z(arquivo, pasta)     desempacota .7z e instalador .exe que é um pacote (7z ou NSIS)
//   apoio.assinatura(exe)                     quem assinou o programa e se a assinatura vale
//   apoio.versao(exe)                         a versão escrita no programa
//   apoio.tamanho(pasta)                      quanto a pasta ocupa, em MB
//   apoio.atalhosDe(pasta, { apagar: true })  os atalhos do menu Iniciar que apontam para dentro da pasta de um navegador de teste
//   await apoio.vez(async () => { ... })      espera a vez: um navegador aberto de cada vez
//
// A pasta pode ser outra:
//   HOMIO_NAVEGADORES="D:/navegadores" node scripts/navegadores/baixar.cjs brave
//
// Por que existe a "vez": o computador em que a página foi feita tem dois núcleos.
// Dois navegadores abertos ao mesmo tempo dividem o processador, e os quadros por
// segundo de um caem por culpa do outro. Toda ferramenta desta pasta abre o
// navegador dentro de apoio.vez(), e assim várias rodadas pedidas juntas entram
// em fila sozinhas.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');

const PASTA = path.resolve(process.env.HOMIO_NAVEGADORES || path.join(os.tmpdir(), 'homio-stay-navegadores'));

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Roda um programa e devolve o que ele escreveu. Para com erro se ele sair com código diferente de zero. */
function rodar(programa, argumentos = [], opcoes = {}) {
  const r = spawnSync(programa, argumentos, { encoding: 'utf8', windowsHide: true, maxBuffer: 64 * 1024 * 1024, ...opcoes });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`${path.basename(programa)} saiu com código ${r.status}: ${(r.stderr || r.stdout || '').trim().slice(-600)}`);
  return r.stdout || '';
}

/** Apaga uma pasta ou um arquivo, com paciência: no Windows um programa recém-fechado ainda segura os arquivos por um instante. */
async function apagar(alvo) {
  for (let vez = 0; ; vez++) {
    try { fs.rmSync(alvo, { recursive: true, force: true }); return; } catch (e) {
      if (vez >= 5) throw e;
      await esperar(1500);
    }
  }
}

/** Baixa um arquivo, seguindo redirecionamento. Grava primeiro com outro nome: download interrompido não deixa arquivo pela metade. */
async function baixar(url, arquivo, { cabecalhos = {} } = {}) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const parcial = `${arquivo}.baixando`;
  const resposta = await fetch(url, { redirect: 'follow', headers: cabecalhos });
  if (!resposta.ok) throw new Error(`${resposta.status} ao baixar ${url}`);
  const total = Number(resposta.headers.get('content-length')) || 0;
  let lido = 0;
  let marco = 0;
  const corpo = Readable.fromWeb(resposta.body);
  corpo.on('data', (pedaco) => {
    lido += pedaco.length;
    if (lido - marco >= 40e6) { marco = lido; console.log(`  ${Math.round(lido / 1e6)} MB${total ? ` de ${Math.round(total / 1e6)}` : ''}`); }
  });
  await pipeline(corpo, fs.createWriteStream(parcial));
  if (total && lido !== total) throw new Error(`download incompleto de ${url}: ${lido} de ${total} bytes`);
  fs.renameSync(parcial, arquivo);
  return arquivo;
}

/** Lê uma resposta em JSON. */
async function json(url, { cabecalhos = {} } = {}) {
  const resposta = await fetch(url, { redirect: 'follow', headers: { accept: 'application/json', ...cabecalhos } });
  if (!resposta.ok) throw new Error(`${resposta.status} ao ler ${url}`);
  return resposta.json();
}

/** Desempacota um .zip. No Windows usa o tar do sistema, que lê zip (o tar do Git Bash não lê). */
function extrairZip(zip, pasta) {
  fs.mkdirSync(pasta, { recursive: true });
  const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot || 'C:/Windows', 'System32', 'tar.exe') : 'tar';
  if (process.platform !== 'win32') return void rodar('unzip', ['-q', '-o', zip, '-d', pasta]);
  rodar(tar, ['-xf', zip, '-C', pasta]);
}

/**
 * O 7-Zip, sem instalar: o 7zr.exe (um arquivo só, do site do 7-Zip) abre o
 * instalador do próprio 7-Zip, e de lá sai o 7z.exe completo, que lê também
 * instalador NSIS e pacote dentro de .exe. Fica em PASTA/_7zip.
 */
async function seteZip() {
  const pasta = path.join(PASTA, '_7zip');
  const completo = path.join(pasta, '7z.exe');
  if (fs.existsSync(completo)) return completo;
  // Prepara numa pasta só desta rodada e troca o nome no fim: duas rodadas que
  // começam juntas não pegam, uma da outra, o 7-Zip pela metade
  const minha = `${pasta}-${process.pid}`;
  await apagar(minha);
  try {
    const pequeno = await baixar('https://www.7-zip.org/a/7zr.exe', path.join(minha, '7zr.exe'));
    let instalador = '';
    for (const versao of ['2501', '2409', '2408']) {
      try { instalador = await baixar(`https://www.7-zip.org/a/7z${versao}-x64.exe`, path.join(minha, 'instalador.exe')); break; } catch (e) { /* tenta a versão anterior */ }
    }
    if (!instalador) throw new Error('Não consegui baixar o 7-Zip de 7-zip.org.');
    rodar(pequeno, ['x', '-y', `-o${minha}`, instalador]);
    if (!fs.existsSync(path.join(minha, '7z.exe'))) throw new Error('O instalador do 7-Zip não trouxe o 7z.exe.');
    if (!fs.existsSync(completo)) {
      await apagar(pasta); // resto de uma rodada antiga, interrompida no meio
      try { fs.renameSync(minha, pasta); } catch (e) { if (!fs.existsSync(completo)) throw e; /* outra rodada chegou antes: vale a dela */ }
    }
  } finally {
    await apagar(minha).catch(() => {});
  }
  return completo;
}

/** Desempacota um .7z, ou um instalador .exe que é um pacote (7z autoextraível ou NSIS), sem rodar o instalador. */
async function extrair7z(arquivo, pasta, { extras = [] } = {}) {
  fs.mkdirSync(pasta, { recursive: true });
  rodar(await seteZip(), ['x', '-y', '-bso0', '-bsp0', `-o${pasta}`, arquivo, ...extras]);
}

/** Lista o que há dentro de um pacote, sem desempacotar: serve para descobrir como um instalador é feito. */
async function listar7z(arquivo) {
  return rodar(await seteZip(), ['l', arquivo]);
}

const powershell = (comando) => rodar('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', comando]).trim();
const entreAspas = (texto) => `'${String(texto).replace(/'/g, "''")}'`;

/** Quem assinou o programa (assinatura digital do Windows) e se a assinatura vale. */
function assinatura(exe) {
  if (process.platform !== 'win32') return { vale: false, quem: '', estado: 'só se confere no Windows' };
  try {
    const [estado, quem] = powershell(`$a = Get-AuthenticodeSignature -LiteralPath ${entreAspas(exe)}; $a.Status; if ($a.SignerCertificate) { $a.SignerCertificate.Subject } else { '' }`).split(/\r?\n/);
    return { vale: estado === 'Valid', quem: (quem || '').trim(), estado };
  } catch (e) {
    return { vale: false, quem: '', estado: `não deu para conferir: ${e.message}` };
  }
}

/** A versão escrita no programa. */
function versao(exe) {
  if (process.platform !== 'win32') return '';
  try { return powershell(`(Get-Item -LiteralPath ${entreAspas(exe)}).VersionInfo.ProductVersion`); } catch (e) { return ''; }
}

/** Quanto uma pasta ocupa, em MB. */
function tamanho(pasta) {
  let soma = 0;
  const andar = (onde) => {
    for (const item of fs.readdirSync(onde, { withFileTypes: true })) {
      const inteiro = path.join(onde, item.name);
      if (item.isDirectory()) andar(inteiro); else { try { soma += fs.statSync(inteiro).size; } catch (e) { /* sumiu no meio */ } }
    }
  };
  if (fs.existsSync(pasta)) andar(pasta);
  return Math.round(soma / 1e6);
}

/** Procura um arquivo pelo nome dentro de uma pasta, até certa profundidade. Devolve o caminho inteiro, ou ''. */
function achar(pasta, nome, fundo = 4) {
  if (!fs.existsSync(pasta)) return '';
  const fila = [[pasta, 0]];
  while (fila.length) {
    const [onde, nivel] = fila.shift();
    let itens = [];
    try { itens = fs.readdirSync(onde, { withFileTypes: true }); } catch (e) { continue; }
    for (const item of itens) {
      const inteiro = path.join(onde, item.name);
      if (!item.isDirectory() && item.name.toLowerCase() === nome.toLowerCase()) return inteiro;
      if (item.isDirectory() && nivel < fundo) fila.push([inteiro, nivel + 1]);
    }
  }
  return '';
}

/* ── Os atalhos que um navegador de teste deixa no menu Iniciar ──── */

/** Para onde um atalho do Windows (arquivo .lnk) aponta, lido do próprio arquivo. Devolve '' se não der para saber. */
function alvoDoAtalho(arquivo) {
  try {
    const b = fs.readFileSync(arquivo);
    if (b.length < 0x4c || b.readUInt32LE(0) !== 0x4c) return '';
    const marcas = b.readUInt32LE(0x14);
    let p = 0x4c;
    if (marcas & 0x01) p += 2 + b.readUInt16LE(p); // a lista de pastas até o alvo, que não se lê aqui
    if (!(marcas & 0x02)) return '';               // atalho sem o caminho do alvo
    if (!(b.readUInt32LE(p + 8) & 0x01)) return ''; // alvo que não está num disco deste computador
    const texto = (inicio, largo) => {
      let fim = inicio;
      if (largo) { while (fim + 1 < b.length && b.readUInt16LE(fim) !== 0) fim += 2; return b.toString('utf16le', inicio, fim); }
      while (fim < b.length && b[fim] !== 0) fim++;
      return b.toString('latin1', inicio, fim);
    };
    // O caminho vem em dois pedaços (o começo e o resto), em letras de 8 bits e,
    // quando o cabeçalho é o comprido, também em letras de 16 bits
    if (b.readUInt32LE(p + 4) >= 0x24 && b.readUInt32LE(p + 0x1c)) return texto(p + b.readUInt32LE(p + 0x1c), true) + texto(p + b.readUInt32LE(p + 0x20), true);
    return texto(p + b.readUInt32LE(p + 0x10), false) + texto(p + b.readUInt32LE(p + 0x18), false);
  } catch (e) {
    return '';
  }
}

/**
 * Os atalhos do menu Iniciar de quem usa o computador que apontam para dentro de
 * `pasta`, a pasta do programa de um navegador de teste. Com `apagar`, tira cada
 * um deles. Só olha a pasta de programas do menu Iniciar do usuário, e só aceita
 * `pasta` que esteja dentro da pasta dos navegadores de teste: atalho de programa
 * instalado nunca entra na lista. Devolve [{ nome, alvo, apagado }].
 */
function atalhosDe(pasta, { apagar: tirar = false } = {}) {
  if (process.platform !== 'win32' || !process.env.APPDATA || !pasta) return [];
  const dentro = `${path.resolve(pasta).toLowerCase()}${path.sep}`;
  if (!dentro.startsWith(`${PASTA.toLowerCase()}${path.sep}`)) return [];
  const menu = path.join(process.env.APPDATA, 'Microsoft', 'Windows', 'Start Menu', 'Programs');
  let itens = [];
  try { itens = fs.readdirSync(menu, { withFileTypes: true }); } catch (e) { return []; }
  const achados = [];
  for (const item of itens) {
    if (!item.isFile() || !/\.lnk$/i.test(item.name)) continue;
    const arquivo = path.join(menu, item.name);
    const alvo = alvoDoAtalho(arquivo);
    if (!alvo.toLowerCase().startsWith(dentro)) continue;
    let apagado = false;
    if (tirar) { try { fs.unlinkSync(arquivo); apagado = true; } catch (e) { /* fica, e a lista diz que ficou */ } }
    achados.push({ nome: item.name, alvo, apagado });
  }
  return achados;
}

/* ── A vez: um navegador aberto de cada vez ──────────────────────── */

const TRAVA = path.join(PASTA, '_vez');
const processoVivo = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
let minha = false;
process.on('exit', () => { if (minha) { try { fs.rmSync(TRAVA, { recursive: true, force: true }); } catch (e) { /* a próxima rodada tira */ } } });

/**
 * Espera a vez e roda `fazer`. Só uma rodada por vez passa daqui, no computador
 * inteiro: quem chega depois espera na fila. Se quem estava com a vez morreu sem
 * devolver, a próxima rodada percebe (o processo não existe mais) e segue.
 */
async function vez(fazer, { quem = path.basename(process.argv[1] || 'node'), prazo = 60 * 60e3 } = {}) {
  if (minha) return fazer(); // quem já está com a vez não espera por si mesmo
  fs.mkdirSync(PASTA, { recursive: true });
  const comeco = Date.now();
  let avisou = false;
  for (;;) {
    try { fs.mkdirSync(TRAVA); break; } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      let dono = null;
      try { dono = JSON.parse(fs.readFileSync(path.join(TRAVA, 'dono.json'), 'utf8')); } catch (erro) { /* ainda sendo escrita */ }
      let idade = 0;
      try { idade = Date.now() - (dono ? dono.desde : fs.statSync(TRAVA).mtimeMs); } catch (erro) { continue; }
      if (!(dono && processoVivo(dono.pid)) && idade > 6000) { try { fs.rmSync(TRAVA, { recursive: true, force: true }); } catch (erro) { /* outra rodada tirou antes */ } continue; }
      if (Date.now() - comeco > prazo) throw new Error(`Esperei a vez por ${Math.round(prazo / 60e3)} min e ela não chegou (está com ${dono ? dono.quem : 'outra rodada'}).`);
      if (!avisou) { console.log(`  na fila: ${dono ? dono.quem : 'outra rodada'} está com um navegador aberto`); avisou = true; }
      await esperar(1500 + Math.random() * 700);
    }
  }
  minha = true;
  try {
    fs.writeFileSync(path.join(TRAVA, 'dono.json'), JSON.stringify({ pid: process.pid, quem, desde: Date.now() }));
    return await fazer();
  } finally {
    minha = false;
    try { fs.rmSync(TRAVA, { recursive: true, force: true }); } catch (e) { /* a próxima rodada tira */ }
  }
}

module.exports = { PASTA, achar, alvoDoAtalho, apagar, assinatura, atalhosDe, baixar, esperar, extrair7z, extrairZip, json, listar7z, rodar, tamanho, versao, vez };
