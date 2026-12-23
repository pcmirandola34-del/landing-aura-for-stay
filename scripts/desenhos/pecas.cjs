// As peças dos desenhos das fichas de Ferramentas. Usado por fichas.cjs; como
// rodar, no começo de desenhos.cjs.
//
// Cada desenho é um <svg> de 360 por 216 unidades: um pedaço da tela do sistema,
// em miniatura. As peças devolvem pedaços de SVG em texto, só com atributos que o
// conversor do pacote do site aceita (scripts/site-novo/html.cjs): posição e
// forma nos atributos, cor e letra nas classes "d-..." (css/50-vitrine.css, "Os
// desenhos das ferramentas"), e de atributo com hífen só o clip-path. Não há
// imagem: tudo é forma e letra.
//
// Rótulo é o texto que aparece no desenho: 'texto', quando é igual nos dois
// idiomas, ou ['português', 'inglês']. A largura das etiquetas é a do maior dos
// dois, medida com a tabela de medidas.json: o desenho é o mesmo nos dois.

const path = require('path');

let MEDIDAS = null;
function medidas() {
  if (!MEDIDAS) {
    try { MEDIDAS = require(path.join(__dirname, 'medidas.json')); }
    catch { throw new Error('Falta scripts/desenhos/medidas.json. Rodar: node scripts/desenhos/desenhos.cjs --medir'); }
  }
  return MEDIDAS;
}

const n = (v) => String(Math.round(v * 100) / 100);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function el(etiqueta, atributos = {}, ...filhos) {
  const a = Object.entries(atributos)
    .filter(([, v]) => v !== undefined && v !== null && v !== false && v !== '')
    .map(([k, v]) => ` ${k}="${typeof v === 'number' ? n(v) : v}"`).join('');
  const dentro = filhos.flat(Infinity).filter(Boolean).join('');
  return dentro ? `<${etiqueta}${a}>${dentro}</${etiqueta}>` : `<${etiqueta}${a} />`;
}

const classes = (...nomes) => nomes.flat().filter(Boolean).join(' ');

/** Largura de um texto em Montserrat, em unidades do desenho. */
function largura(texto, tamanho = 13, peso = 700, espaco = 0) {
  const tabela = medidas()[peso];
  if (!tabela) throw new Error(`Sem medidas para o peso ${peso}.`);
  let soma = 0;
  for (const letra of texto) {
    if (tabela[letra] === undefined) throw new Error(`Sem medida para a letra "${letra}": pôr em desenhos.cjs (--medir) e rodar de novo.`);
    soma += tabela[letra];
  }
  return (soma + espaco * texto.length) * tamanho;
}

// Tamanhos de letra que existem no CSS (.d-t--...). O menor é 12: a ficha tem uns
// 345 px de largura no computador, e 12 unidades dão 11,5 px na tela.
const TAMANHOS = { 12: 'p', 13: '', 15: 'm', 18: 'g' };

