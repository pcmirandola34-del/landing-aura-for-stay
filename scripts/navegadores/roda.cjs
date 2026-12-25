// Homio Stay: a página com a roda do mouse, e a rolagem que recua sem ninguém pedir
//
// Desce a página do topo ao fim girando a roda do mouse, como faz quem visita num
// computador, e conta quantas vezes a rolagem andou para trás. A ferramenta só
// gira a roda para baixo: todo passo para cima é do navegador ou da página.
//
// Por que existe. Em 24/12/2026, no WebKit (o motor do Safari), a rolagem recuou
// sozinha de 2 a 32 px, umas vinte vezes numa descida depressa. No Firefox
// também, em passos de 2 a 7 px. Quem move é a "âncora de rolagem" do navegador
// (a propriedade overflow-anchor do CSS), que tenta manter no lugar o trecho que
// se está lendo quando algo muda de tamanho acima dele. Naquele WebKit ela segue
// também o bloco que está entrando na tela (os [data-revelar] sobem de 20 a
// 32 px ao entrar) e, para segurá-lo, empurra o resto da página para baixo. No
// Chrome não aconteceu. A história está em decisoes/navegadores.md.
//
// Como se roda, de qualquer pasta (o que precisa estar instalado está no começo
// do navegadores.cjs):
//   node scripts/navegadores/roda.cjs                        Chrome, Firefox e WebKit, um de cada motor, na página desta pasta
//   node scripts/navegadores/roda.cjs webkit                 só esse (os nomes são os de navegadores.cjs --lista)
//   node scripts/navegadores/roda.cjs --site https://endereco-publicado/
//                                                            a página publicada, no lugar da desta pasta
//   node scripts/navegadores/roda.cjs webkit --sem-ancora    a prova: com a âncora de rolagem desligada, o recuo some?
//   node scripts/navegadores/roda.cjs webkit --css "[data-revelar] { overflow-anchor: none; }"
//                                                            a prova de um conserto: a regra de CSS vale só na página aberta
//   node scripts/navegadores/roda.cjs --controle             a régua da ferramenta: uma página em branco, comprida e parada
//   node scripts/navegadores/roda.cjs --janela               com a janela do navegador à vista
//   node scripts/navegadores/roda.cjs --pasta C:/Temp/copia  outra cópia da página (ver scripts/chrome.cjs)
//
// Só no tamanho de computador, que é onde há roda. Em cada navegador faz duas
// descidas, cada uma com a página recém-aberta, porque bloco que já entrou não
// entra de novo:
//   devagar    100 px a cada 100 ms, o passo de uma roda comum
//   depressa   300 px a cada 40 ms, o de quem gira a roda com força
// A cada 3.000 px para por uns 3 s e vê se a página se mexeu sozinha. A seta do
// mouse fica na margem esquerda, fora do conteúdo, para nada reagir a ela.
//
// O --sem-ancora põe na página aberta, e só nela, "overflow-anchor: none" no
// <html> e no <body>: serve para saber se o recuo é da âncora de rolagem. O --css
// põe a regra que vier escrita: serve para provar um conserto antes de mexer no
// CSS da página. Nenhum dos dois muda arquivo.
//
// O --controle troca a página por uma em branco, com 13.000 px de altura e nada
// que se mexa. É a régua da ferramenta: recuo nela é do navegador comandado por
// automação, e não da página. A outra prova da ferramenta é o plantado.cjs, que
// planta um recuo numa cópia da página e vê se ela acusa.
//
// O que sai: uma linha por descida, na tela e em
// .tmp/navegadores/<origem>/roda.txt (roda-sem-ancora.txt com --sem-ancora,
// roda-com-css.txt com --css; com --controle, a origem é "controle"; com
// --janela, ganha "-com-janela" no fim). O arquivo traz só os navegadores da
// última rodada. Um navegador por vez (apoio.vez), como na medição.
//
// Sai com código 1 se a rolagem recuou em algum navegador, ou se algum não abriu.

const fs = require('fs');
const path = require('path');
const { RAIZ, servir, esperar } = require('../chrome.cjs');
const apoio = require('./apoio.cjs');
const onde = require('./onde.cjs');
const { APARELHOS } = require('./aparelhos.cjs');

const MOTORES = { chromium: './motores/chromium.cjs', gecko: './motores/gecko.cjs', webkit: './motores/webkit.cjs' };
const UM_DE_CADA_MOTOR = ['chrome', 'firefox', 'webkit'];
const DESCIDAS = [
  { nome: 'devagar', passo: 100, pausa: 100 },
  { nome: 'depressa', passo: 300, pausa: 40 },
];
const TRECHO = 3000;   // px de roda entre uma parada e outra
const FOLGA = 1;       // px: menos que isto é arredondamento, e não recuo

