// Homio Stay: a página no Firefox
//
// As outras ferramentas abrem a página no Chrome. Esta abre no Firefox sem janela,
// em 1366 × 800 e em 390 × 844, em português (index.html) e em inglês
// (en/index.html), usa a página como um visitante usaria e fotografa tela por tela.
// Não conserta nada: mede, fotografa e diz o que achou.
//
// Como se roda, de qualquer pasta (precisa do Firefox e, uma vez, de
// `npm install --prefix scripts/sonda`):
//   node scripts/firefox/firefox.cjs                as duas páginas, as duas larguras
//   node scripts/firefox/firefox.cjs --ingles       só a página em inglês
//   node scripts/firefox/firefox.cjs --portugues    só a página em português
//   node scripts/firefox/firefox.cjs --sem-fotos    só as medidas, sem as fotos tela por tela
//   node scripts/firefox/firefox.cjs --pasta C:/Temp/copia
//                                                   outra cópia da página (ver scripts/chrome.cjs)
//   node scripts/firefox/firefox.cjs --medir "document.querySelector('.conta').offsetHeight"
//                                                   não confere nada: imprime o resultado de uma conta
//                                                   feita dentro da página, nas duas larguras. É o par
//                                                   do scripts/sonda/medir.cjs, que mede no Chrome
//
// O caminho do Firefox mora só aqui (CANDIDATOS, logo abaixo). Para usar outro:
//   FIREFOX="C:/caminho/firefox.exe" node scripts/firefox/firefox.cjs
//
// O Firefox é comandado pelo puppeteer-core de scripts/sonda, pelo protocolo
// WebDriver BiDi. Ele abre com um perfil novo, criado na pasta temporária do
// sistema e apagado no fim: o Firefox de quem usa o computador pode ficar aberto,
// e o perfil dele não é tocado. No Windows, ao fechar, pode aparecer no terminal
// uma linha "ERRO: o processo ... não foi encontrado": é o puppeteer tentando
// encerrar um Firefox que já tinha saído sozinho, e não é defeito.
//
// O que confere, em cada largura e em cada idioma, e sai com código 1 se algo falhar:
//   - a página abre sem erro de JavaScript e sem arquivo que não carregou, o
//     sistema de interface liga (window.homioPronto, classes "js" e "pronto");
//   - nada passa da largura da janela: nem a página, nem uma das nove seções;
//   - a letra chegou: Montserrat 800 e o itálico Cormorant Garamond 600;
//   - nenhum grifo de título (a expressão em itálico) partido em duas linhas;
//   - o mapa do topo aparece;
//   - a conta da comissão responde ao controle deslizante (diária de 1500);
//   - a segunda dúvida abre e fecha com o clique;
//   - a seta do carrossel passa as fichas;
//   - os três planos ficam lado a lado em 1366 e os botões levam ao checkout;
//   - o botão de idioma vai e volta (em 390, pelo menu).
// Só registra, sem acusar: se este Firefox aceita subgrid, color-mix e text-wrap,
// o que ele responde sobre ponteiro e barra de rolagem, quantos quadros por
// segundo desenha e a altura de cada seção (para comparar com o Chrome).
//
// Em 390 o Firefox abre com a barra de rolagem por cima da página e com o
// ponteiro "de dedo", como no celular. Não é o Firefox do Android: é o do
// computador numa janela estreita. Celular de verdade continua sem ferramenta.
//
// Depois, com "reduzir movimento" ligado (tudo parado e à vista), fotografa a
// página de janela em janela. As fotos são para olhar: a ferramenta não julga
// aparência. A conta da comissão ganha uma foto de perto, porque o estilo do
// controle deslizante no Firefox é escrito à parte (::-moz-range-track,
// ::-moz-range-thumb e ::-moz-range-progress, em css/style.css).
//
// Saídas em .tmp/firefox/: relatorio.txt e as fotos
//   pt-1366-01.png, pt-390-01.png, en-1366-01.png, en-390-01.png ...  tela por tela
//   conta-pt-1366.png, controle-pt-1366.png ...                       a conta de perto, com a diária em 1500
//   conta-parada-pt-1366.png ...                                      a conta como abre, no dobro do tamanho
//   menu-pt-390.png, menu-en-390.png                                  o menu do celular aberto

const fs = require('fs');
const path = require('path');
const { RAIZ, esperar, puppeteer, servir } = require('../chrome.cjs');

const CANDIDATOS = [
  process.env.FIREFOX,
  'C:/Program Files/Mozilla Firefox/firefox.exe',
  'C:/Program Files (x86)/Mozilla Firefox/firefox.exe',
  '/Applications/Firefox.app/Contents/MacOS/firefox',
  '/usr/bin/firefox',
].filter(Boolean);
const FIREFOX = CANDIDATOS.find((c) => fs.existsSync(c));