// Ícones de linha, numa grade de 16 por 16. Os de "cheio: true" são preenchidos.
const ICONES = {
  lupa: { d: 'M7 2.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 0 0 0-8.8zM10.3 10.3l3.2 3.2' },
  cadeado: { d: 'M4.3 7.4h7.4v5.8H4.3zM5.9 7.4V5.6a2.1 2.1 0 0 1 4.2 0v1.8' },
  carta: { d: 'M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2' },
  // O balão redondo do WhatsApp, sem o fone de dentro: nesse tamanho ele vira borrão
  zap: { d: 'M8 2.4a5.6 5.6 0 0 0-4.8 8.5l-.8 2.7 2.8-.8A5.6 5.6 0 1 0 8 2.4z' },
  relogio: { d: 'M8 2.2a5.8 5.8 0 1 0 0 11.6a5.8 5.8 0 0 0 0-11.6zM8 4.9V8l2.2 1.4' },
  calendario: { d: 'M2.6 3.8h10.8v9.4H2.6zM2.6 6.8h10.8M5.4 2.4v2.6M10.6 2.4v2.6' },
  pessoa: { d: 'M8 2.8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM3.3 13.4a4.7 4.3 0 0 1 9.4 0' },
  visto: { d: 'M3.4 8.5l3 3 6.2-6.8' },
  sinc: { d: 'M13 7.2A5.1 5.1 0 0 0 4 5M3 8.8A5.1 5.1 0 0 0 12 11M3.8 2.4V5h2.6M12.2 13.6V11H9.6' },
  // Duas setas, uma para cada lado: o que vai e o que volta
  troca: { d: 'M3 5.4h10M10.4 2.8L13 5.4l-2.6 2.6M13 10.6H3M5.6 8L3 10.6l2.6 2.6' },
  enviar: { d: 'M13.8 2.2L2.2 6.9l4.6 2.2zM13.8 2.2L9 13.8 6.8 9.1' },
  mais: { d: 'M8 3.4v9.2M3.4 8h9.2' },
  camera: { d: 'M2.6 5h2.3l1.1-1.6h4L11.1 5h2.3v7.6H2.6zM8 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 0 0 0-4.6z' },
  seta: { d: 'M3 8h10M9 4l4 4-4 4' },
  abaixo: { d: 'M4 6.2l4 4 4-4' },
  cama: { d: 'M2.2 13V3.6M2.2 10.6h11.6V13M13.8 10.6V8.4a2 2 0 0 0-2-2H7.4v4.2M4.8 6.3a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 0 0 0-2.2z' },
  casa: { d: 'M2.4 7.6L8 2.8l5.6 4.8M4 6.4v6.6h8V6.4M6.7 13V9.6h2.6V13' },
  cabana: { d: 'M2 13.2L8 2.6l6 10.6zM6.5 13.2V10h3v3.2' },
  xicara: { d: 'M3 6.2h8v3.2a4 4 0 0 1-8 0zM11 7.2h1a1.6 1.6 0 0 1 0 3.2h-1.2M5.6 2.2v1.8M8.4 2.2v1.8' },
  carro: { d: 'M2.4 11.2V8.4l1.5-3.4h8.2l1.5 3.4v2.8zM2.4 8.4h11.2M4.6 11.2v1.4M11.4 11.2v1.4' },
  folha: { d: 'M3 13C3 7 6.5 3.2 13 3c.2 6.5-3.6 10-10 10zM3 13l5.4-5.4' },
  faisca: { d: 'M8 1.4c.6 3.6 2.4 5.4 6 6c-3.6.6-5.4 2.4-6 6c-.6-3.6-2.4-5.4-6-6c3.6-.6 5.4-2.4 6-6z', cheio: true },
  raio: { d: 'M9.4 1.6L3.8 9h3.6l-.9 5.4L12.2 7H8.5z', cheio: true },
};

// As cores de cada tom de etiqueta: fundo, letra e ponto
const TONS = {
  neutro: ['d-nevoa', 'suave', 'd-linho'],
  cor: ['d-suave', 'cor', 'd-cor'],
  cheio: ['d-cor', 'claro', 'd-branca'],
  verde: ['d-salvia-suave', 'verde', 'd-floresta'],
  floresta: ['d-floresta', 'claro', 'd-branca'],
  ouro: ['d-dourado-suave', 'ouro', 'd-dourado'],
  folha: ['d-folha', '', 'd-floresta'],
  carvao: ['d-carvao', 'claro', 'd-salvia'],
};

// A cor dos ícones cheios, pelo nome da cor da letra
const CHEIOS = { cor: 'd-cor', claro: 'd-branca', suave: 'd-linho', verde: 'd-floresta' };

class Cena {
  constructor(indice) {
    this.indice = indice; // a partir de 1: entra no nome dos recortes
    this.rotulos = [];
    this.recortes = [];
  }

  /* ── Letras ── */

  par(rotulo) {
    const [pt, en = pt] = [].concat(rotulo);
    if (!this.rotulos.some(([p, e]) => p === pt && e === en)) this.rotulos.push([pt, en]);
    return [pt, en];
  }

  /** A largura do rótulo: a do idioma mais comprido. */
  larg(rotulo, tam = 13, peso = 700, espaco = 0) {
    const [pt, en = pt] = [].concat(rotulo);
    return Math.max(largura(pt, tam, peso, espaco), largura(en, tam, peso, espaco));
  }

  /**
   * Texto com a linha de base em y.
   * o: tam, peso (600 ou 800), cor (suave, cor, verde, ouro, claro), ancora (meio, fim),
   * max (a largura do lugar: para o desenho se o rótulo não couber, em qualquer idioma).
   */
  t(x, y, rotulo, o = {}) {
    const [pt] = this.par(rotulo);
    const tam = o.tam || 13;
    const peso = o.peso || 700;
    if (!(tam in TAMANHOS)) throw new Error(`Tamanho de letra ${tam} não existe no CSS.`);
    if (o.max) this.cabe(rotulo, o.max, tam, peso);
    const cls = classes('d-t', TAMANHOS[tam] && `d-t--${TAMANHOS[tam]}`, peso !== 700 && `d-t--${peso}`, o.cor && `d-t--${o.cor}`,
      o.ancora && `d-t--${o.ancora}`);
    return el('text', { class: cls, x, y }, esc(pt));
  }

