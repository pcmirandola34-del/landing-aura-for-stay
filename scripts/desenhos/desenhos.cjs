// Os desenhos das fichas de Ferramentas (#resultados): uma tela do sistema em
// miniatura por ficha.
//
// Os desenhos são escritos em fichas.cjs, com as peças de pecas.cjs, e este
// programa os grava na página, um <svg class="desenho"> por ficha. A página
// continua sem build: isto só serve para redesenhar. Mudou um desenho: mudar em
// fichas.cjs e rodar de novo. Não editar o <svg> das fichas à mão: a próxima
// rodada desfaz.
//
// Para gravar e conferir não precisa de nada. A galeria, as fotos e as medidas
// precisam do Chrome e do puppeteer-core (ver scripts/chrome.cjs). Rodar de
// qualquer pasta:
//
//   node scripts/desenhos/desenhos.cjs               grava os desenhos na página
//   node scripts/desenhos/desenhos.cjs --conferir    diz se a página está em dia (sai com 1 se não)
//   node scripts/desenhos/desenhos.cjs --galeria [largura da ficha] [ampliação]
//                                                    todos lado a lado, numa foto (padrão 374 px, 1x)
//   node scripts/desenhos/desenhos.cjs --foto <n> [ampliação] [largura]
//                                                    um só, de perto (n a partir de 1; padrão 3x, 374 px)
//   node scripts/desenhos/desenhos.cjs --tira <de>-<até> [ampliação] [largura]
//                                                    só os desenhos, sem o texto das fichas, de três em
//                                                    três (padrão 2x, 374 px)
//   node scripts/desenhos/desenhos.cjs --medir       refaz medidas.json (a largura das letras da
//                                                    Montserrat, que as etiquetas usam para caber)
// Com --ingles no fim, a galeria, a foto e a tira saem com os rótulos em inglês,
// como na página em inglês do site (o arquivo ganha "-en" no nome).
//
// A galeria e as fotos saem em .tmp/desenhos/ e usam o que está em fichas.cjs,
// gravado ou não na página. Os rótulos dos desenhos (PT e EN) vão para o pacote
// do site por scripts/site-novo/textos.cjs, que os lê de fichas.cjs (rotulos()).

const fs = require('fs');
const path = require('path');
const { abrir, servir, esperar, RAIZ } = require('../chrome.cjs');

// Onde moram as fichas. Enquanto a página é montada em partes (scripts/montar.cjs),
// é a parte da seção; NA INTEGRAÇÃO, quando o index.html voltar a ser a fonte,
// esta constante vira 'index.html' (e o lembrete de rodar o montar.cjs sai).
const ALVO = 'html/50-resultados.html';

const ARQUIVO = path.join(RAIZ, ALVO);
const SAIDA = path.join(RAIZ, '.tmp', 'desenhos');
const MONTADA = ALVO !== 'index.html'; // a página é montada a partir de partes

// A pasta fica no OneDrive, que às vezes segura o arquivo por um instante
async function gravar(arquivo, texto) {
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(arquivo, texto); return; }
    catch (erro) {
      if (vez >= 5 || !['EBUSY', 'EPERM'].includes(erro.code)) throw erro;
      await esperar(2000);
    }
  }
}

/* ── Gravar na página ────────────────────────────────────────────── */

// Cada ficha tem um <svg class="desenho"> numa linha só, logo depois do <li>
const DESENHO = /(<li class="ficha">\s*)<svg class="desenho"[^\n]*<\/svg>/g;

const quantos = () => require('./fichas.cjs').desenhos().length;

function montar() {
  const { desenhos } = require('./fichas.cjs');
  const antes = fs.readFileSync(ARQUIVO, 'utf8');
  let n = 0;
  const depois = antes.replace(DESENHO, (_, abre) => abre + (desenhos()[n++] || ''));
  if (n !== desenhos().length) throw new Error(`${ALVO} tem ${n} fichas e fichas.cjs tem ${desenhos().length} desenhos.`);
  return { antes, depois };
}

/* ── Galeria e fotos ─────────────────────────────────────────────── */

const INGLES = process.argv.includes('--ingles');