const SAIDA = path.join(RAIZ, '.tmp', 'firefox');
const JANELAS = [{ largura: 1366, altura: 800 }, { largura: 390, altura: 844 }];
const CELULAR = 520;      // até esta largura a rodada imita o celular (barra por cima, ponteiro de dedo)
const PRAZO = 60000;      // o computador pode estar ocupado: nenhuma espera do navegador passa disto
const SOBRA = 100;        // quanto uma foto repete da anterior, em px: a barra do topo cobre uns 85
const ASSENTAR = 8000;   // quanto se espera um movimento da página chegar ao fim (a conta, a mola das dúvidas)
const CHECKOUT = 'https://www.auraforstay.com.br/checkout?plano=';

const args = process.argv.slice(2);
const SEM_FOTOS = args.includes('--sem-fotos');
const IDIOMAS = [
  { sigla: 'pt', arquivo: 'index.html', lang: 'pt-BR', diaria: 'R$ 1.500' },
  { sigla: 'en', arquivo: 'en/index.html', lang: 'en', diaria: 'R$ 1,500' },
].filter((i) => (args.includes('--ingles') ? i.sigla === 'en' : args.includes('--portugues') ? i.sigla === 'pt' : true));

/* ── Relatório ───────────────────────────────────────────────────── */

const linhas = [];
const achados = [];
let feitos = 0;
const dizer = (texto = '') => { console.log(texto); linhas.push(texto); };
const curto = (visto) => (visto === undefined ? '' : `: ${typeof visto === 'string' ? visto : JSON.stringify(visto)}`);
const conferir = (certo, onde, oQue, visto) => {
  feitos++;
  if (!certo) achados.push(`${onde}: ${oQue}`);
  dizer(`  ${certo ? 'ok    ' : 'FALHOU'} ${oQue}${curto(visto)}`);
};
const nota = (oQue, visto) => dizer(`  nota   ${oQue}${curto(visto)}`);

// Grava com paciência: a pasta fica no OneDrive, que às vezes segura o arquivo
async function gravar(arquivo, conteudo) {
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(arquivo, conteudo); return; } catch (e) {
      if (vez >= 4 || !/EBUSY|EPERM/.test(e.code || '')) throw e;
      await esperar(2000);
    }
  }
}

// Fotografa (a página ou um elemento) e grava em .tmp/firefox/, com a mesma paciência
const foto = async (alvo, nome) => gravar(path.join(SAIDA, nome), await alvo.screenshot());

/* ── O Firefox ───────────────────────────────────────────────────── */

/**
 * Abre o Firefox sem janela, com perfil temporário. O que no Chrome se liga
 * página por página (reduzir movimento, celular) aqui é preferência do
 * navegador, e por isso cada rodada abre o seu.
 */
function abrirFirefox({ largura, altura, reduzir = false }) {
  if (!FIREFOX) throw new Error('Não achei o Firefox. Dizer onde está: FIREFOX="C:/caminho/firefox.exe" node scripts/firefox/firefox.cjs');
  const celular = largura <= CELULAR;
  return puppeteer().launch({
    browser: 'firefox',
    executablePath: FIREFOX,
    headless: true,
    defaultViewport: { width: largura, height: altura },
    args: ['--no-remote'], // não conversa com o Firefox que já estiver aberto
    // Com a tecla Shift apertada na hora de abrir (alguém jogando ou digitando no
    // computador), o Firefox pergunta se é para entrar no modo de segurança. Sem
    // janela, ninguém responde, e ele fica parado até o prazo estourar
    // ("session.new timed out"). Esta variável faz o Firefox ignorar a tecla
    env: { ...process.env, MOZ_DISABLE_SAFE_MODE_KEY: '1' },
    protocolTimeout: PRAZO * 2,
    extraPrefsFirefox: {
      'ui.prefersReducedMotion': reduzir ? 1 : 0,
      // Celular: a barra de rolagem fica por cima da página e o ponteiro é o dedo
      // (1 = impreciso, sem "passar por cima"). Computador: barra fixa e mouse
      ...(celular ? { 'ui.useOverlayScrollbars': 1, 'ui.primaryPointerCapabilities': 1, 'ui.allPointerCapabilities': 1 } : {}),
    },
  });
}

async function novaPagina(navegador, erros, { largura, altura }) {
  const pagina = await navegador.newPage();
  pagina.setDefaultTimeout(PRAZO);
  pagina.setDefaultNavigationTimeout(PRAZO);
  await pagina.setViewport({ width: largura, height: altura });
  pagina.on('pageerror', (e) => erros.push(`erro: ${e.message}`));
  pagina.on('console', (m) => { if (m.type() === 'error') erros.push(`console: ${m.text()}`); });
  pagina.on('requestfailed', (r) => erros.push(`não carregou: ${r.url()}`));
  pagina.on('response', (r) => { if (r.status() >= 400) erros.push(`${r.status()}: ${r.url()}`); });
  return pagina;
}

// Abre a página e espera o sistema de interface ligar e a letra chegar
async function abrirPagina(pagina, url) {
  await pagina.goto(url, { waitUntil: 'load' });
  await pagina.waitForFunction(() => window.homioPronto === true && document.documentElement.classList.contains('pronto'), { timeout: 20000 }).catch(() => {});
  await pagina.evaluate(() => Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 15000))]).then(() => true));
  await esperar(1500);
}

