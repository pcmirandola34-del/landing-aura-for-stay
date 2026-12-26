// Prova a landing DENTRO do site da Homio, no navegador, com o build de verdade.
//
// Precisa do Chrome (scripts/chrome.cjs diz onde ele está), de `npm install` em
// scripts/sonda/ (puppeteer-core) e de uma CÓPIA do site com a landing instalada
// (site-novo/instalar.cjs) e `npm run build` feito nela.
//
// Uso: node scripts/site-novo/provar.cjs <pasta do site> [caso,caso...]
//   igual    cada elemento da landing tem, no site, a mesma medida, a mesma letra e
//            as mesmas cores da nossa página, em cinco larguras
//   carga    chegando direto: nada pisca, o React aceita o HTML pronto, as seções
//            entram ao rolar, nada nosso fica preso embaixo do menu, o brilho não
//            passa do rodapé
//   interna  chegando de outra página do site, voltando, e de novo: começa do topo,
//            e nada nosso fica ligado nem muda o estilo da outra página
//   menu     o menu do site fica por cima de tudo, e o botão dele leva à agenda
//   ancora   /stay#secao, certa e errada
//   idioma   troca para o inglês e volta
//   fim      o botão final leva à agenda do site sem recarregar; o WhatsApp; os
//            botões dos planos abrem o checkout em outra aba
//   outros   sem JavaScript, "reduzir movimento" e um erro de propósito
// Cada linha diz "ok" ou "REVER"; sai com 1 se houver REVER. Fotos em .tmp/site-novo/.
//
// Nada sai para a internet além das letras e dos logos: a medição do site e o
// resto são bloqueados aqui, para o teste não contar como visita.

const fs = require('fs');
const http = require('http');
const path = require('path');
const chrome = require('../chrome.cjs');
const TEXTOS = require('./textos.cjs');

const RAIZ = path.resolve(__dirname, '..', '..');
// Os nomes da landing no site (os mesmos de gerar.cjs e de site-novo/instalar.cjs)
const ROTA = 'stay';
const CAIXA = '.homio-stay';
const CLASSE = 'homio-stay';
const PREFIXO = 'hst-';
// As seções a que um link pode levar, e os dois botões do topo
const SECOES = ['plataforma', 'reservas', 'depoimento', 'para-quem', 'resultados', 'planos', 'duvidas', 'agendar'];
const BOTAO_DO_TOPO = '#planos';
const CHECKOUT = ['start', 'core', 'max'].map((plano) => `https://www.auraforstay.com.br/checkout?plano=${plano}`);
// Como o título começa em cada idioma: [chave, português, inglês]
const TITULO = TEXTOS.Topo.textos.find((linha) => linha[0] === 'titulo1');
// O que o inglês tem de acento de propósito: nomes de gente e de lugar
const INGLES_COM_ACENTO = Object.values(TEXTOS).flatMap((c) => c.textos.map((l) => l[2])).filter((en) => /[ãõçâêôáéíóú]/i.test(en));
const SITE = process.argv[2] && path.resolve(process.argv[2]);
const CASOS = (process.argv[3] || 'igual,carga,interna,menu,ancora,idioma,fim,outros').split(',');
const SAIDA = path.join(RAIZ, '.tmp', 'site-novo');
const DIST = SITE && path.join(SITE, 'dist');
if (!SITE || !fs.existsSync(path.join(DIST, ROTA, 'index.html'))) {
  console.error('Diga a pasta do site com a landing instalada e o build feito:\n  node scripts/site-novo/provar.cjs "C:\\caminho\\da\\copia"');
  process.exit(1);
}
fs.mkdirSync(SAIDA, { recursive: true });