// Troca cada rótulo pelo inglês dele. O desenho é o mesmo: só a letra muda
function emIngles(svg) {
  const { rotulos } = require('./fichas.cjs');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ingles = new Map(rotulos().map(([pt, en]) => [esc(pt), esc(en)]));
  return svg.replace(/(<text\b[^>]*>)([^<]*)(<\/text>)/g, (_, abre, texto, fecha) => {
    if (!ingles.has(texto)) throw new Error(`Rótulo sem inglês: ${texto}`);
    return abre + ingles.get(texto) + fecha;
  });
}

// As folhas de estilo da página, na ordem dela: as mesmas que scripts/montar.cjs
// liga enquanto o css está em partes; depois da integração, o css/style.css
function folhas() {
  const pasta = path.join(RAIZ, 'css');
  if (fs.existsSync(path.join(pasta, 'style.css'))) return ['tema/tema.css', 'css/style.css', 'interface/interface.css'];
  const partes = fs.readdirSync(pasta).filter((f) => /^\d\d-.*\.css$/.test(f)).sort();
  const principais = partes.filter((f) => !f.endsWith('.resp.css') && f !== '95-responsivo.css');
  const ajustes = partes.filter((f) => f.endsWith('.resp.css'));
  return ['tema/tema.css', ...[...principais, '95-responsivo.css', ...ajustes].map((f) => `css/${f}`), 'interface/interface.css'];
}

function paginaDaGaleria(largura, quais, soDesenhos) {
  const { desenhos } = require('./fichas.cjs');
  const fonte = fs.readFileSync(ARQUIVO, 'utf8');
  const fichas = [...fonte.matchAll(/<li class="ficha">[\s\S]*?<\/li>/g)].map((m) => m[0]);
  const itens = desenhos().map((svg, i) => (fichas[i] || '<li class="ficha"><svg class="desenho"></svg></li>')
    .replace(/<svg class="desenho"[^\n]*<\/svg>/, () => (INGLES ? emIngles(svg) : svg))
    .replace('<li class="ficha">', `<li class="ficha vista" data-n="${i + 1}">`))
    .filter((_, i) => !quais || quais.includes(i + 1))
    .map((item) => (soDesenhos ? item.replace(/<h3>[\s\S]*<\/p>/, '') : item));
  return `<!DOCTYPE html>
<html lang="pt-BR" class="js">
<head>
<meta charset="utf-8" />
<base href="/" />
<!-- Sem ícone: o navegador não pede o /favicon.ico, que aqui não existe -->
<link rel="icon" href="data:," />
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
${folhas().map((f) => `<link rel="stylesheet" href="${f}" />`).join('\n')}
<style>
  html, body { min-height: 0; height: auto; }
  body { display: block; padding: 32px; }
  .galeria { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(${quais && !soDesenhos ? 1 : 3}, ${largura}px); gap: ${soDesenhos ? '24px' : '44px 34px'}; }
  /* As medidas que a ficha recebe da .vitrine, para a moldura e o desenho saírem do tamanho da página */
  .galeria { --ficha: ${largura}px; --ficha-moldura: clamp(12px, calc(var(--ficha) * 0.04 - 1px), 14px); }
  .galeria .ficha { display: block; grid-row: auto; }
  /* Tudo já montado, sem esperar a entrada */
  .galeria * { transition: none !important; }
</style>
</head>
<body>
<ul class="galeria">
${itens.join('\n')}
</ul>
</body>
</html>
`;
}

async function fotografar(nome, html, ampliar, larguraDaJanela) {
  fs.mkdirSync(SAIDA, { recursive: true });
  await gravar(path.join(SAIDA, `${nome}.html`), html);
  const site = await servir();
  // Janela baixa: a foto é da página inteira, e assim acaba onde as fichas acabam
  const navegador = await abrir({ largura: larguraDaJanela, altura: 240 });
  try {
    const pagina = await navegador.newPage();
    await pagina.setViewport({ width: larguraDaJanela, height: 240, deviceScaleFactor: ampliar });
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(String(e)));
    pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    await pagina.goto(`${site.url}.tmp/desenhos/${nome}.html`, { waitUntil: 'networkidle0' });
    await pagina.evaluate(() => document.fonts.ready);
    await esperar(400);
    const foto = path.join(SAIDA, `${nome}.png`);
    await pagina.screenshot({ path: foto, fullPage: true });
    console.log(foto.replace(/\\/g, '/'));
    if (erros.length) console.log('Erros na página:\n  ' + erros.join('\n  '));
  } finally {
    await navegador.close();
    await site.fechar();
  }
}

