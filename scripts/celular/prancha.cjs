// Fotografa a página no tamanho de um celular, tela por tela, e junta as fotos em
// pranchas: imagens com várias telas lado a lado, para se olhar a página inteira
// em poucas imagens.
//
//   node scripts/celular/prancha.cjs                        a página inteira, em 390 x 844,
//                                                           quatro telas em cada prancha
//   node scripts/celular/prancha.cjs --largura 360 --altura 800
//   node scripts/celular/prancha.cjs --por 6                seis telas em cada prancha
//   node scripts/celular/prancha.cjs --seletor "#planos"    só aquela seção
//   node scripts/celular/prancha.cjs --arquivo en/index.html --nome ingles
//   node scripts/celular/prancha.cjs --movimento            com as animações (o padrão é
//                                                           "reduzir movimento": tudo à vista e parado)
//   node scripts/celular/prancha.cjs --nome planos          o nome dos arquivos (o padrão é "celular")
//   node scripts/celular/prancha.cjs --pasta C:/Temp/copia  outra cópia da página (ver scripts/chrome.cjs)
//
// Passo 1: abre a página na largura e na altura pedidas e rola de tela em tela.
// Cada passo é a altura da janela menos o cabeçalho fixo e menos 40 px, para uma
// tela repetir o fim da anterior. Cada foto vai para
// .tmp/celular/<nome>-<largura>-tela-NN.png. O limite é de 60 telas.
//
// Passo 2: junta as telas em grupos e grava cada grupo numa prancha,
// .tmp/celular/<nome>-<largura>-prancha-NN.png, com o número da tela e a posição
// da rolagem embaixo de cada uma.
//
// No fim o programa diz os nomes das pranchas, o total de telas e a altura da
// página. As telas e as pranchas de uma rodada anterior com o mesmo nome e a
// mesma largura são apagadas antes, para não sobrar foto velha no meio das novas.
//
// É o Chrome de computador numa janela estreita, e não um celular de verdade:
// mostra o arranjo da página, e não o toque nem as barras do navegador do celular.

const fs = require('fs');
const path = require('path');
const { abrir, esperar, servir, RAIZ } = require('../chrome.cjs');

const args = process.argv.slice(2);
const valor = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : padrao;
};
const tem = (nome) => args.includes(`--${nome}`);
const inteiro = (nome, padrao) => {
  const n = Number(valor(nome, padrao));
  if (!Number.isInteger(n) || n < 1) {
    console.error(`--${nome} pede um número inteiro maior que zero.`);
    process.exit(1);
  }
  return n;
};

const largura = inteiro('largura', 390);
const altura = inteiro('altura', 844);
const por = inteiro('por', 4);
const seletor = valor('seletor', '');
const arquivo = valor('arquivo', 'index.html');
const nome = valor('nome', 'celular');
const movimento = tem('movimento');
const pasta = path.join(RAIZ, '.tmp', 'celular');

const LIMITE = 60; // telas: página que não acaba não segura a rodada
const FOLGA = 16; // px em volta de cada tela, na prancha
const LEGENDA = 16; // px da linha da legenda, que fica 8 px abaixo da tela

const doisDigitos = (n) => String(n).padStart(2, '0');
const comBarras = (caminho) => caminho.replace(/\\/g, '/');
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

/** A pasta fica no OneDrive: o que falha com EBUSY ou EPERM espera 2 s e repete */
async function insistir(acao) {
  for (let vez = 1; ; vez++) {
    try { return acao(); } catch (e) {
      if (vez >= 5 || !['EBUSY', 'EPERM'].includes(e.code)) throw e;
      await esperar(2000);
    }
  }
}
const gravar = (destino, dados) => insistir(() => fs.writeFileSync(destino, dados));

/** Apaga as telas e as pranchas da rodada anterior com o mesmo nome e a mesma largura */
async function limpar() {
  const comeco = `${nome}-${largura}-`;
  for (const f of fs.readdirSync(pasta)) {
    if (!f.startsWith(comeco) || !/^(tela|prancha)-\d+\.png$/.test(f.slice(comeco.length))) continue;
    await insistir(() => fs.unlinkSync(path.join(pasta, f)));
  }
}

/** Onde a rolagem está, onde começa e acaba o que se fotografa e a altura da página */
async function medir(pagina) {
  const medida = await pagina.evaluate((s) => {
    const el = s ? document.querySelector(s) : null;
    if (s && !el) return null;
    const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho')) || 0;
    const r = el ? el.getBoundingClientRect() : null;
    const total = document.documentElement.scrollHeight;
    return {
      topo: el ? r.top + window.scrollY : 0,
      fim: el ? r.bottom + window.scrollY : total,
      total,
      cab,
      rolagem: window.scrollY,
    };
  }, seletor);
  if (!medida) throw new Error(`Não achei ${seletor} na página.`);
  return medida;
}

/**
 * O HTML de uma prancha: as telas em fileira, cada uma no tamanho real, com a
 * legenda embaixo. O contorno de 1 px é "outline", que não ocupa lugar: assim a
 * conta da largura da prancha fecha sem ele.
 */
