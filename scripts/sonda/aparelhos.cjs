// Homio Stay: a página em todos os modos de celular do Chrome.
//
// Abre a página como cada aparelho da lista de "dispositivos" do Chrome (em pé
// e deitado), com toque e a densidade de tela dele, rola devagar até o fim para
// tudo entrar e fotografa a página tela por tela, como a pessoa vê (com o menu
// da Homio por cima). Monta uma folha por aparelho e mede, em cada um:
//   sobra      a página passa da largura da tela
//   letra      o menor texto à vista (e onde)
//   toque      link, botão ou controle com menos de 44 px na menor medida (link
//              no meio de uma frase não conta: a altura dele é a da linha)
//   encostado  texto que encosta na borda da tela (menos de 12 px)
//   partida    palavra partida no meio, em duas linhas
// Serve para olhar o celular inteiro de uma vez, antes e depois de mexer.
//
// Como rodar (de qualquer pasta; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/sonda/aparelhos.cjs [aparelhos] [--sem-fotos] [--pasta=<cópia>]
//   node scripts/sonda/aparelhos.cjs                    todos
//   node scripts/sonda/aparelhos.cjs se,12pro,fold5     só esses (nomes curtos abaixo)
//   node scripts/sonda/aparelhos.cjs deitados           só os deitados (em-pe: só os em pé)
//   node scripts/sonda/aparelhos.cjs se --sem-fotos     só as medidas, mais rápido
// Antes, montar a página: node scripts/montar.cjs
// Fotos e folhas em .tmp/aparelhos/<aparelho>/, medidas em .tmp/aparelhos/medidas.json.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { abrir, servir, esperar, RAIZ: PROJETO } = require('../chrome.cjs');

const opcao = (n) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').split('=')[1];
const RAIZ = opcao('pasta') ? path.resolve(PROJETO, opcao('pasta')) : PROJETO;
const SAIDA = path.join(PROJETO, '.tmp', 'aparelhos' + (opcao('pasta') ? '-' + path.basename(RAIZ) : ''));
const semFotos = process.argv.includes('--sem-fotos');
// Dois Chromes de cada vez: com mais, e outras ferramentas rodando junto, os quadros atrasam e a foto sai no meio de uma entrada
const AO_MESMO_TEMPO = 2;

// A lista do Chrome (DevTools, "Dimensions"), mais os dois menores que ainda se veem
const APARELHOS = [
  ['se', 'iPhone SE', 375, 667, 2],
  ['xr', 'iPhone XR', 414, 896, 2],
  ['12pro', 'iPhone 12 Pro', 390, 844, 3],
  ['14promax', 'iPhone 14 Pro Max', 430, 932, 3],
  ['pixel7', 'Pixel 7', 412, 915, 2.625],
  ['s8', 'Samsung Galaxy S8+', 360, 740, 4],
  ['s20', 'Samsung Galaxy S20 Ultra', 412, 915, 3.5],
  ['fold5', 'Galaxy Z Fold 5', 344, 882, 2.625],
  ['a51', 'Samsung Galaxy A51/71', 412, 914, 2.625],
  ['duo', 'Surface Duo', 540, 720, 2.5],
  ['iphone5', 'iPhone 5/SE (antigo)', 320, 568, 2],
  ['fold', 'Galaxy Fold (antigo, fechado)', 280, 653, 3],
  ['se-deitado', 'iPhone SE deitado', 667, 375, 2],
  ['12pro-deitado', 'iPhone 12 Pro deitado', 844, 390, 3],
  ['pixel7-deitado', 'Pixel 7 deitado', 915, 412, 2.625],
  ['14promax-deitado', 'iPhone 14 Pro Max deitado', 932, 430, 3],
];