/* ── A largura das letras ────────────────────────────────────────── */

async function medir() {
  const letras = [];
  for (let c = 32; c < 127; c++) letras.push(String.fromCharCode(c));
  letras.push(...'áàâãäéêèíóôõöúüçÁÀÂÃÉÊÍÓÔÕÚÜÇñÑ·•€£²°ªº×–✓→↑↓…');
  const pesos = [500, 600, 700, 800];
  const navegador = await abrir();
  try {
    const pagina = await navegador.newPage();
    await pagina.setContent(`<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet" /></head><body></body></html>`, { waitUntil: 'load', timeout: 60000 });
    const medidas = await pagina.evaluate(async (letras, pesos) => {
      const saida = {};
      const tela = document.createElement('canvas').getContext('2d');
      for (const peso of pesos) {
        await document.fonts.load(`${peso} 100px Montserrat`, 'aáç€');
        if (!document.fonts.check(`${peso} 100px Montserrat`)) throw new Error('A Montserrat não carregou (peso ' + peso + ').');
        tela.font = `${peso} 100px Montserrat`;
        saida[peso] = {};
        for (const l of letras) saida[peso][l] = Math.round(tela.measureText(l).width * 10) / 1000;
      }
      return saida;
    }, letras, pesos);
    await gravar(path.join(__dirname, 'medidas.json'), JSON.stringify(medidas) + '\n');
    console.log(`medidas.json: ${letras.length} letras em ${pesos.length} pesos.`);
  } finally {
    await navegador.close();
  }
}

/* ── Linha de comando ────────────────────────────────────────────── */

(async () => {
  const [modo, a, b, c] = process.argv.slice(2).filter((p) => p !== '--ingles');
  const en = INGLES ? '-en' : '';
  try {
    if (modo === '--medir') {
      await medir();
    } else if (modo === '--galeria') {
      const largura = Number(a) || 374;
      await fotografar(`galeria-${largura}${en}`, paginaDaGaleria(largura), Number(b) || 1, largura * 3 + 34 * 2 + 64);
    } else if (modo === '--foto') {
      const n = Number(a);
      if (!(Number.isInteger(n) && n >= 1 && n <= quantos())) throw new Error(`Uso: --foto <n de 1 a ${quantos()}> [ampliação] [largura]`);
      const largura = Number(c) || 374;
      await fotografar(`ficha-${n}${en}`, paginaDaGaleria(largura, [n]), Number(b) || 3, largura + 64);
    } else if (modo === '--tira') {
      const [de, ate] = String(a).split('-').map(Number);
      if (!(de >= 1 && ate <= quantos() && de <= ate)) throw new Error(`Uso: --tira <de>-<até> [ampliação] [largura], de 1 a ${quantos()}`);
      const largura = Number(c) || 374;
      const quais = Array.from({ length: ate - de + 1 }, (_, i) => de + i);
      await fotografar(`tira-${de}-${ate}${en}`, paginaDaGaleria(largura, quais, true), Number(b) || 2, largura * 3 + 24 * 2 + 64);
    } else if (modo === '--conferir') {
      const { antes, depois } = montar();
      if (antes !== depois) { console.log(`Os desenhos de ${ALVO} não estão em dia. Rodar: node scripts/desenhos/desenhos.cjs`); process.exitCode = 1; }
      else console.log('Desenhos em dia.');
    } else if (!modo) {
      const { antes, depois } = montar();
      if (antes === depois) console.log(`Nada a gravar: os desenhos de ${ALVO} já estão em dia.`);
      else {
        await gravar(ARQUIVO, depois);
        console.log(`Desenhos gravados em ${ALVO}.`);
        if (MONTADA) console.log('Agora rodar: node scripts/montar.cjs  (o index.html é montado a partir de html/)');
      }
    } else {
      throw new Error('Modo desconhecido: ' + modo + '. Ver o começo deste arquivo.');
    }
  } catch (erro) {
    console.error(erro.message);
    process.exitCode = 1;
  }
})();