// A nossa página e o site, cada um num servidor em porta livre (outras ferramentas
// rodam ao mesmo tempo). Os endereços são preenchidos ao ligar, no fim do arquivo
let DAQUI = '';
let LA = '';
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
// O dist do site, como a Vercel o serve: /stay é o dist/stay/index.html
const servirComoVercel = (pasta) => new Promise((ok) => {
  const s = http.createServer((req, res) => {
    const pedido = decodeURIComponent(req.url.split('?')[0]);
    const arquivo = path.join(pasta, path.extname(pedido) ? pedido : path.join(pedido, 'index.html'));
    if (!arquivo.startsWith(pasta) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('não achei');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(arquivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(arquivo).pipe(res);
  });
  s.listen(0, '127.0.0.1', () => ok(s));
});

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
let certos = 0;
let rever = 0;
function conferir(nome, certo, visto) {
  if (certo) certos++; else rever++;
  console.log(`  ${certo ? 'ok   ' : 'REVER'} ${nome}${visto === undefined ? '' : `  (${typeof visto === 'string' ? visto : JSON.stringify(visto)})`}`);
}
const perto = (a, b, folga = 2) => Math.abs(a - b) <= folga;

/* ── Abrir uma página ────────────────────────────────────────────── */

// Conta o que fica vivo na janela: escutas, observadores e pedidos de quadro
const VIGIA = () => {
  const escutas = new Map();
  const vale = (alvo) => alvo === window || alvo === document || alvo instanceof MediaQueryList || alvo === document.fonts;
  const chave = (tipo, op) => `${tipo}|${typeof op === 'object' && op ? !!op.capture : !!op}`;
  const por = EventTarget.prototype.addEventListener;
  const tirar = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.addEventListener = function (tipo, fn, op) {
    const alvo = this || window;
    if (fn && vale(alvo)) {
      if (!escutas.has(alvo)) escutas.set(alvo, new Map());
      const m = escutas.get(alvo);
      if (!m.has(chave(tipo, op))) m.set(chave(tipo, op), new Set());
      m.get(chave(tipo, op)).add(fn);
    }
    return por.call(alvo, tipo, fn, op);
  };
  EventTarget.prototype.removeEventListener = function (tipo, fn, op) {
    const alvo = this || window;
    const s = escutas.has(alvo) && escutas.get(alvo).get(chave(tipo, op));
    if (s) s.delete(fn);
    return tirar.call(alvo, tipo, fn, op);
  };
  const observadores = new Set();
  ['IntersectionObserver', 'ResizeObserver', 'MutationObserver'].forEach((nome) => {
    const Original = window[nome];
    window[nome] = class extends Original {
      observe(...a) { observadores.add(this); return super.observe(...a); }
      disconnect() { observadores.delete(this); return super.disconnect(); }
    };
  });
  let quadros = 0;
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (fn) => { quadros++; return raf(fn); };
  window.vigia = {
    vivos: () => ({
      escutas: [...escutas.values()].reduce((n, m) => n + [...m.values()].reduce((k, s) => k + s.size, 0), 0),
      observadores: observadores.size,
    }),
    quadros: () => quadros,
  };
};

async function abrir(browser, endereco, { largura = 1440, altura = 900, celular = false, midias = [], js = true, antes = [], espera = 2500 } = {}) {
  const page = await browser.newPage();
  page.erros = [];
  page.relatos = 0;
  page.letras = new Set();
  page.on('pageerror', (e) => page.erros.push(e.message.slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) page.erros.push(m.text().slice(0, 300)); });
  await page.setRequestInterception(true);
  page.on('request', (r) => {
    const u = r.url();
    if (u.includes('/api/erro')) page.relatos++;
    if (/gstatic.*woff2/.test(u)) page.letras.add(u.split('/').slice(-2).join('/'));
    if (/^(http:\/\/127\.0\.0\.1|data:|blob:|https:\/\/(fonts\.(googleapis|gstatic)|storage\.googleapis)\.com)/.test(u)) r.continue();
    else r.abort();
  });
  await page.setViewport({ width: largura, height: altura, isMobile: celular, hasTouch: celular });
  if (midias.length) await (await page.createCDPSession()).send('Emulation.setEmulatedMedia', { features: midias });
  if (!js) await page.setJavaScriptEnabled(false);
  await page.evaluateOnNewDocument(VIGIA);
  // Cada um é uma função, ou [função, argumento]
  for (const fn of antes) await page.evaluateOnNewDocument(...[].concat(fn));
  await page.goto(endereco, { waitUntil: 'load' });
  await dormir(espera);
  if (js) {
    await page.evaluate(() => document.fonts.ready);
    // O aviso de cookies tapa o pé da tela: responde como um visitante
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find((x) => /Recusar o que|Reject non/.test(x.textContent));
      if (b) b.click();
    });
  }
  return page;
}
const REDUZIR = [{ name: 'prefers-reduced-motion', value: 'reduce' }];
const foto = (page, nome) => page.screenshot({ path: path.join(SAIDA, `${nome}.png`) });
const rolar = async (page, y, espera = 900) => { await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y); await dormir(espera); };
const lugar = (page, seletor) => page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top, seletor);
const altura = (page) => page.evaluate(() => Math.round(window.scrollY));
async function percorrer(page, passo = 500, espera = 120) {
  const fim = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y <= fim; y += passo) await rolar(page, y, espera);
  // Aos saltos, o navegador às vezes não avisa que um bloco passou pela tela, e ele só entra
  // quando alguém chega nele. Vai até lá, como uma pessoa; se nem assim entrar, a prova acusa
  await page.evaluate(async () => {
    for (const el of document.querySelectorAll('[data-revelar]:not(.visivel)')) {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise((ok) => setTimeout(ok, 500));
    }
  });
  await rolar(page, fim, 2800); // os números levam até 2,6 s para terminar de contar
}
// Outra página do site, sem recarregar: o mesmo que um <Link> faz
const navegar = async (page, caminho, espera = 2500) => {
  await page.evaluate((c) => { history.pushState({}, '', c); dispatchEvent(new PopStateEvent('popstate', { state: {} })); }, caminho);
  await dormir(espera);
};
const semErros = (page, nome) => conferir(`${nome}: nenhum erro no console`, !page.erros.length, page.erros.length ? page.erros : undefined);

/* ── igual ───────────────────────────────────────────────────────── */