  /** Texto com o meio da letra em cy (para alinhar com ícones, pontos e etiquetas). */
  tc(x, cy, rotulo, o = {}) {
    return this.t(x, cy + (o.tam || 13) * 0.355, rotulo, o);
  }

  /* ── Formas ── */

  ret(classe, x, y, w, h, rx) {
    return el('rect', { class: classe, x, y, width: w, height: h, rx });
  }

  circ(classe, cx, cy, r) {
    return el('circle', { class: classe, cx, cy, r });
  }

  caminho(classe, d, o = {}) {
    return el('path', { class: classe, d, ...o });
  }

  /** Barra que faz de texto, onde o texto não importa. */
  barra(x, y, w, o = {}) {
    const h = o.h || 6;
    return el('rect', { class: o.classe || 'd-linho', x, y, width: w, height: h, rx: h / 2 });
  }

  /** Risco fino: a divisória entre duas linhas de uma lista. */
  risco(x, y, w) {
    return el('rect', { class: 'd-risco', x, y, width: w, height: 1 });
  }

  /** Cartão da tela: folha branca com um fio em volta e sombra leve. o: rx, classe (no lugar de d-folha), semSombra, alta. */
  cartao(x, y, w, h, o = {}) {
    const forma = el('rect', { class: classes(o.classe || 'd-folha', !o.classe && 'd-borda'), x, y, width: w, height: h, rx: o.rx ?? 10 });
    return o.semSombra ? forma : el('g', { class: o.alta ? 'd-sombra d-sombra--alta' : 'd-sombra' }, forma);
  }

  /** Fio que se traça quando a ficha aparece. o: tom (neutro, verde), k (a vez na entrada), fino, grosso. */
  fio(d, o = {}) {
    return el('path', { class: classes('d-fio d-traca', o.tom && `d-fio--${o.tom}`, o.fino && 'd-fio--fino', o.grosso && 'd-fio--grosso'), style: `--k: ${n(o.k || 0)}`, pathLength: 1, d });
  }

  /** Grupo que sobe e aparece na vez k. */
  entra(k, ...filhos) {
    return el('g', { class: 'd-entra', style: `--k: ${n(k)}` }, filhos);
  }

  /** Ícone da lista ICONES, com o canto em x, y. o: tam (16), cor (cor, claro, suave, verde), grosso. */
  icone(nome, x, y, o = {}) {
    const ic = ICONES[nome];
    if (!ic) throw new Error(`Ícone desconhecido: ${nome}`);
    const tam = o.tam || 16;
    const escala = tam / 16;
    const cls = ic.cheio
      ? CHEIOS[o.cor] || 'd-carvao'
      : classes('d-ic', o.cor && `d-ic--${o.cor}`, o.grosso && 'd-ic--grosso');
    return el('path', { class: cls, transform: escala === 1 ? `translate(${n(x)} ${n(y)})` : `translate(${n(x)} ${n(y)}) scale(${n(escala)})`, d: ic.d });
  }

  /** Ícone com o meio em cx, cy. */
  iconeNoMeio(nome, cx, cy, o = {}) {
    const tam = o.tam || 16;
    return this.icone(nome, cx - tam / 2, cy - tam / 2, o);
  }

  /** Quadradinho arredondado com um ícone no meio: o que abre cada linha de uma lista. o: fundo, cor, tam, rx. */
  azulejo(x, y, lado, icone, o = {}) {
    return [
      el('rect', { class: o.fundo || 'd-nevoa', x, y, width: lado, height: lado, rx: o.rx ?? Math.round(lado * 0.28) }),
      this.iconeNoMeio(icone, x + lado / 2, y + lado / 2, { tam: o.tam || Math.round(lado * 0.52), cor: o.cor ?? 'verde' }),
    ];
  }

  /** Círculo com o visto dentro. */
  visto(cx, cy, r, classe = 'd-floresta') {
    return [
      el('circle', { class: classe, cx, cy, r }),
      el('path', { class: 'd-branco', d: `M${n(cx - 0.42 * r)} ${n(cy + 0.04 * r)}l${n(0.32 * r)} ${n(0.34 * r)} ${n(0.56 * r)}${n(-0.66 * r)}` }),
    ];
  }