// Clica e espera a outra página
async function trocarIdioma(pagina, seletor) {
  await Promise.all([pagina.waitForNavigation({ waitUntil: 'load' }), pagina.click(seletor)]);
  await esperar(1200); // a letra chega e o lugar é reposto
}

// Pergunta de 150 em 150 ms até a resposta servir, ou até o prazo. Devolve a última
// resposta e quanto tempo levou: com o computador ocupado o Firefox sem janela
// desenha poucos quadros por segundo, e um movimento de 1 s pode levar 3
async function ate(perguntar, serve, prazo = ASSENTAR) {
  const comeco = Date.now();
  for (;;) {
    const visto = await perguntar();
    const ms = Date.now() - comeco;
    if (serve(visto)) return { visto, ms, chegou: true };
    if (ms >= prazo) return { visto, ms, chegou: false };
    await esperar(150);
  }
}
const segundos = (ms) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`;

const ondeEstou = (pagina) => pagina.evaluate(() => ({ caminho: location.pathname, lang: document.documentElement.lang }));

/* ── As medidas de uma página, numa largura ──────────────────────── */

async function medirPagina(navegador, site, idioma, janela) {
  const onde = `${idioma.sigla} ${janela.largura}`;
  const erros = [];
  const pagina = await novaPagina(navegador, erros, janela);
  dizer(`\n${idioma.arquivo}, ${janela.largura} × ${janela.altura}`);
  try {
    await abrirPagina(pagina, site.url + idioma.arquivo);

    // 1. Ligou?
    const base = await pagina.evaluate(async () => {
      const raiz = document.documentElement;
      // Quantos quadros o navegador desenha em 1 s: diz se a máquina está folgada
      const quadros = await new Promise((ok) => {
        let n = 0;
        const fim = performance.now() + 1000;
        const contar = () => { n++; if (performance.now() < fim) requestAnimationFrame(contar); else ok(n); };
        requestAnimationFrame(contar);
      });
      const largura = raiz.clientWidth;
      const secoes = [...document.querySelectorAll('main section[id]')].map((s) => ({ id: s.id, largura: Math.round(s.getBoundingClientRect().width * 10) / 10, altura: Math.round(s.getBoundingClientRect().height) }));
      // A letra: o Firefox responde "sim" ao check de uma letra que a página nem
      // declara. Por isso conta também se o arquivo dela foi carregado e se um
      // texto escrito com ela mede diferente do mesmo texto na letra reserva
      const tela = document.createElement('canvas').getContext('2d');
      const mede = (fonte, reserva) => {
        tela.font = `${fonte}, ${reserva}`;
        const com = tela.measureText('Reservas diretas, sem comissão 0123').width;
        tela.font = fonte.replace(/"?[A-Z][A-Za-z ]+"?$/, reserva);
        return Math.abs(com - tela.measureText('Reservas diretas, sem comissão 0123').width) > 0.5;
      };
      const carregadas = (familia) => [...document.fonts].filter((f) => f.family.replace(/["']/g, '') === familia && f.status === 'loaded').length;
      const mapa = document.querySelector('.mapa');
      const caixaMapa = mapa ? mapa.getBoundingClientRect() : null;
      // O grifo é a expressão em itálico de cada título. Partido em duas linhas, deixa
      // uma palavra sozinha embaixo ("Homio / Stay."). No Firefox isso acontece onde
      // no Chrome não: o grifo é 16% maior que o resto, a linha em que ele cai fica
      // mais alta, e o Firefox desiste de equilibrar o título (text-wrap: balance)
      // quando a altura das linhas muda de uma tentativa para a outra
      const partidos = [...document.querySelectorAll('.grifo')].filter((g) => g.getClientRects().length > 1).map((g) => {
        const titulo = g.closest('h1, h2, h3') || g.parentElement;
        return `"${g.textContent.trim()}", em "${titulo.textContent.trim().replace(/\s+/g, ' ')}"`;
      });
      return {
        quadros,
        partidos,
        pronto: window.homioPronto === true,
        js: raiz.classList.contains('js'),
        classePronto: raiz.classList.contains('pronto'),
        lang: raiz.lang,
        janela: window.innerWidth,
        largura,
        rolavel: raiz.scrollWidth,
        secoes,
        largas: secoes.filter((s) => s.largura > largura + 0.5),
        montserrat: { check: document.fonts.check('800 16px Montserrat'), arquivos: carregadas('Montserrat'), desenha: mede('800 40px Montserrat', 'monospace') },
        cormorant: { check: document.fonts.check('italic 600 16px "Cormorant Garamond"'), arquivos: carregadas('Cormorant Garamond'), desenha: mede('italic 600 40px "Cormorant Garamond"', 'monospace') },
        mapa: caixaMapa ? { largura: Math.round(caixaMapa.width), altura: Math.round(caixaMapa.height), visivel: getComputedStyle(mapa).display !== 'none' && getComputedStyle(mapa).visibility !== 'hidden' } : null,
        subgrid: CSS.supports('grid-template-rows', 'subgrid'),
        colorMix: CSS.supports('color', 'color-mix(in srgb, red, blue)'),
        balance: CSS.supports('text-wrap', 'balance'),
        pretty: CSS.supports('text-wrap', 'pretty'),
        reduzir: matchMedia('(prefers-reduced-motion: reduce)').matches,
        passarPorCima: matchMedia('(hover: hover)').matches,
        dedo: matchMedia('(pointer: coarse)').matches,
      };
    });
    conferir(base.pronto && base.js && base.classePronto, onde, 'o sistema de interface ligou (homioPronto, classes "js" e "pronto")', { homioPronto: base.pronto, js: base.js, pronto: base.classePronto });
    conferir(base.lang === idioma.lang, onde, `lang="${idioma.lang}"`, base.lang);
    conferir(base.rolavel <= base.largura, onde, 'a página não passa da largura da janela', `página ${base.rolavel} px, janela ${base.largura} px`);
    conferir(base.secoes.length === 9 && base.largas.length === 0, onde, 'as nove seções cabem na janela', base.largas.length ? base.largas : `${base.secoes.length} seções, a mais larga com ${Math.max(...base.secoes.map((s) => s.largura))} px`);
    conferir(base.montserrat.check && base.montserrat.arquivos > 0 && base.montserrat.desenha, onde, 'a letra Montserrat 800 chegou', base.montserrat);
    conferir(base.cormorant.check && base.cormorant.arquivos > 0 && base.cormorant.desenha, onde, 'a letra do grifo, Cormorant Garamond itálico 600, chegou', base.cormorant);
    conferir(!!base.mapa && base.mapa.visivel && base.mapa.largura > 0 && base.mapa.altura > 0, onde, 'o mapa do topo aparece', base.mapa && `${base.mapa.largura} × ${base.mapa.altura} px`);
    conferir(base.partidos.length === 0, onde, 'nenhum grifo de título partido em duas linhas', base.partidos);
    nota('este Firefox aceita subgrid', base.subgrid ? 'sim' : 'não');
    nota('este Firefox aceita color-mix', base.colorMix ? 'sim' : 'não');
    // Sem o "pretty" um parágrafo pode quebrar uma linha antes ou depois do que no Chrome: muda a altura, não estraga
    nota('este Firefox aceita text-wrap: balance (títulos) e pretty (parágrafos)', `${base.balance ? 'sim' : 'não'} e ${base.pretty ? 'sim' : 'não'}`);
    nota('janela e ponteiro', `janela ${base.janela} px, página ${base.largura} px (barra de rolagem ${base.janela - base.largura} px), passar por cima: ${base.passarPorCima ? 'sim' : 'não'}, dedo: ${base.dedo ? 'sim' : 'não'}, reduzir movimento: ${base.reduzir ? 'sim' : 'não'}`);
    nota('quadros desenhados em 1 s (60 é a máquina folgada)', String(base.quadros));
    // Para comparar com o Chrome (node scripts/sonda/medir.cjs): seção mais alta ou mais baixa é layout diferente
    nota('altura de cada seção, em px', base.secoes.map((s) => `${s.id} ${s.altura}`).join(', '));

    // 2. A conta da comissão. O número corre até o valor novo: com a máquina
    // folgada chega antes de 1,5 s; aqui se espera mais e se anota quanto levou
    const conta = await pagina.evaluate(async () => {
      const faixa = document.getElementById('conta-diaria');
      if (!faixa) return null;
      faixa.scrollIntoView({ block: 'center', behavior: 'instant' });
      const antes = document.querySelector('.conta__diaria').textContent.trim();
      faixa.value = '1500';
      faixa.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((ok) => setTimeout(ok, 1500));
      const caixa = faixa.getBoundingClientRect();
      return { antes, em1500ms: document.querySelector('.conta__diaria').textContent.trim(), falado: faixa.getAttribute('aria-valuetext'), faixa: `${Math.round(caixa.width)} × ${Math.round(caixa.height)} px` };
    });
    const diaria = conta
      ? await ate(() => pagina.evaluate(() => document.querySelector('.conta__diaria').textContent.trim()), (texto) => texto === idioma.diaria)
      : { visto: '', ms: 0, chegou: false };
    conferir(!!conta && diaria.chegou, onde, `a conta: diária de 1500 aparece como "${idioma.diaria}"`, { ...conta, depois: diaria.visto, chegouEm: segundos(1500 + diaria.ms) });
    await esperar(1500); // os outros números da conta terminam de correr
    for (const [nome, seletor] of [['conta', '.conta'], ['controle', '.conta__controle']]) {
      try {
        const peca = await pagina.$(seletor);
        // De perto e no dobro do tamanho: o trilho tem 6 px de altura
        if (nome === 'controle') await pagina.setViewport({ width: janela.largura, height: janela.altura, deviceScaleFactor: 2 });
        await esperar(300);
        await foto(peca, `${nome}-${idioma.sigla}-${janela.largura}.png`);
      } catch (e) {
        nota(`não deu para fotografar ${seletor}`, e.message);
      }
    }
    await pagina.setViewport({ width: janela.largura, height: janela.altura });
    await esperar(300);

    // 3. As dúvidas: a segunda abre e fecha
    const segunda = '#duvidas details:nth-of-type(2)';
    const duvida = () => pagina.evaluate((s) => {
      const d = document.querySelector(s);
      const r = d && d.querySelector('.pergunta__resposta');
      return d ? { aberta: d.open, resposta: r ? Math.round(r.getBoundingClientRect().height) : 0, caixa: Math.round(d.getBoundingClientRect().height) } : null;
    }, segunda);
    const total = await pagina.evaluate(() => document.querySelectorAll('#duvidas details').length);
    const fechada = await duvida();
    // A caixa abre e fecha com mola: espera-se ela assentar, e anota-se o tempo
    await pagina.click(`${segunda} > summary`);
    const abriu = await ate(duvida, (d) => !!d && !!fechada && d.aberta && d.resposta > 0 && d.caixa >= fechada.caixa + d.resposta - 1);
    conferir(!!fechada && !fechada.aberta && abriu.chegou, onde, `dúvidas (${total}): clicar na segunda abre, e a resposta ganha altura`, { antes: fechada, depois: abriu.visto, levou: segundos(abriu.ms) });
    await esperar(600);
    await pagina.click(`${segunda} > summary`);
    const fechou = await ate(duvida, (d) => !!d && !!fechada && !d.aberta && d.caixa === fechada.caixa);
    conferir(fechou.chegou, onde, 'clicar de novo fecha, na altura de antes', { depois: fechou.visto, levou: segundos(fechou.ms) });

    // 4. O carrossel: a seta de avançar passa as fichas
    const fichas = () => pagina.evaluate(() => {
      const todas = [...document.querySelectorAll('#resultados .ficha')];
      const janelaDasFichas = document.querySelector('#resultados .fichas-janela');
      return {
        esquerdas: todas.map((f) => Math.round(f.getBoundingClientRect().left)),
        passo: todas.length > 1 ? Math.round(todas[1].getBoundingClientRect().left - todas[0].getBoundingClientRect().left) : 0,
        rolagem: janelaDasFichas ? Math.round(janelaDasFichas.scrollLeft) : 0,
      };
    });
    const setas = await pagina.evaluate(() => [...document.querySelectorAll('#resultados [data-passar]')].map((s) => {
      const c = s.getBoundingClientRect();
      return { sentido: s.dataset.passar, nome: s.getAttribute('aria-label'), largura: Math.round(c.width), altura: Math.round(c.height), visivel: getComputedStyle(s).display !== 'none' && getComputedStyle(s).visibility !== 'hidden' };
    }));
    conferir(setas.length === 2 && setas.every((s) => s.visivel && s.largura > 0 && s.altura > 0), onde, 'o carrossel tem as duas setas, à vista', setas);
    if (setas.length === 2 && setas.every((s) => s.visivel)) {
      const avanca = '#resultados [data-passar="1"]';
      await pagina.hover(avanca); // com o mouse em cima a fileira para de andar sozinha
      await esperar(1500);
      const parada1 = await fichas();
      await esperar(700);
      const parada2 = await fichas();
      await pagina.click(avanca);
      await esperar(2500);
      const depois = await fichas();
      // Quanto andou a ficha que mais andou. A fileira dá a volta: uma ficha
      // que sai por um lado reaparece do outro, e por isso vale a mediana
      const andou = (a, b) => {
        const d = a.esquerdas.map((x, i) => Math.abs(x - b.esquerdas[i])).sort((x, y) => x - y);
        return d.length ? d[Math.floor(d.length / 2)] : 0;
      };
      const sozinha = andou(parada1, parada2);
      const comSeta = andou(parada2, depois);
      conferir(comSeta > 40 && comSeta > sozinha * 3, onde, 'clicar na seta de avançar passa as fichas', `andou ${comSeta} px com o clique (uma ficha tem ${parada2.passo} px); parada, em 0,7 s, andou ${sozinha} px`);
    }

    // 5. Os planos
    const planos = await pagina.evaluate(() => ({
      cartoes: [...document.querySelectorAll('#planos .plano')].map((p) => {
        const c = p.getBoundingClientRect();
        return { topo: Math.round(c.top + scrollY), esquerda: Math.round(c.left), largura: Math.round(c.width), altura: Math.round(c.height) };
      }),
      botoes: [...document.querySelectorAll('#planos .plano__botao')].map((b) => b.href),
    }));
    const tres = planos.cartoes.length === 3;
    const mesmaLinha = tres && planos.cartoes.every((c) => Math.abs(c.topo - planos.cartoes[0].topo) <= 2) && planos.cartoes[0].esquerda < planos.cartoes[1].esquerda && planos.cartoes[1].esquerda < planos.cartoes[2].esquerda;
    const empilhados = tres && planos.cartoes[0].topo < planos.cartoes[1].topo && planos.cartoes[1].topo < planos.cartoes[2].topo;
    if (janela.largura >= 1200) conferir(mesmaLinha, onde, 'os três planos ficam lado a lado, na mesma linha', planos.cartoes);
    else conferir(tres && (mesmaLinha || empilhados) && planos.cartoes.every((c) => c.largura <= base.largura), onde, `os três planos cabem na janela (${mesmaLinha ? 'lado a lado' : 'um embaixo do outro'})`, planos.cartoes);
    conferir(planos.botoes.length === 3 && ['start', 'core', 'max'].every((p, i) => planos.botoes[i] === CHECKOUT + p), onde, 'os três botões levam ao checkout do Aura (start, core, max)', planos.botoes);

    // 6. As fileiras do celular (até 640 px, celular/celular.css): cada lista desliza de
    // lado, tem uma aba ou um ponto por cartão (interface/celular.js), e a marca
    // acompanha quando a lista vai até o último cartão. E a foto do financeiro cobre
    // a janela dela: a medida da foto usa cqh e cqw, que os navegadores ganharam em 2023.
    // A fileira dos planos tem a altura do plano da vez (max-height com variável e
    // overflow: clip no cartão, com a medida feita pelo interface/celular.js): em cada
    // parada o cartão não pode cortar o próprio pé nem ficar com pé vazio
    if (janela.largura <= 640) {
      const fileiras = await pagina.evaluate(async () => {
        const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
        const achadas = [];
        for (const seletor of ['.frentes', '.pares', '.depoimentos', '.planos__lista']) {
          const lista = document.querySelector(seletor);
          if (!lista) { achadas.push({ lista: seletor, cartoes: 0 }); continue; }
          const cartoes = [...lista.children];
          const antes = lista.previousElementSibling;
          const depois = lista.nextElementSibling;
          const abas = antes && antes.classList.contains('abas') ? [...antes.children] : [];
          const pontos = depois && depois.classList.contains('pontos') ? [...depois.children] : [];
          const marcado = () => (abas.length ? abas.findIndex((b) => b.getAttribute('aria-current') === 'true') : pontos.findIndex((p) => p.classList.contains('ativo')));
          const desliza = /auto|scroll/.test(getComputedStyle(lista).overflowX) && lista.scrollWidth > lista.clientWidth + 1;
          const ultimo = cartoes.length - 1;
          lista.scrollIntoView({ block: 'center', behavior: 'instant' });
          lista.scrollTo({ left: cartoes[ultimo].getBoundingClientRect().left - cartoes[0].getBoundingClientRect().left, behavior: 'instant' });
          await espera(700);
          const q = cartoes[ultimo].getBoundingClientRect();
          achadas.push({ lista: seletor, cartoes: cartoes.length, marcas: abas.length || pontos.length, desliza, marcadoNoUltimo: marcado() + 1, inteiro: q.left >= -1 && q.right <= innerWidth + 1 });
        }
        const planos = [];
        const dosPlanos = document.querySelector('.planos__lista');
        const px = (v) => parseFloat(v) || 0;
        for (const cartao of dosPlanos ? [...dosPlanos.children] : []) {
          dosPlanos.scrollTo({ left: cartao.getBoundingClientRect().left - dosPlanos.children[0].getBoundingClientRect().left, behavior: 'instant' });
          await espera(600);
          const caixa = cartao.getBoundingClientRect();
          const ultimo = [...cartao.children].reverse().find((f) => !/absolute|fixed/.test(getComputedStyle(f).position));
          const cs = getComputedStyle(cartao);
          const fim = ultimo ? ultimo.getBoundingClientRect().bottom + px(getComputedStyle(ultimo).marginBottom) + px(cs.paddingBottom) + px(cs.borderBottomWidth) : caixa.bottom;
          // pe: quanto a caixa passa do fim do conteúdo (negativo: o conteúdo passa da caixa)
          planos.push({ altura: Math.round(caixa.height), pe: Math.round(caixa.bottom - fim) });
        }
        const tela = document.querySelector('.frente .tela');
        const foto = tela && tela.querySelector('img');
        const t = tela ? tela.getBoundingClientRect() : null;
        const f = foto ? foto.getBoundingClientRect() : null;
        const cobre = !!t && !!f && f.left <= t.left + 0.5 && f.top <= t.top + 0.5 && f.right >= t.right - 0.5 && f.bottom >= t.bottom - 0.5;
        return { achadas, planos, cobre, janela: t ? [Math.round(t.width), Math.round(t.height)] : null, foto: f ? [Math.round(f.width), Math.round(f.height)] : null };
      });
      const certas = fileiras.achadas.length === 4 && fileiras.achadas.every((f) => f.desliza && f.cartoes > 1 && f.marcas === f.cartoes && f.marcadoNoUltimo === f.cartoes && f.inteiro);
      conferir(certas, onde, 'as quatro fileiras do celular deslizam de lado, com uma aba ou um ponto por cartão, e a marca acompanha até o último', fileiras.achadas);
      conferir(fileiras.planos.length === 3 && fileiras.planos.every((p) => p.pe >= -2 && p.pe <= 3), onde, 'a fileira dos planos tem a altura do plano da vez: nenhum cartão com o pé cortado nem vazio', fileiras.planos);
      conferir(fileiras.cobre, onde, 'a foto do financeiro cobre a janela dela', { janela: fileiras.janela, foto: fileiras.foto });
    }

    conferir(erros.length === 0, onde, 'nenhum erro de JavaScript e nenhum arquivo que não carregou', erros);
  } catch (e) {
    conferir(false, onde, 'a rodada chegou ao fim', e.message);
    if (erros.length) nota('erros vistos até ali', erros);
  } finally {
    await pagina.close().catch(() => {});
  }
}

/* ── O botão de idioma, numa largura: ida e volta ────────────────── */

async function medirIdioma(navegador, site, janela) {
  const onde = `idioma ${janela.largura}`;
  const erros = [];
  const pagina = await novaPagina(navegador, erros, janela);
  const pelaGaveta = janela.largura <= CELULAR;
  dizer(`\nBotão de idioma, ${janela.largura} × ${janela.altura}${pelaGaveta ? ', pelo menu' : ''}`);
  let fotos = 0;
  const clicar = async () => {
    if (pelaGaveta) {
      await pagina.click('.cabecalho__abrir');
      await esperar(1200); // o painel entra, e o primeiro meio segundo dele não aceita toque
      // O menu aberto, para olhar: uma foto em cada idioma
      const sigla = (await ondeEstou(pagina)).lang === 'en' ? 'en' : 'pt';
      if (!SEM_FOTOS && fotos++ < 2) await foto(pagina, `menu-${sigla}-${janela.largura}.png`).catch((e) => nota('não deu para fotografar o menu aberto', e.message));
      await trocarIdioma(pagina, '.gaveta__idioma');
    } else {
      await trocarIdioma(pagina, '.cabecalho__idioma');
    }
  };
  // De onde a rodada parte: do português, a não ser que só o inglês tenha sido pedido
  const partida = IDIOMAS[0];
  const outro = partida.sigla === 'pt' ? { caminho: '/en/index.html', lang: 'en' } : { caminho: '/index.html', lang: 'pt-BR' };
  const daqui = partida.sigla === 'pt' ? { caminho: '/index.html', lang: 'pt-BR' } : { caminho: '/en/index.html', lang: 'en' };
  try {
    await abrirPagina(pagina, site.url + partida.arquivo);
    await clicar();
    let e = await ondeEstou(pagina);
    conferir(e.caminho === outro.caminho && e.lang === outro.lang, onde, `clicar leva a ${outro.caminho}, com lang="${outro.lang}"`, e);
    await clicar();
    e = await ondeEstou(pagina);
    conferir(e.caminho === daqui.caminho && e.lang === daqui.lang, onde, `clicar de novo volta a ${daqui.caminho}, com lang="${daqui.lang}"`, e);
    conferir(erros.length === 0, onde, 'nenhum erro na ida nem na volta', erros);
  } catch (e) {
    conferir(false, onde, 'a ida e a volta chegaram ao fim', e.message);
    if (erros.length) nota('erros vistos até ali', erros);
  } finally {
    await pagina.close().catch(() => {});
  }
}

/* ── As fotos, tela por tela, com tudo parado ────────────────────── */

async function fotografar(navegador, site, idioma, janela) {
  const onde = `fotos ${idioma.sigla} ${janela.largura}`;
  const erros = [];
  const pagina = await novaPagina(navegador, erros, janela);
  try {
    await abrirPagina(pagina, site.url + idioma.arquivo);
    const medida = await pagina.evaluate(() => ({ altura: document.documentElement.scrollHeight, reduzir: matchMedia('(prefers-reduced-motion: reduce)').matches, largura: document.documentElement.clientWidth, rolavel: document.documentElement.scrollWidth }));
    // Cada foto repete o fim da anterior: o que a barra do topo, que acompanha a
    // rolagem, cobre numa foto aparece descoberto na outra
    let n = 0;
    for (let y = 0; y < medida.altura - SOBRA; y += janela.altura - SOBRA) {
      await pagina.evaluate((topo) => window.scrollTo({ top: topo, behavior: 'instant' }), y);
      await esperar(450);
      n++;
      await foto(pagina, `${idioma.sigla}-${janela.largura}-${String(n).padStart(2, '0')}.png`);
    }
    // A conta em repouso (diária de R$ 1.000), de perto e no dobro do tamanho: o
    // controle deslizante e os riscos da régua das barras
    try {
      await pagina.setViewport({ width: janela.largura, height: janela.altura, deviceScaleFactor: 2 });
      const conta = await pagina.$('.conta');
      await conta.scrollIntoView();
      await esperar(600);
      await foto(conta, `conta-parada-${idioma.sigla}-${janela.largura}.png`);
    } catch (e) {
      nota('não deu para fotografar a conta em repouso', e.message);
    }
    dizer(`  ${idioma.sigla}-${janela.largura}-01.png a ${idioma.sigla}-${janela.largura}-${String(n).padStart(2, '0')}.png: página de ${medida.altura} px de altura, reduzir movimento ${medida.reduzir ? 'ligado' : 'DESLIGADO (a preferência não pegou)'}`);
    conferir(medida.rolavel <= medida.largura, onde, 'com reduzir movimento, a página não passa da largura da janela', `página ${medida.rolavel} px, janela ${medida.largura} px`);
    conferir(erros.length === 0, onde, 'com reduzir movimento, nenhum erro de JavaScript e nenhum arquivo que não carregou', erros);
  } catch (e) {
    conferir(false, onde, 'as fotos chegaram ao fim', e.message);
  } finally {
    await pagina.close().catch(() => {});
  }
}

/* ── Medida avulsa: uma conta feita dentro da página, no Firefox ──── */

// O par do scripts/sonda/medir.cjs, que mede no Chrome: a mesma conta nos dois
// mostra onde o layout de um difere do do outro. Não grava nada, só imprime
async function medidaAvulsa(conta) {
  const corpo = /\breturn\b/.test(conta) ? conta : `return (${conta.trim().replace(/;$/, '')});`;
  const site = await servir();
  try {
    for (const janela of JANELAS) {
      const navegador = await abrirFirefox(janela);
      try {
        const pagina = await novaPagina(navegador, [], janela);
        for (const idioma of IDIOMAS) {
          await abrirPagina(pagina, site.url + idioma.arquivo);
          const visto = await pagina.evaluate(`(async () => { ${corpo} })()`);
          console.log(`--- ${idioma.arquivo}, ${janela.largura} × ${janela.altura}`);
          console.log(typeof visto === 'string' ? visto : JSON.stringify(visto, null, 2));
        }
      } finally {
        await navegador.close();
      }
    }
  } finally {
    await site.fechar();
  }
}

/* ── A rodada ────────────────────────────────────────────────────── */

(async () => {
  const pedida = args.indexOf('--medir');
  if (pedida > -1) {
    if (!args[pedida + 1]) { console.log('Uso: node scripts/firefox/firefox.cjs --medir "conta feita dentro da página" [--ingles ou --portugues]'); process.exit(1); }
    await medidaAvulsa(args[pedida + 1]);
    return;
  }
  fs.mkdirSync(SAIDA, { recursive: true });
  const site = await servir();
  const comeco = Date.now();
  let versao = '';
  try {
    for (const janela of JANELAS) {
      const navegador = await abrirFirefox(janela);
      try {
        if (!versao) {
          versao = await navegador.version();
          dizer(`Homio Stay no Firefox: ${versao}, sem janela, comandado pelo puppeteer-core ${require(path.join(__dirname, '..', 'sonda', 'node_modules', 'puppeteer-core', 'package.json')).version} (WebDriver BiDi)`);
          dizer(`Programa: ${FIREFOX}`);
          dizer(`Página: ${RAIZ}`);
        }
        // A régua: quantos quadros este Firefox desenha em 1 s numa página em branco.
        // Se aqui dá 60 e na página dá bem menos, o peso é da página (ou da máquina
        // ocupada: sem janela, o Firefox desenha pelo processador, sem a placa de vídeo)
        const branca = await navegador.newPage();
        await branca.setViewport({ width: janela.largura, height: janela.altura });
        const regua = await branca.evaluate(() => new Promise((ok) => {
          let n = 0;
          const fim = performance.now() + 1000;
          const contar = () => { n++; if (performance.now() < fim) requestAnimationFrame(contar); else ok(n); };
          requestAnimationFrame(contar);
        }));
        await branca.close();
        dizer(`\nJanela de ${janela.largura} × ${janela.altura}: numa página em branco, ${regua} quadros desenhados em 1 s`);
        for (const idioma of IDIOMAS) await medirPagina(navegador, site, idioma, janela);
        await medirIdioma(navegador, site, janela);
      } finally {
        await navegador.close();
      }
    }
    if (!SEM_FOTOS) {
      dizer('\nFotos tela por tela, com "reduzir movimento" ligado');
      for (const janela of JANELAS) {
        const navegador = await abrirFirefox({ ...janela, reduzir: true });
        try {
          for (const idioma of IDIOMAS) await fotografar(navegador, site, idioma, janela);
        } finally {
          await navegador.close();
        }
      }
    }
  } finally {
    await site.fechar();
  }

  dizer('');
  if (achados.length) {
    dizer(`${achados.length} de ${feitos} falharam:`);
    achados.forEach((a) => dizer(`  - ${a}`));
  } else {
    dizer(`${feitos} de ${feitos} ok.`);
  }
  dizer(`Levou ${Math.round((Date.now() - comeco) / 1000)} s. Fotos e relatório em ${SAIDA}`);
  dizer('Não conferido aqui: a aparência (olhar as fotos), o Firefox do Android e o Safari.');
  await gravar(path.join(SAIDA, 'relatorio.txt'), linhas.join('\n') + '\n');
  process.exit(achados.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