// Tudo o que o navegador calculou para cada elemento da landing
const COLHER = (animado, prefixo) => {
  const main = document.querySelector('main');
  const y0 = main.getBoundingClientRect().top;
  // Nomes lógicos repetem os físicos; o resto não aparece ou vem do <html>
  const FORA = /^(inline-size|block-size|(min|max)-(inline|block)-size|(border|margin|padding|inset|scroll-margin|scroll-padding|overflow|overscroll-behavior|contain-intrinsic)-(inline|block|start|end)|border-(start|end)-|tab-size|-webkit-tap-highlight-color|text-size-adjust|-webkit-locale|-webkit-text-size-adjust)/;
  const ANDANDO = /^(transform|translate|scale|rotate|opacity|filter|clip-path|stroke-dashoffset|visibility|perspective-origin)$|^(animation|transition)/;
  const POSE = /^(transform|opacity)$/;
  const ler = (el, pseudo) => {
    const c = getComputedStyle(el, pseudo);
    const o = {};
    // Um <svg> dentro de outro não tem display que valha; e o botão de voltar ao
    // topo e as setas do carrossel não têm texto, então a letra deles não aparece
    const noDesenho = !!el.ownerSVGElement;
    const semTexto = !!el.closest('button.topo, button.seta');
    // O controle da diária também não tem texto. O site manda todo campo herdar a
    // letra da página (o preflight do Tailwind); avulso, o navegador lhe dá a letra
    // de formulário. Nada se desenha com ela: a medida e o resto são comparados
    const semLetra = el.matches('input[type="range"]');
    // Com "reduzir movimento", a animação acaba assim que começa. Fora da tela ela
    // fica em pausa (interface/descanso.js), no primeiro quadro ou já terminada,
    // conforme a hora em que a pausa chegou. Na tela, as duas páginas ficam iguais
    const emPausa = c.animationName !== 'none' && c.animationPlayState.includes('paused');
    // Com movimento, o rodízio do calendário do topo está num canal numa página e em
    // outro na outra: as cores dele só se comparam nas rodadas paradas
    const noRodizio = animado && !!el.closest('.mapa');
    for (const p of c) {
      // A medida de uma variável sai em rem aqui e em px no site; o que ela muda é comparado
      if (p.startsWith('--') || (noRodizio && /color|shadow|^background/.test(p))) continue;
      if (FORA.test(p) || (animado && ANDANDO.test(p)) || (emPausa && POSE.test(p))) continue;
      if (noDesenho && /^(display|vertical-align)$/.test(p)) continue;
      if (semTexto && /^(font-|line-height$|appearance$|top$|right$|bottom$|left$)/.test(p)) continue;
      if (semLetra && /^(font-|line-height$)/.test(p)) continue;
      o[p] = c.getPropertyValue(p).replace(/url\((["'])[^"']*\/([^"'/]+)\1\)/g, 'url($2)').replace(new RegExp(`\\b${prefixo}`, 'g'), '');
      // Margem automática: o navegador ora devolve a medida, ora zero
      if (!pseudo && /^margin-/.test(p) && String(el.computedStyleMap().get(p)) === 'auto') o[p] = 'auto';
    }
    return o;
  };
  const nome = (el) => el.tagName.toLowerCase() + [...el.classList].filter((c) => !['visivel', 'vista', 'em-descanso', 'mostrar'].includes(c) && !/^mapa--(vez|marca)/.test(c)).map((c) => '.' + c).join('');
  const lista = [];
  for (const raiz of [main, document.querySelector('button.topo')]) {
    for (const el of [raiz, ...raiz.querySelectorAll('*')]) {
      const r = el.getBoundingClientRect();
      const fixo = raiz !== main;
      const movel = animado && (el.closest('.fichas, .mapa, .conta, .topo, .cena') || el.getAnimations().length);
      lista.push({
        nome: nome(el),
        texto: el.children.length ? '' : el.textContent.replace(/\s+/g, ' ').trim(),
        // O que fica preso na tela mede da borda direita e do pé dela
        caixa: movel ? null : fixo ? [innerWidth - r.right, innerHeight - r.bottom, r.width, r.height] : [r.left, r.top - y0, r.width, r.height],
        estilo: ler(el),
        antes: getComputedStyle(el, '::before').content !== 'none' ? ler(el, '::before') : null,
        depois: getComputedStyle(el, '::after').content !== 'none' ? ler(el, '::after') : null,
      });
    }
  }
  return lista;
};

// "312.4px 0px" e "312.39px 0px" são a mesma coisa; cor e opacidade, só iguais
function mesmoValor(a, b) {
  if (a === b) return true;
  const px = /-?\d*\.?\d+(e-?\d+)?px/g;
  if (a.replace(px, '#') !== b.replace(px, '#')) return false;
  const na = a.match(px) || [];
  const nb = b.match(px) || [];
  return na.every((v, i) => Math.abs(parseFloat(v) - parseFloat(nb[i])) <= 0.6);
}
function naoConta(p, a, b) {
  const lado = p.match(/^border-(top|right|bottom|left)-(color|style)$/);
  if (lado) return a[`border-${lado[1]}-width`] === '0px' && b[`border-${lado[1]}-width`] === '0px';
  if (/^outline-(color|width|offset)$/.test(p)) return a['outline-style'] === 'none' && b['outline-style'] === 'none';
  if (p === 'vertical-align') return !/^(inline|table-cell)/.test(a.display) && !/^(inline|table-cell)/.test(b.display);
  return false;
}