  /** Pessoa: um círculo com as iniciais, ou com a cabeça e os ombros. o: tom (verde, cor, neutro, floresta), iniciais. */
  avatar(cx, cy, r, o = {}) {
    const tom = o.tom || 'verde';
    const fundo = { verde: 'd-salvia-suave', cor: 'd-cor', neutro: 'd-nevoa', floresta: 'd-floresta' }[tom];
    const figura = { verde: 'd-floresta', cor: 'd-branca', neutro: 'd-linho', floresta: 'd-branca' }[tom];
    const dentro = o.iniciais
      ? this.t(cx, cy + (r >= 15 ? 13 : 12) * 0.355, o.iniciais, { tam: r >= 15 ? 13 : 12, peso: 800, ancora: 'meio', cor: { verde: 'verde', cor: 'claro', neutro: 'suave', floresta: 'claro' }[tom] })
      : [
        el('circle', { class: figura, cx, cy: cy - r * 0.2, r: r * 0.33 }),
        el('path', { class: figura, d: `M${n(cx - r * 0.58)} ${n(cy + r * 0.74)}a${n(r * 0.58)} ${n(r * 0.5)} 0 0 1 ${n(r * 1.16)} 0z` }),
      ];
    return [el('circle', { class: classes(fundo, o.anel && 'd-anel'), cx, cy, r }), dentro];
  }

  /** Etiqueta: fundo arredondado, com ponto ou ícone, e o rótulo. Devolve o SVG; a largura sai de etiquetaL. */
  etiqueta(x, y, rotulo, o = {}) {
    const { w, h, tam, peso, miolo } = this.medidaDaEtiqueta(rotulo, o);
    const x0 = o.ancora === 'fim' ? x - w : o.ancora === 'meio' ? x - w / 2 : x;
    const [fundo, letra, ponto] = TONS[o.tom || 'neutro'];
    const cy = y + h / 2;
    let cursor = x0 + (w - miolo) / 2;
    const partes = [];
    const forma = el('rect', { class: classes(fundo, (o.borda || o.tom === 'folha') && 'd-borda'), x: x0, y, width: w, height: h, rx: o.rx ?? h / 2 });
    partes.push(o.sombra ? el('g', { class: 'd-sombra' }, forma) : forma);
    if (o.ponto) { partes.push(el('circle', { class: ponto, cx: cursor + 3.5, cy, r: 3.5 })); cursor += 12; }
    if (o.icone) { partes.push(this.icone(o.icone, cursor, cy - 6.5, { tam: 13, cor: letra || undefined })); cursor += 17; }
    // O rótulo fica no meio do espaço dele: a largura é a do idioma mais comprido,
    // e assim o mais curto não sobra de um lado só
    partes.push(this.tc(cursor + this.larg(rotulo, tam, peso) / 2, cy, rotulo, { tam, peso, cor: letra || undefined, ancora: 'meio' }));
    return partes;
  }

  medidaDaEtiqueta(rotulo, o = {}) {
    const tam = o.tam || 12;
    const peso = o.peso || 700;
    const h = o.h || 22;
    const miolo = this.larg(rotulo, tam, peso) + (o.ponto ? 12 : 0) + (o.icone ? 17 : 0);
    const w = o.w || Math.ceil(miolo + (o.pad ?? 9) * 2);
    return { w, h, tam, peso, miolo };
  }

  etiquetaL(rotulo, o = {}) {
    return this.medidaDaEtiqueta(rotulo, o).w;
  }

  /** Botão: retângulo arredondado com o rótulo no meio. o: tom (cheio, floresta, contorno), tam, rx. */
  botao(x, y, w, h, rotulo, o = {}) {
    const tom = o.tom || 'cheio';
    const tam = o.tam || 13;
    this.cabe(rotulo, w - 12, tam, 700);
    return [
      el('rect', { class: { cheio: 'd-cor', floresta: 'd-floresta', contorno: 'd-campo' }[tom], x, y, width: w, height: h, rx: o.rx ?? 8 }),
      this.tc(x + w / 2, y + h / 2, rotulo, { tam, ancora: 'meio', cor: tom === 'contorno' ? undefined : 'claro' }),
    ];
  }