const args = process.argv.slice(2);
const valor = (nome) => { const i = args.indexOf(nome); if (i < 0) return ''; const v = args[i + 1] || ''; args.splice(i, 2); return v; };
const ligado = (nome) => { const i = args.indexOf(nome); if (i < 0) return false; args.splice(i, 1); return true; };
const SITE = valor('--site');
const REGRA = valor('--css');
const SEM_ANCORA = ligado('--sem-ancora');
const CONTROLE = ligado('--controle');
const JANELA = ligado('--janela');
const NOMES = args.filter((a) => !a.startsWith('--')).flatMap((a) => a.split(',')).filter(Boolean);

// O CSS que entra na página aberta, e só nela
const CSS_A_MAIS = [SEM_ANCORA ? 'html, body { overflow-anchor: none !important; }' : '', REGRA].filter(Boolean).join('\n');

// A página de controle: comprida como a da Homio Stay, em branco e parada
const ALTURA_DO_CONTROLE = 13000;
const PAGINA_DE_CONTROLE = `data:text/html;charset=utf-8,${encodeURIComponent(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Controle</title></head><body style="margin:0"><div style="height:${ALTURA_DO_CONTROLE}px"></div></body></html>`)}`;

const ORIGEM = (CONTROLE ? 'controle' : SITE ? new URL(SITE).host.replace(/[^a-z0-9.-]/gi, '_') : 'local') + (JANELA ? '-com-janela' : '');
const SAIDA = path.join(RAIZ, '.tmp', 'navegadores', ORIGEM, `roda${SEM_ANCORA ? '-sem-ancora' : ''}${REGRA ? '-com-css' : ''}.txt`);

const primeiraLinha = (e) => String(e && e.message ? e.message : e).split('\n')[0];

// A pasta do projeto fica no OneDrive, que segura arquivo enquanto sincroniza
async function gravar(arquivo, conteudo) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(arquivo, conteudo); return; } catch (e) {
      if (vez >= 4 || !/EBUSY|EPERM/.test(e.code || '')) throw e;
      await esperar(2000);
    }
  }
}

const rolagem = (pagina) => pagina.evaluate(() => Math.round(window.scrollY));

/** Uma descida, do topo ao fim, numa página recém-aberta. Devolve o que a rolagem fez sem ninguém pedir. */
async function descer(nav, aparelho, url, descida) {
  const motor = require(MOTORES[nav.motor]);
  const sessao = await motor.abrir({ executavel: nav.executavel, receita: nav.receita, aparelho, reduzir: false, janela: JANELA });
  try {
    const { pagina } = sessao;
    await pagina.goto(url, { waitUntil: 'load', timeout: 90000 });
    if (!CONTROLE) {
      for (let vez = 0; vez < 130; vez++) {
        if (await pagina.evaluate(() => window.homioPronto === true && document.documentElement.classList.contains('pronto'))) break;
        await esperar(150);
      }
      await esperar(1500); // a entrada do topo
    }
    const ancora = await pagina.evaluate((css) => {
      if (css) {
        const estilo = document.createElement('style');
        estilo.textContent = css;
        document.head.appendChild(estilo);
      }
      // Todo passo para cima fica anotado: a ferramenta só gira a roda para baixo
      const m = { recuos: [], antes: Math.round(window.scrollY) };
      window.__roda = m;
      window.addEventListener('scroll', () => {
        const y = Math.round(window.scrollY);
        if (y < m.antes - 1) m.recuos.push(m.antes - y);
        m.antes = y;
      }, { passive: true, capture: true });
      const aceita = !!(window.CSS && CSS.supports && CSS.supports('overflow-anchor', 'none'));
      return aceita ? getComputedStyle(document.documentElement).overflowAnchor : 'este navegador não tem';
    }, CSS_A_MAIS);

    // A roda: no Puppeteer recebe um objeto; na Playwright, que comanda o WebKit, (deltaX, deltaY)
    const girar = nav.motor === 'webkit' ? (dy) => pagina.mouse.wheel(0, dy) : (dy) => pagina.mouse.wheel({ deltaY: dy });
    await pagina.mouse.move(12, Math.round(aparelho.altura / 2));

    const cada = Math.max(1, Math.round(TRECHO / descida.passo));
    const paradas = [];
    let antes = -1;
    let igual = 0;
    for (let giro = 1; giro <= 800 && igual < 10; giro++) {
      await girar(descida.passo);
      await esperar(descida.pausa);
      if (giro % cada === 0) {
        await esperar(600); // a roda termina de andar
        const a = await rolagem(pagina);
        await esperar(2600);
        const b = await rolagem(pagina);
        paradas.push(b - a);
      }
      const y = await rolagem(pagina);
      igual = y === antes ? igual + 1 : 0;
      antes = y;
    }
    await esperar(4000); // no fim da página, o que entra por último termina de entrar
    const fim = await pagina.evaluate(() => ({ y: Math.round(window.scrollY), maximo: Math.max(0, document.documentElement.scrollHeight - window.innerHeight), recuos: window.__roda.recuos }));
    return { versao: sessao.versao, comJanela: sessao.comJanela, ancora, paradas, ...fim };
  } finally {
    await sessao.fechar().catch(() => {});
  }
}

const px = (n) => `${n} px`;

function emTexto(descida, r) {
  const partes = [];
  const falta = r.maximo - r.y;
  partes.push(falta > FOLGA ? `parou ${px(falta)} antes do fim da página (${r.y} de ${r.maximo})` : 'chegou ao fim da página');
  if (r.recuos.length) {
    const menor = Math.min(...r.recuos);
    const maior = Math.max(...r.recuos);
    const soma = r.recuos.reduce((s, v) => s + v, 0);
    partes.push(`a rolagem recuou ${r.recuos.length === 1 ? 'uma vez' : `${r.recuos.length} vezes`} sem ninguém pedir, ${menor === maior ? `${px(maior)}` : `de ${menor} a ${px(maior)}`}${r.recuos.length > 1 ? ` (${px(soma)} somados)` : ''}`);
  } else {
    partes.push('nenhum recuo');
  }
  const mexidas = r.paradas.filter((d) => Math.abs(d) > FOLGA);
  partes.push(mexidas.length
    ? `parada, a página se mexeu em ${mexidas.length} de ${r.paradas.length} pausas (${mexidas.map((d) => `${d > 0 ? '+' : ''}${px(d)}`).join(', ')})`
    : `parada, não se mexeu (${r.paradas.length} pausas)`);
  return `  ${descida.nome} (${descida.passo} px a cada ${descida.pausa} ms): ${partes.join('; ')}`;
}

const recuou = (r) => r.recuos.length > 0 || r.paradas.some((d) => d < -FOLGA) || r.maximo - r.y > FOLGA;

(async () => {
  const navegadores = NOMES.length ? onde.escolher(NOMES) : onde.todos().filter((n) => UM_DE_CADA_MOTOR.includes(n.nome) && n.executavel);
  if (!navegadores.length) { console.error('Nenhum navegador para medir neste computador.'); process.exit(1); }
  const aparelho = APARELHOS.find((a) => a.nome === 'computador');

  const local = SITE || CONTROLE ? null : await servir();
  const url = CONTROLE ? PAGINA_DE_CONTROLE : SITE || local.url;
  const linhas = [];
  const dizer = (texto = '') => { console.log(texto); linhas.push(texto); };
  const comRecuo = [];
  const semAbrir = [];

  const comQue = REGRA
    ? ` (com este CSS a mais, só na página aberta: ${CSS_A_MAIS.replace(/\s+/g, ' ')})`
    : SEM_ANCORA ? ' (com a âncora de rolagem desligada: overflow-anchor: none)' : '';
  dizer('Homio Stay com a roda do mouse');
  dizer(`Página: ${CONTROLE ? `de controle, em branco, com ${ALTURA_DO_CONTROLE} px de altura e nada que se mexa` : url}${comQue}`);
  const d = new Date();
  const dois = (n) => String(n).padStart(2, '0');
  dizer(`Medido em ${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()} ${dois(d.getHours())}:${dois(d.getMinutes())}`);
  try {
    for (const nav of navegadores) {
      await apoio.vez(async () => {
        let cabecalho = false;
        for (const descida of DESCIDAS) {
          try {
            const r = await descer(nav, aparelho, url, descida);
            if (!cabecalho) {
              dizer(`\n${nav.titulo} · ${r.versao}, ${r.comJanela ? 'com janela' : 'sem janela'} · ${aparelho.titulo} (${aparelho.largura} × ${aparelho.altura}) · âncora de rolagem: ${r.ancora}`);
              cabecalho = true;
            }
            dizer(emTexto(descida, r));
            if (recuou(r) && !comRecuo.includes(nav.titulo)) comRecuo.push(nav.titulo);
          } catch (e) {
            if (!cabecalho) { dizer(`\n${nav.titulo}`); cabecalho = true; }
            dizer(`  ${descida.nome}: não deu para medir (${primeiraLinha(e)})`);
            if (!semAbrir.includes(nav.titulo)) semAbrir.push(nav.titulo);
          }
          await esperar(2500); // o navegador termina de sair
        }
        // Zen e LibreWolf criam atalho no menu Iniciar só de abrir: a ferramenta tira
        if (nav.portatil) apoio.atalhosDe(path.dirname(nav.executavel), { apagar: true });
      }, { quem: `roda do mouse no ${nav.titulo}` });
    }
  } finally {
    if (local) await local.fechar();
  }

  dizer('');
  dizer(comRecuo.length ? `A rolagem andou para trás sem ninguém pedir em: ${comRecuo.join(', ')}.` : 'Em nenhum navegador a rolagem andou para trás sem ninguém pedir.');
  if (semAbrir.length) dizer(`Não deu para medir: ${semAbrir.join(', ')}.`);
  if (CONTROLE) dizer('Esta é a página de controle: recuo nela é do navegador comandado por automação, e não da página da Homio Stay.');
  dizer('Não é medido aqui: o dedo, o Safari de verdade e o celular de verdade.');
  await gravar(SAIDA, `${linhas.join('\n')}\n`);
  console.log(`\nGravado em ${SAIDA.replace(/\\/g, '/')}`);
  process.exit(comRecuo.length || semAbrir.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