async function igual(browser) {
  const larguras = [[1440, 900], [1024, 768], [768, 1024], [390, 844], [320, 640]];
  const rodadas = [...larguras.map((l) => [...l, false]), [1440, 900, true], [390, 844, true]];
  for (const [largura, alturaTela, animado] of rodadas) {
    const nome = `${largura} px${animado ? ', com movimento' : ', parada'}`;
    const opcoes = { largura, altura: alturaTela, celular: largura < 800, midias: animado ? [] : REDUZIR };
    const colhidas = [];
    const letras = [];
    for (const endereco of [`${DAQUI}/index.html`, `${LA}/${ROTA}`]) {
      const page = await abrir(browser, endereco, opcoes);
      if (animado) { await percorrer(page); await rolar(page, 0, 1500); }
      colhidas.push(await page.evaluate(COLHER, animado, PREFIXO));
      letras.push([...page.letras].sort().join(' '));
      if (endereco.startsWith(LA)) {
        semErros(page, nome);
        conferir(`${nome}: a landing não passa da largura da tela`, await page.evaluate((l, seletor) => {
          const caixa = document.querySelector(seletor);
          return caixa.scrollWidth <= caixa.clientWidth && document.querySelector('main').getBoundingClientRect().width <= l;
        }, largura, CAIXA));
      }
      await page.close();
    }
    const [a, b] = colhidas;
    // O Google às vezes entrega versões diferentes da letra: muda a largura do
    // texto em centésimos de pixel, e uma linha justa quebra em outro lugar
    conferir(`${nome}: as duas páginas receberam a mesma letra`, letras[0] === letras[1], letras[0] === letras[1] ? undefined : letras);
    conferir(`${nome}: os mesmos elementos, na mesma ordem`, a.length === b.length && a.every((x, i) => x.nome === b[i].nome), `${a.length} aqui, ${b.length} lá`);
    const textos = a.filter((x, i) => b[i] && x.texto !== b[i].texto).map((x) => x.texto);
    conferir(`${nome}: os mesmos textos`, !textos.length, textos.length ? textos.slice(0, 5) : undefined);

    const difs = new Map();
    const anotar = (onde, p, va, vb) => {
      const k = `${onde}  ${p}: ${va} → ${vb}`;
      difs.set(k, (difs.get(k) || 0) + 1);
    };
    let caixas = 0;
    a.forEach((x, i) => {
      const y = b[i];
      if (!y) return;
      if (x.caixa && y.caixa && x.caixa.some((v, k) => Math.abs(v - y.caixa[k]) > 0.75)) {
        caixas++;
        if (caixas <= 12) anotar(x.nome, 'caixa', x.caixa.map((v) => v.toFixed(1)).join(' '), y.caixa.map((v) => v.toFixed(1)).join(' '));
      }
      for (const parte of ['estilo', 'antes', 'depois']) {
        if (!x[parte] !== !y[parte]) { anotar(x.nome, parte, !!x[parte], !!y[parte]); continue; }
        if (!x[parte]) continue;
        for (const p of Object.keys(x[parte])) {
          const va = x[parte][p];
          const vb = y[parte][p];
          if (vb === undefined || mesmoValor(va, vb) || naoConta(p, x[parte], y[parte])) continue;
          anotar(x.nome + (parte === 'estilo' ? '' : parte === 'antes' ? '::before' : '::after'), p, va.slice(0, 90), vb.slice(0, 90));
        }
      }
    });
    conferir(`${nome}: a mesma medida e o mesmo lugar em todos`, !caixas, caixas ? `${caixas} fora do lugar` : undefined);
    conferir(`${nome}: o mesmo estilo em todos`, !difs.size, difs.size ? `${difs.size} diferenças` : undefined);
    [...difs].sort((m, n) => n[1] - m[1]).slice(0, 40).forEach(([k, n]) => console.log(`        ${n}× ${k}`));
  }
}

/* ── carga ───────────────────────────────────────────────────────── */

async function carga(browser) {
  for (const [largura, alturaTela, celular] of [[1440, 900, false], [390, 844, true]]) {
    const nome = `${largura} px`;
    // A cada quadro, desde o primeiro: o que já estava inteiro não pode apagar
    const olhar = (seletor) => {
      const auge = new Map();
      window.piscou = [];
      window.ligou = 0;
      const ver = () => {
        const caixa = document.querySelector(seletor);
        if (caixa) {
          if (!window.ligou && caixa.classList.contains('js')) window.ligou = performance.now();
          caixa.querySelectorAll('.titulo__linha, .hero__sub, .hero__acoes, [data-revelar]').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > innerHeight) return;
            const o = +getComputedStyle(el).opacity;
            const antes = auge.get(el) || 0;
            if (antes > 0.9 && o < antes - 0.05) window.piscou.push(`${el.className || el.tagName} ${antes.toFixed(2)}→${o.toFixed(2)}`);
            auge.set(el, Math.max(antes, o));
          });
        }
        requestAnimationFrame(ver);
      };
      requestAnimationFrame(ver);
    };
    const page = await abrir(browser, `${LA}/${ROTA}`, { largura, altura: alturaTela, celular, antes: [[olhar, CAIXA]] });
    semErros(page, nome);
    const piscou = await page.evaluate(() => window.piscou);
    conferir(`${nome}: nada que já estava inteiro some e volta`, !piscou.length, piscou.length ? piscou.slice(0, 5) : undefined);
    conferir(`${nome}: as animações ligaram`, await page.evaluate((s, c) => window.ligou > 0 && document.querySelector(s).className === `${c} js`, CAIXA, CLASSE),
      await page.evaluate((s) => `${Math.round(window.ligou)} ms, "${document.querySelector(s).className}"`, CAIXA));
    conferir(`${nome}: começa no alto`, (await altura(page)) === 0);
    await foto(page, `carga-${largura}-topo`);

    const porVir = await page.evaluate(() => document.querySelectorAll('[data-revelar]:not(.visivel)').length);
    conferir(`${nome}: o que está mais abaixo espera a vez`, porVir > 30, `${porVir} por entrar`);

    if (!celular) {
      await rolar(page, 1800, 1200);
      const i = await page.evaluate((seletor) => {
        const h = document.querySelector('header');
        const b = h.getBoundingClientRect();
        const naBarra = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        const f = document.querySelector('.fundo-brilho').getBoundingClientRect();
        // O menu do site é o único: nada da landing fica preso no alto da tela
        const presos = [...document.querySelectorAll(`${seletor} *`)].filter((el) => {
          const c = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return /fixed|sticky/.test(c.position) && c.visibility !== 'hidden' && r.height && r.height < 140 && r.width > innerWidth * 0.4 && r.top >= 0 && r.top < 160;
        }).map((el) => el.className);
        return { presos, navs: document.querySelectorAll(`${seletor} nav`).length, barra: [b.top, b.bottom], porCima: h.contains(naBarra), fundo: [f.top, f.height], tela: innerHeight };
      }, CAIXA);
      conferir('o menu do site é o único da página', !i.presos.length && !i.navs, { presos: i.presos, navs: i.navs });
      conferir('o menu do site está por cima', i.porCima, i.barra);
      conferir('o brilho do fundo acompanha a tela', perto(i.fundo[0], 0) && perto(i.fundo[1], i.tela), i.fundo);
      await foto(page, 'carga-1440-meio');
    }

    await percorrer(page);
    const fim = await page.evaluate(() => {
      const rodape = document.querySelector('footer').getBoundingClientRect();
      const brilho = document.querySelector('.fundo-brilho').getBoundingClientRect();
      const topo = document.querySelector('.topo');
      const t = topo.getBoundingClientRect();
      const tocado = document.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
      return {
        faltam: [...document.querySelectorAll('[data-revelar]:not(.visivel)')].length,
        brilhoPassa: Math.round(brilho.bottom - rodape.top),
        topoAVista: getComputedStyle(topo).visibility === 'visible' && topo.contains(tocado),
      };
    });
    conferir(`${nome}: tudo entrou`, fim.faltam === 0, fim.faltam);
    conferir(`${nome}: o brilho do fundo não passa para o rodapé`, fim.brilhoPassa <= 1, fim.brilhoPassa);
    conferir(`${nome}: o voltar ao topo aparece e recebe o clique, mesmo sobre o rodapé`, fim.topoAVista);
    await foto(page, `carga-${largura}-fim`);
    await page.evaluate(() => document.querySelector('.topo').click());
    await dormir(2200);
    conferir(`${nome}: voltar ao topo volta`, (await altura(page)) === 0, await altura(page));
    semErros(page, `${nome}, no fim`);
    await page.close();
  }
}