const montar = (grupo) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Prancha</title>
<style>
  html, body { margin: 0; background: #2b2b2b; }
  .fileira { display: flex; align-items: flex-start; gap: ${FOLGA}px; padding: ${FOLGA}px; }
  figure { flex: none; width: ${largura}px; margin: 0; }
  img { display: block; width: ${largura}px; height: ${altura}px; outline: 1px solid #555; }
  figcaption { margin-top: 8px; font: 13px/${LEGENDA}px system-ui, "Segoe UI", Arial, sans-serif; color: #fff; white-space: nowrap; }
</style>
</head>
<body>
<div class="fileira">
${grupo.map((t) => `<figure><img alt="" src="data:image/png;base64,${t.png.toString('base64')}"><figcaption>tela ${doisDigitos(t.n)} · rolagem ${Math.round(t.rolagem)} px</figcaption></figure>`).join('\n')}
</div>
</body>
</html>`;

(async () => {
  if (/[\\/:*?"<>|]/.test(nome)) throw new Error(`O --nome vira nome de arquivo: "${nome}" tem sinal que arquivo não aceita.`);
  const larguraDaPrancha = por * largura + (por + 1) * FOLGA;
  const alturaDaPrancha = altura + FOLGA + 8 + LEGENDA + FOLGA; // a altura da tela mais 56
  if (larguraDaPrancha > 16000) throw new Error(`A prancha ficaria com ${larguraDaPrancha} px de largura, mais do que o Chrome fotografa: diminuir o --por.`);

  fs.mkdirSync(pasta, { recursive: true });
  const site = await servir();
  const navegador = await abrir({ largura, altura });
  try {
    // Passo 1: as telas
    const pagina = await navegador.newPage();
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(e.message));
    pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    if (!movimento) await pagina.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const resposta = await pagina.goto(site.url + arquivo, { waitUntil: 'load' });
    if (!resposta || !resposta.ok()) throw new Error(`Não achei ${arquivo} em ${comBarras(RAIZ)}.`);
    await pagina.evaluate(() => (document.fonts ? document.fonts.ready : null));
    await esperar(movimento ? 2200 : 900);

    let medida = await medir(pagina);
    const passo = altura - medida.cab - 40;
    if (passo < 1) throw new Error(`Com ${altura} px de altura não sobra tela para rolar: só o cabeçalho tem ${medida.cab} px.`);
    await limpar();

    const telas = [];
    let chegouAoFim = false;
    let y = seletor ? Math.max(0, medida.topo - medida.cab) : 0;
    for (let n = 1; n <= LIMITE; n++) {
      await pagina.evaluate((alvo) => window.scrollTo({ top: alvo, left: 0, behavior: 'instant' }), y);
      await esperar(movimento ? 1600 : 350);
      medida = await medir(pagina);
      // A rolagem não andou: a página não desce mais, e a foto sairia repetida
      if (telas.length && medida.rolagem <= telas[telas.length - 1].rolagem) { chegouAoFim = true; break; }
      const png = Buffer.from(await pagina.screenshot({ captureBeyondViewport: false }));
      await gravar(path.join(pasta, `${nome}-${largura}-tela-${doisDigitos(n)}.png`), png);
      telas.push({ n, rolagem: medida.rolagem, png });
      if (medida.rolagem + altura >= medida.fim - 4 || medida.rolagem + altura >= medida.total - 2) { chegouAoFim = true; break; }
      y = medida.rolagem + passo;
    }

    // Passo 2: as pranchas, numa página à parte do mesmo navegador
    const quadro = await navegador.newPage();
    await quadro.setViewport({ width: larguraDaPrancha, height: alturaDaPrancha, deviceScaleFactor: 1 });
    const pranchas = [];
    for (let i = 0; i < telas.length; i += por) {
      await quadro.setContent(montar(telas.slice(i, i + por)), { waitUntil: 'load' });
      await quadro.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode().catch(() => null))));
      const saida = path.join(pasta, `${nome}-${largura}-prancha-${doisDigitos(pranchas.length + 1)}.png`);
      await gravar(saida, Buffer.from(await quadro.screenshot({ captureBeyondViewport: false })));
      pranchas.push(saida);
    }

    pranchas.forEach((f) => console.log(comBarras(f)));
    console.log(`${plural(telas.length, 'tela', 'telas')} em ${plural(pranchas.length, 'prancha', 'pranchas')}. Altura total da página: ${medida.total} px.`);
    console.log(`As telas soltas: ${comBarras(path.join(pasta, `${nome}-${largura}-tela-NN.png`))}`);
    if (!chegouAoFim) console.log(`AVISO: parei no limite de ${LIMITE} telas, na rolagem de ${Math.round(telas[telas.length - 1].rolagem)} px. ${seletor ? 'A seção' : 'A página'} continua depois disso.`);
    if (erros.length) console.log(`ERROS NA PÁGINA (${erros.length}):\n  ${[...new Set(erros)].join('\n  ')}`);
  } finally {
    await navegador.close();
    await site.fechar();
  }
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