  /**
   * A barra lateral do sistema, cor de carvão, com a marca em cima e os itens do
   * menu em pontos; o item "ativo" (de 0 a 6) é a tela que o desenho mostra. Ocupa
   * de x = 0 a x = 30: o conteúdo da tela começa em 42.
   */
  lateral(ativo) {
    const itens = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const cy = 46 + i * 24;
      return i === ativo
        ? [el('rect', { class: 'd-floresta', x: 5, y: cy - 10, width: 20, height: 20, rx: 6 }), el('circle', { class: 'd-branca', cx: 15, cy, r: 3 })]
        : el('circle', { class: 'd-lateral', cx: 15, cy, r: 2.6 });
    });
    return [
      el('rect', { class: 'd-carvao', x: 0, y: 0, width: 30, height: 216 }),
      el('rect', { class: 'd-salvia', x: 8, y: 10, width: 14, height: 14, rx: 4.5 }),
      itens,
    ];
  }

  /** O que estiver dentro fica recortado pela forma (um caminho). O nome do recorte é único na página. */
  recorte(forma, ...filhos) {
    const id = `ficha-${this.indice}-recorte-${this.recortes.length + 1}`;
    this.recortes.push(el('clipPath', { id }, el('path', { d: forma })));
    return el('g', { 'clip-path': `url(#${id})` }, filhos);
  }

  /** Retângulo arredondado, como caminho. r: um raio, ou [cima-esquerda, cima-direita, baixo-direita, baixo-esquerda]. */
  static redondo(x, y, w, h, r) {
    const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r];
    const canto = (raio, dx, dy) => (raio ? `a${n(raio)} ${n(raio)} 0 0 1 ${n(dx * raio)} ${n(dy * raio)}` : '');
    return `M${n(x + a)} ${n(y)}H${n(x + w - b)}${canto(b, 1, 1)}V${n(y + h - c)}${canto(c, -1, 1)}H${n(x + d)}${canto(d, -1, -1)}V${n(y + a)}${canto(a, 1, -1)}z`;
  }

  /** Círculo com um ícone no meio. o: tom (folha, cor, suave, verde, floresta), tam (do ícone), semSombra, alta. */
  selo(cx, cy, r, icone, o = {}) {
    const tom = o.tom || 'folha';
    const fundo = { folha: 'd-folha d-borda', cor: 'd-cor', suave: 'd-suave', verde: 'd-salvia-suave', floresta: 'd-floresta', neutro: 'd-nevoa' }[tom];
    const cor = o.cor ?? { folha: 'cor', cor: 'claro', suave: 'cor', verde: 'verde', floresta: 'claro', neutro: 'suave' }[tom];
    const tam = o.tam || Math.round(r * 1.15);
    const forma = el('circle', { class: fundo, cx, cy, r });
    return [
      o.semSombra ? forma : el('g', { class: o.alta ? 'd-sombra d-sombra--alta' : 'd-sombra' }, forma),
      this.iconeNoMeio(icone, cx, cy, { tam, cor }),
    ];
  }

  /** Ponta de seta cheia, com o bico em x, y, virada para "graus" (0 = para a direita). */
  ponta(x, y, graus = 0, classe = 'd-cor') {
    return el('path', { class: classe, transform: `translate(${n(x)} ${n(y)}) rotate(${n(graus)})`, d: 'M0 0l-7 -4.2v8.4z' });
  }

  /** O ponteiro do mouse, com a ponta em x, y. */
  ponteiro(x, y, o = {}) {
    const escala = o.escala || 1.4;
    return el('path', { class: 'd-seta', transform: `translate(${n(x - 3.2 * escala)} ${n(y - 1.8 * escala)}) scale(${n(escala)})`, d: 'M3.2 1.8v11.4l3-2.8 2 4.6 2.3-1-2-4.5 4-.3z' });
  }

  /** O caminho de um arco de círculo, em graus a partir do alto, no sentido do relógio. */
  static arco(cx, cy, r, de, ate) {
    const ponto = (graus) => { const a = (graus - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const [x0, y0] = ponto(de);
    const [x1, y1] = ponto(ate);
    return `M${n(x0)} ${n(y0)}A${n(r)} ${n(r)} 0 ${ate - de > 180 ? 1 : 0} 1 ${n(x1)} ${n(y1)}`;
  }

  /** Para o desenho se o rótulo não couber na largura dada, em algum dos idiomas. */
  cabe(rotulo, maximo, tam = 13, peso = 700) {
    const w = this.larg(rotulo, tam, peso);
    if (w > maximo) throw new Error(`Ficha ${this.indice}: "${[].concat(rotulo).join(' / ')}" tem ${n(w)} de largura e o lugar tem ${n(maximo)}.`);
  }

  /** Fecha o desenho: junta os recortes e as peças no <svg>. */
  fechar(pecas) {
    const dentro = [pecas].flat(Infinity).filter(Boolean).join('');
    const defs = this.recortes.length ? el('defs', {}, this.recortes) : '';
    return `<svg class="desenho" viewBox="0 0 360 216" aria-hidden="true">${defs}${dentro}</svg>`;
  }
}

module.exports = { Cena, largura, el, n, ICONES };