/* ── interna ─────────────────────────────────────────────────────── */

async function interna(browser) {
  // Todos os estilos da outra página, para comparar antes e depois da landing
  const RETRATO = () => [...document.querySelectorAll('body, body *')].filter((el) => !el.closest('script, style')).map((el) => {
    const c = getComputedStyle(el);
    return el.tagName + '|' + [...c].filter((p) => !/^(animation|transition|opacity|transform|translate|scale|perspective-origin|transform-origin)/.test(p)).map((p) => c.getPropertyValue(p)).join(';');
  });
  const page = await abrir(browser, `${LA}/granito`);
  await rolar(page, 1500, 1500);
  await rolar(page, 0, 1500);
  const antes = await page.evaluate(RETRATO);
  const vivosAntes = await page.evaluate(() => window.vigia.vivos());
  const contar = async () => { const a = await page.evaluate(() => window.vigia.quadros()); await dormir(1000); return (await page.evaluate(() => window.vigia.quadros())) - a; };
  const quadrosAntes = await contar();

  for (const vez of [1, 2, 3]) {
    await rolar(page, 1500, 400);
    await navegar(page, `/${ROTA}`, 300);
    const chegou = await page.evaluate((s) => ({ y: Math.round(scrollY), classe: document.querySelector(s)?.className, h1: document.querySelector('h1')?.textContent.slice(0, 20) }), CAIXA);
    conferir(`ida ${vez}: abre no alto, já com as animações`, chegou.y === 0 && chegou.classe === `${CLASSE} js`, chegou);
    await dormir(1500);
    conferir(`ida ${vez}: continua no alto`, (await altura(page)) === 0, await altura(page));
    const comLanding = await page.evaluate(() => window.vigia.vivos());
    if (vez === 1) { await foto(page, 'interna-chegada'); console.log(`        vivos: ${JSON.stringify(vivosAntes)} na granito, ${JSON.stringify(comLanding)} na landing`); }
    await percorrer(page, 900, 80);
    conferir(`ida ${vez}: tudo entrou`, (await page.evaluate(() => document.querySelectorAll('[data-revelar]:not(.visivel)').length)) === 0);
    await page.evaluate(() => history.back());
    await dormir(2000);
    const v = await page.evaluate(() => window.vigia.vivos());
    conferir(`volta ${vez}: nada nosso ficou ligado`, v.escutas <= vivosAntes.escutas && v.observadores <= vivosAntes.observadores, v);
  }
  const quadros = await contar();
  conferir('de volta, a página não trabalha mais do que antes', quadros <= quadrosAntes + 2, `${quadrosAntes} → ${quadros} quadros por segundo`);
  await rolar(page, 1500, 1500);
  await rolar(page, 0, 1500);
  const depois = await page.evaluate(RETRATO);
  const mudou = antes.filter((x, i) => x !== depois[i]).length;
  conferir('a outra página ficou com o mesmo estilo de antes', antes.length === depois.length && !mudou, `${antes.length} elementos, ${mudou} mudaram`);
  conferir('nada nosso ficou no <html> nem no <body>', await page.evaluate(() => !/js|pronto|redimension|homio/.test(document.documentElement.className + document.body.className)));
  semErros(page, 'idas e voltas');
  await page.close();
}