const MEDIR = () => {
  const raiz = document.documentElement;
  const visivel = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false; } return true; };
  const nome = (el) => el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : '') + ((el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim() ? ` "${(el.innerText || el.textContent || el.getAttribute('aria-label')).trim().replace(/\s+/g, ' ').slice(0, 28)}"` : '');
  // O menor texto à vista, fora dos desenhos (que são enfeite, com aria-hidden)
  let menor = { px: 99, onde: '' };
  const textos = [];
  for (const el of document.querySelectorAll('main *, footer *')) {
    if (el.closest('[aria-hidden="true"], svg, .visualmente-oculto')) continue;
    const proprio = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!proprio || !visivel(el)) continue;
    const px = parseFloat(getComputedStyle(el).fontSize);
    textos.push(el);
    if (px < menor.px) menor = { px, onde: nome(el) };
  }
  // Alvos de toque pequenos (a área de toque é a da caixa)
  const naFrase = (el) => el.tagName === 'A' && getComputedStyle(el).display === 'inline' &&
    [...el.parentElement.childNodes].some((n) => n !== el && n.nodeType === 3 && n.textContent.trim().length > 1);
  const toque = [...document.querySelectorAll('main a, main button, main summary, main input, footer a, .topo')]
    .filter((el) => visivel(el) && el.getClientRects().length && !naFrase(el))
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => Math.min(r.width, r.height) < 44)
    .map(({ el, r }) => `${nome(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  // Texto que encosta na borda da tela
  const encostado = [...new Set(textos.filter((el) => { const r = el.getBoundingClientRect(); return r.width && (r.left < 12 || innerWidth - r.right < 12); })
    .filter((el) => !el.closest('.fichas, .cabecalho')).map(nome))].slice(0, 6);
  // Palavra partida no meio: um pedaço numa linha e o resto na de baixo. O hífen
  // separa palavras ("pós-venda" pode quebrar no hífen)
  const partida = [];
  const andar = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
  for (let n = andar.nextNode(); n && partida.length < 6; n = andar.nextNode()) {
    if (!n.parentElement || !visivel(n.parentElement) || n.parentElement.closest('.visualmente-oculto')) continue;
    const re = /[^\s\-\u2010-\u2015]{4,}/g;
    for (let m = re.exec(n.textContent); m; m = re.exec(n.textContent)) {
      const r = document.createRange();
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const tops = new Set([...r.getClientRects()].filter((q) => q.width > 0).map((q) => Math.round(q.top)));
      if (tops.size > 1) partida.push(`"${m[0]}" em ${nome(n.parentElement)}`);
    }
  }
  return {
    partida,
    sobra: raiz.scrollWidth - raiz.clientWidth,
    altura: raiz.scrollHeight,
    telas: Math.round((raiz.scrollHeight / innerHeight) * 10) / 10,
    letra: menor,
    toque: [...new Set(toque)].slice(0, 8),
    encostado,
  };
};

// A pasta fica no OneDrive, que segura arquivo enquanto sincroniza: espera 2 s e tenta de novo
async function comCalma(fazer) {
  for (let vez = 0; ; vez++) {
    try { return fazer(); } catch (e) {
      if (vez >= 3 || !['EBUSY', 'EPERM'].includes(e.code)) throw e;
      await esperar(2000);
    }
  }
}

async function aparelho(navegador, url, [curto, nome, largura, altura, densidade]) {
  const pasta = path.join(SAIDA, curto);
  fs.mkdirSync(pasta, { recursive: true });
  // Fotos novas no lugar das velhas; sem fotos, as velhas ficam
  if (!semFotos) for (const f of fs.readdirSync(pasta)) await comCalma(() => fs.unlinkSync(path.join(pasta, f)));
  const aba = await navegador.newPage();
  // Densidade de 2 no máximo nas fotos: nítido para olhar, sem arquivos enormes
  await aba.setViewport({ width: largura, height: altura, isMobile: true, hasTouch: true, deviceScaleFactor: semFotos ? 1 : Math.min(2, densidade) });
  await aba.goto(url, { waitUntil: 'load' });
  await esperar(2200);
  // Desce devagar até o fim, esperando quadros desenhados, para tudo entrar
  await aba.evaluate(async () => {
    const quadro = () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 3) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((ok) => setTimeout(ok, 90));
      await quadro();
    }
  });
  await esperar(1000);
  const medidas = await aba.evaluate(MEDIR);
  let fotos = 0;
  if (!semFotos) {
    // Volta ao topo e desce tela por tela, como quem lê
    await aba.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await esperar(600);
    for (let y = 0; y < medidas.altura; y += altura - 64) {
      await aba.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
      await esperar(450);
      await aba.screenshot({ path: path.join(pasta, `tela-${String(++fotos).padStart(2, '0')}.png`), captureBeyondViewport: false });
    }
  }
  await aba.close();
  return { curto, nome, tela: `${largura}x${altura}`, fotos, ...medidas };
}

// Uma folha por aparelho: as telas lado a lado, em fileiras
async function folhas(navegador, resultado) {
  const aba = await navegador.newPage();
  const POR_FILEIRA = resultado.tela.startsWith('2') || +resultado.tela.split('x')[0] < 500 ? 5 : 3;
  const [l, a] = resultado.tela.split('x').map(Number);
  const largura = l < 500 ? 300 : 460;
  const pasta = path.join(SAIDA, resultado.curto);
  const telas = fs.readdirSync(pasta).filter((f) => /^tela-\d+\.png$/.test(f)).sort();
  for (let i = 0, n = 1; i < telas.length; i += POR_FILEIRA * 2, n++) {
    const grupo = telas.slice(i, i + POR_FILEIRA * 2);
    const html = `<body style="margin:0;background:#777;padding:6px;display:grid;grid-template-columns:repeat(${POR_FILEIRA},${largura}px);gap:8px;font:12px sans-serif;color:#fff">${grupo.map((f) => `<figure style="margin:0"><img src="file:///${path.join(pasta, f).replace(/\\/g, '/')}" style="width:${largura}px;display:block">${resultado.nome} · ${f}</figure>`).join('')}</body>`;
    // A folha é só um meio de juntar as fotos: fica na pasta temporária do sistema
    const arq = path.join(os.tmpdir(), `homio-stay-folha-${process.pid}-${resultado.curto}.html`);
    fs.writeFileSync(arq, html);
    await aba.setViewport({ width: POR_FILEIRA * (largura + 8) + 12, height: Math.round((a / l) * largura) + 40 });
    await aba.goto('file:///' + arq.replace(/\\/g, '/'), { waitUntil: 'load' });
    await aba.screenshot({ path: path.join(pasta, `folha-${n}.png`), fullPage: true });
    try { fs.unlinkSync(arq); } catch (e) { /* fica para a limpeza do sistema */ }
  }
  await aba.close();
}

(async () => {
  const pedidos = (process.argv.slice(2).find((a) => !a.startsWith('--')) || 'todos').split(',');
  const lista = APARELHOS.filter(([c]) => pedidos.includes('todos') || pedidos.includes(c) || (pedidos.includes('deitados') && c.endsWith('-deitado')) || (pedidos.includes('em-pe') && !c.endsWith('-deitado')));
  fs.mkdirSync(SAIDA, { recursive: true });
  if (!lista.length) { console.log('Nenhum aparelho com esse nome. Existem: ' + APARELHOS.map(([c]) => c).join(', ') + ', deitados, em-pe'); process.exit(1); }
  const s = await servir(RAIZ);
  const navegadores = await Promise.all(Array.from({ length: Math.min(AO_MESMO_TEMPO, lista.length) }, () =>
    abrir({ largura: 1000, altura: 1000, args: ['--allow-file-access-from-files'] })));
  const resultados = [];
  try {
    const fila = [...lista];
    await Promise.all(navegadores.map(async (n) => {
      while (fila.length) {
        const a = fila.shift();
        const r = await aparelho(n, s.url, a);
        if (!semFotos) await folhas(n, r);
        resultados.push(r);
        const ruim = r.sobra > 0 || r.toque.length || r.encostado.length || r.partida.length;
        console.log(`${ruim ? 'REVER' : 'ok   '}  ${r.nome.padEnd(30)} ${r.tela.padEnd(8)} ${String(r.telas).padStart(4)} telas; menor letra ${r.letra.px} px (${r.letra.onde})` +
          `${r.sobra > 0 ? `; SOBRA ${r.sobra} px` : ''}${r.toque.length ? `; toque pequeno: ${r.toque.join(', ')}` : ''}${r.encostado.length ? `; encostado na borda: ${r.encostado.join(', ')}` : ''}` +
          `${r.partida.length ? `; palavra partida: ${r.partida.join(', ')}` : ''}`);
      }
    }));
  } finally {
    await Promise.all(navegadores.map((n) => n.close()));
    await s.fechar();
  }
  fs.writeFileSync(path.join(SAIDA, 'medidas.json'), JSON.stringify(resultados, null, 1));
  console.log(`\nfolhas em ${path.relative(PROJETO, SAIDA)}/<aparelho>/folha-N.png`);
})().catch((e) => { console.error(e); process.exit(1); });