/* ── menu ────────────────────────────────────────────────────────── */

async function menu(browser) {
  const page = await abrir(browser, `${LA}/${ROTA}`);
  await rolar(page, 1800, 900);
  const produto = await page.evaluate(() => {
    const a = [...document.querySelectorAll('header nav a')].find((x) => x.textContent.trim() === 'Produto');
    const r = a.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  });
  await page.mouse.move(produto[0], produto[1] - 2);
  await page.mouse.move(...produto);
  await dormir(900);
  const painel = await page.evaluate(() => {
    const item = [...document.querySelectorAll('header a')].find((x) => x.textContent.trim() === 'Gestão de Vendas');
    if (!item) return null;
    const pontos = [...item.parentElement.children].map((l) => { const r = l.getBoundingClientRect(); return item.parentElement.contains(document.elementFromPoint(r.left + 30, r.top + r.height / 2)); });
    return { livres: pontos, painel: item.parentElement.getBoundingClientRect().bottom };
  });
  conferir('o painel "Produto" abre por cima da landing', !!painel && painel.livres.length > 2 && painel.livres.every(Boolean), painel);
  await foto(page, 'menu-produto');
  await page.mouse.move(20, 500);
  await dormir(500);

  await page.evaluate(() => [...document.querySelectorAll('header button')].find((b) => b.textContent.trim() === 'Agendar demonstração').click());
  await dormir(2400);
  conferir('"Agendar demonstração" do menu leva ao cartão final', perto(await lugar(page, '#agendar'), 84, 3) && new URL(page.url()).pathname === `/${ROTA}`, Math.round(await lugar(page, '#agendar')));
  await foto(page, 'menu-agendar');

  // Teclado: pular para o conteúdo, e o primeiro botão depois
  await rolar(page, 0, 500);
  await page.evaluate(() => { document.activeElement.blur(); window.getSelection().removeAllRanges(); });
  await page.focus('.pular-para-conteudo');
  await page.keyboard.press('Enter');
  await dormir(600);
  conferir('"Pular para o conteúdo" leva à landing, sem contorno em volta de tudo', await page.evaluate(() => document.activeElement.id === 'conteudo' && getComputedStyle(document.activeElement).outlineStyle === 'none'));
  await page.keyboard.press('Tab');
  conferir('o Tab seguinte é o primeiro botão da landing', await page.evaluate(() => document.activeElement.matches('.hero__acoes a')), await page.evaluate(() => document.activeElement.textContent.trim()));
  // O controle da diária desenha o foco no botão dele. A regra de foco do site
  // (um contorno em todo :focus-visible, com !important) poria outro em volta
  await page.evaluate(() => {
    const alvo = document.querySelector('.conta__faixa');
    alvo.scrollIntoView({ block: 'center', behavior: 'instant' });
    const todos = [...document.querySelectorAll('a[href], button, input, summary, [tabindex="0"]')].filter((e) => e.getClientRects().length);
    todos[todos.indexOf(alvo) - 1].focus({ preventScroll: true });
  });
  await page.keyboard.press('Tab');
  await dormir(400);
  const faixa = await page.evaluate(() => { const a = document.activeElement; return { nela: a.matches('.conta__faixa:focus-visible'), contorno: getComputedStyle(a).outlineStyle }; });
  conferir('no controle da diária, o foco do teclado fica só no botão dele', faixa.nela && faixa.contorno === 'none', faixa);
  await foto(page, 'menu-foco-na-diaria');
  semErros(page, 'menu');
  await page.close();

  const cel = await abrir(browser, `${LA}/${ROTA}`, { largura: 390, altura: 844, celular: true });
  await cel.evaluate(() => document.querySelector('header button[aria-expanded]').click());
  await dormir(900);
  const coberto = await cel.evaluate(() => {
    const h = document.querySelector('header');
    return [[195, 200], [195, 420], [195, 700], [360, 800]].map(([x, y]) => h.contains(document.elementFromPoint(x, y)));
  });
  conferir('no celular, o menu aberto cobre a landing inteira', coberto.every(Boolean), coberto);
  await foto(cel, 'menu-celular');
  await cel.close();
}

/* ── ancora ──────────────────────────────────────────────────────── */

async function ancora(browser) {
  for (const id of SECOES) {
    const page = await abrir(browser, `${LA}/${ROTA}#${id}`, { espera: 4500 });
    conferir(`/${ROTA}#${id} para na seção`, perto(await lugar(page, '#' + id), 84, 3), Math.round(await lugar(page, '#' + id)));
    semErros(page, `#${id}`);
    await page.close();
  }
  for (const id of ['nao-existe', '%E0%A4%A']) {
    const page = await abrir(browser, `${LA}/${ROTA}#${id}`, { espera: 3000 });
    conferir(`/${ROTA}#${id} fica no alto`, (await altura(page)) === 0);
    semErros(page, `#${id}`);
    await page.close();
  }
  const page = await abrir(browser, `${LA}/${ROTA}`);
  await page.evaluate((alvo) => document.querySelector(`.hero__acoes a[href="${alvo}"]`).click(), BOTAO_DO_TOPO);
  await dormir(2300);
  conferir('o botão do topo leva à seção, logo abaixo do menu do site', perto(await lugar(page, BOTAO_DO_TOPO), 84, 3), Math.round(await lugar(page, BOTAO_DO_TOPO)));
  await page.close();
}

/* ── idioma ──────────────────────────────────────────────────────── */

async function idioma(browser) {
  const page = await abrir(browser, `${LA}/${ROTA}`);
  const estado = () => page.evaluate((s) => ({
    caminho: location.pathname, lang: document.documentElement.lang, h1: document.querySelector('h1').textContent.trim(),
    classe: document.querySelector(s).className, titulo: document.title, caixas: document.querySelectorAll(s).length,
  }), CAIXA);
  const trocar = async () => {
    await page.evaluate(() => [...document.querySelectorAll('header [aria-label]')].find((x) => /Trocar idioma|language/i.test(x.getAttribute('aria-label'))).click());
    await dormir(2600);
  };
  await trocar();
  const en = await estado();
  conferir('o seletor do site passa a landing para o inglês', en.caminho === `/en/${ROTA}` && en.h1.startsWith(TITULO[2]) && en.lang === 'en-US' && en.classe === `${CLASSE} js` && en.caixas === 1, en);
  await percorrer(page, 700, 100);
  const sobras = await page.evaluate((s) => [...document.querySelectorAll(`${s} main *, ${s} .topo`)].filter((e) => !e.children.length && /[ãõçâêôáéíóú]/i.test(e.textContent)).map((e) => e.textContent.trim()), CAIXA);
  const esperadas = sobras.filter((texto) => INGLES_COM_ACENTO.includes(texto));
  conferir('nada ficou em português (fora os nomes de gente e de lugar)', sobras.length === esperadas.length, sobras.filter((texto) => !esperadas.includes(texto)));
  await foto(page, 'idioma-en');
  await rolar(page, 0, 300);
  await trocar();
  const pt = await estado();
  conferir('e volta para o português', pt.caminho === `/${ROTA}` && pt.h1.startsWith(TITULO[1]) && pt.lang === 'pt-BR' && pt.caixas === 1, pt);
  semErros(page, 'idioma');
  await page.close();

  for (const largura of [1440, 390]) {
    const p = await abrir(browser, `${LA}/en/${ROTA}`, { largura, altura: 900, celular: largura < 800, midias: REDUZIR });
    const cortes = await p.evaluate((s) => [...document.querySelectorAll(`${s} main :is(h1,h2,h3,h4,p,a,span,b,i,em,strong,small,dt,dd,summary,label,output)`)].filter((e) => {
      // Os desenhos de enfeite cortam de propósito: no mapa do topo, a reserva que
      // passa do último dia some na borda do calendário, como no sistema
      if (e.closest('.fichas-janela, [aria-hidden="true"]') || !e.getClientRects().length || e.classList.contains('visualmente-oculto')) return false;
      // Nas fileiras do celular (as listas que deslizam de lado: frentes, situações do
      // problema, depoimentos e planos), o cartão que está para fora da tela espera o
      // gesto, e o texto dele não foi cortado. Só conta o texto que sai do próprio
      // cartão. A mesma regra está na sonda das larguras (scripts/sonda/sonda3.cjs)
      const naFileira = () => {
        for (let cartao = e, lista = e.parentElement; lista && lista !== document.body; cartao = lista, lista = lista.parentElement) {
          if (!/auto|scroll/.test(getComputedStyle(lista).overflowX)) continue;
          const q = lista.getBoundingClientRect();
          if (q.left < -1 || q.right > innerWidth + 1) return false;
          const k = cartao.getBoundingClientRect();
          const r = e.getBoundingClientRect();
          return r.left >= k.left - 1 && r.right <= k.right + 1;
        }
        return false;
      };
      const c = getComputedStyle(e);
      return (c.overflowX !== 'visible' && e.scrollWidth > e.clientWidth + 1) || (e.getBoundingClientRect().right > innerWidth + 1 && !naFileira());
    }).map((e) => `${e.className || e.tagName}: ${e.textContent.slice(0, 40)}`), CAIXA);
    conferir(`inglês em ${largura} px: nenhum texto cortado nem para fora da tela`, !cortes.length && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), cortes.length ? cortes.slice(0, 6) : undefined);
    await p.screenshot({ path: path.join(SAIDA, `en-${largura}-inteira.png`), fullPage: true });
    await p.close();
  }
}

/* ── fim ─────────────────────────────────────────────────────────── */

async function fim(browser) {
  for (const [caminho, destino] of [[`/${ROTA}`, '/agendar-demo'], [`/en/${ROTA}`, '/en/agendar-demo']]) {
    const page = await abrir(browser, LA + caminho);
    await percorrer(page, 900, 80);
    await page.evaluate(() => { window.mesmaVisita = true; });
    // A dúvida fica no canto de baixo do cartão, fora do bloco do botão (desde 18/12/2026)
    const whats = await page.evaluate(() => { const a = document.querySelector('.agende__duvida a'); return a ? [a.getAttribute('href').slice(0, 44), a.target, a.rel] : null; });
    conferir(`${caminho}: o WhatsApp da Homio abre em outra aba`, !!whats && /^https:\/\/wa\.me\/55\d{10,11}\?text=/.test(whats[0]) && whats[1] === '_blank' && /noopener/.test(whats[2]), whats);
    // A contratação é no checkout do Aura for Stay: os três botões abrem lá, em outra aba
    const planos = await page.evaluate(() => [...document.querySelectorAll('.plano__botao')].map((a) => [a.getAttribute('href'), a.target, a.rel]));
    conferir(`${caminho}: os botões dos planos abrem o checkout em outra aba`, planos.length === CHECKOUT.length && planos.every((b, i) => b[0] === CHECKOUT[i] && b[1] === '_blank' && /noopener/.test(b[2])), planos);
    await page.evaluate(() => document.querySelector('.agende__acao .btn--primary').click());
    await dormir(2500);
    conferir(`${caminho}: o botão final abre a agenda do site, sem recarregar`, await page.evaluate((d, s) => location.pathname === d && window.mesmaVisita === true && !document.querySelector(s), destino, CAIXA), new URL(page.url()).pathname);
    semErros(page, caminho);
    await page.close();
  }
}

/* ── outros ──────────────────────────────────────────────────────── */

async function outros(browser) {
  const inteira = (seletor) => {
    const apagados = [...document.querySelectorAll(`${seletor} main :is(h1,h2,h3,h4,p,a,li,summary,dt,dd,label,output)`)].filter((e) => e.getClientRects().length && !e.closest('.desenho, [aria-hidden]')).filter((e) => {
      for (let n = e; n && !n.matches(seletor); n = n.parentElement) if (+getComputedStyle(n).opacity < 0.95 || getComputedStyle(n).visibility === 'hidden') return true;
      return false;
    });
    return { apagados: apagados.slice(0, 5).map((e) => `${e.tagName}.${e.className}: ${e.textContent.slice(0, 30)}`), total: apagados.length, classe: document.querySelector(seletor)?.className };
  };

  for (const largura of [1440, 390]) {
    const page = await abrir(browser, `${LA}/${ROTA}`, { js: false, largura, altura: 900, celular: largura < 800, espera: 3500 });
    // Com o JavaScript desligado na página, a medida vem de fora (CDP)
    const cdp = await page.createCDPSession();
    const { result } = await cdp.send('Runtime.evaluate', { expression: `(${inteira})(${JSON.stringify(CAIXA)})`, returnByValue: true });
    conferir(`sem JavaScript, ${largura} px: tudo visível e parado`, result.value && result.value.total === 0 && result.value.classe === CLASSE, result.value);
    await page.screenshot({ path: path.join(SAIDA, `sem-js-${largura}.png`), fullPage: true });
    await page.close();
  }

  const calma = await abrir(browser, `${LA}/${ROTA}`, { midias: REDUZIR });
  const c = await calma.evaluate(inteira, CAIXA);
  conferir('"reduzir movimento": tudo visível', c.total === 0, c);
  conferir('"reduzir movimento": o carrossel não anda', await calma.evaluate(() => !document.querySelector('.vitrine').classList.contains('passa')));
  await calma.evaluate((alvo) => document.querySelector(`.hero__acoes a[href="${alvo}"]`).click(), BOTAO_DO_TOPO);
  await dormir(250);
  conferir('"reduzir movimento": o botão leva direto, sem rolagem animada', perto(await lugar(calma, BOTAO_DO_TOPO), 84, 3), Math.round(await lugar(calma, BOTAO_DO_TOPO)));
  semErros(calma, 'reduzir movimento');
  await calma.close();

  // Quebra uma consulta que só o nosso núcleo faz (interface/nucleo.js: "comMouse")
  const quebrada = await abrir(browser, `${LA}/${ROTA}`, { antes: [() => {
    const deVerdade = window.matchMedia.bind(window);
    window.matchMedia = (q) => { if (q === '(hover: hover) and (pointer: fine)') throw new Error('erro de propósito'); return deVerdade(q); };
  }] });
  const q = await quebrada.evaluate(inteira, CAIXA);
  conferir('com um erro nosso, a página continua inteira, sem animação', q.total === 0 && q.classe === CLASSE, q);
  conferir('e o site não troca a landing pela tela de erro', await quebrada.evaluate(() => !/Alguma coisa quebrou/.test(document.body.textContent)));
  conferir('e o erro é relatado pelo site', quebrada.relatos > 0, `${quebrada.relatos} aviso(s)`);
  await quebrada.evaluate(() => [...document.querySelectorAll('header button')].find((b) => b.textContent.trim() === 'Agendar demonstração').click());
  await dormir(1800);
  conferir('e o botão do menu ainda leva à agenda', Math.abs(await lugar(quebrada, '#agendar')) < 120, Math.round(await lugar(quebrada, '#agendar')));
  await quebrada.close();
}

/* ── Rodar ───────────────────────────────────────────────────────── */

(async () => {
  const daqui = await chrome.servir(RAIZ);
  const la = await servirComoVercel(DIST);
  DAQUI = daqui.url.replace(/\/$/, '');
  LA = `http://127.0.0.1:${la.address().port}`;
  const browser = await chrome.abrir({ largura: 1500, altura: 1000, args: ['--no-first-run'] });
  const todos = { igual, carga, interna, menu, ancora, idioma, fim, outros };
  try {
    for (const caso of CASOS) {
      if (!todos[caso]) { console.log(`Caso desconhecido: ${caso}`); rever++; continue; }
      console.log(`\n──── ${caso}`);
      try { await todos[caso](browser); } catch (e) { conferir(`${caso} rodou até o fim`, false, e.stack.split('\n').slice(0, 3).join(' | ')); }
    }
  } finally {
    await browser.close();
    await daqui.fechar();
    la.closeAllConnections?.();
    la.close();
  }
  console.log(`\n${certos} ok, ${rever} REVER`);
  process.exitCode = rever ? 1 : 0;
})();
