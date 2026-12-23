// Do index.html para os componentes React do site da Homio. Usado pelo gerar.cjs.
//
// A conversão é direta: o componente monta o mesmo HTML daqui, elemento por
// elemento. Mudam só o jeito de escrever (className, style em objeto,
// defaultValue), os textos (que vão para o i18n, ver textos.cjs), o endereço dos
// arquivos de assets/ (que no site ficam em public/homio-stay/) e o botão de
// agendar, que no site é um <Link> para a agenda dele.
//
// O que o conversor não conhece para a geração, com o nome do componente e a
// linha do index.html: um atributo ou um link errado no React falha em silêncio.

const parse5 = require('parse5');

const SVG = 'http://www.w3.org/2000/svg';

// A agenda da Homio: na página avulsa é um endereço inteiro; no site, uma rota
const AGENDA_DAQUI = 'https://www.homio.com.br/agendar-demo';
const AGENDA_LA = '/agendar-demo';

// Endereços de fora que a landing pode abrir, sempre em outra aba. Hoje, só o
// checkout do Aura for Stay, onde a contratação dos planos acontece. Link para
// qualquer outro endereço para a geração: decidir aqui o que ele vira no site
const EXTERNOS = new Set([
  'https://www.auraforstay.com.br/checkout?plano=start',
  'https://www.auraforstay.com.br/checkout?plano=core',
  'https://www.auraforstay.com.br/checkout?plano=max',
]);

// Número inteiro solto (o "01" dos blocos, o dia de um calendário desenhado, o
// "147" do preço) se escreve igual nos dois idiomas: não vira chave de tradução.
// Com vírgula, ponto, "R$", "%" ou letra, vira
const LITERAL = /^\d+$/;

// Atributos cujo valor é texto para gente: vão para o i18n. O alt vazio (imagem de
// enfeite) fica vazio
const TRADUZIDOS = new Set(['aria-label', 'aria-description', 'aria-valuetext', 'aria-placeholder', 'aria-roledescription', 'title', 'placeholder', 'alt']);

// Como cada atributo se escreve no React. Atributo com hífen só passa se for
// aria-*, data-* ou estiver aqui: o React escreve stroke-width como strokeWidth, e
// o TypeScript não acusa a troca
const ATRIBUTOS = {
  class: 'className', tabindex: 'tabIndex', 'clip-path': 'clipPath', for: 'htmlFor', srcset: 'srcSet',
  datetime: 'dateTime', colspan: 'colSpan', rowspan: 'rowSpan', hreflang: 'hrefLang',
};
// Num elemento de HTML, os que se escrevem igual no React. Outro nome para a
// geração (em SVG, sem hífen, os nomes do HTML já são os do React: viewBox,
// pathLength...)
const IGUAIS = new Set([
  'id', 'role', 'type', 'name', 'lang', 'dir', 'href', 'target', 'rel', 'src', 'sizes', 'alt', 'title', 'placeholder',
  'width', 'height', 'loading', 'decoding', 'min', 'max', 'step', 'start', 'cite',
]);
// Os que valem só por estarem lá
const SIM_OU_NAO = new Set(['open', 'hidden', 'disabled', 'reversed', 'required']);
// O valor inicial de um campo. Com "value", o React trava o campo no valor escrito
const INICIAIS = { value: 'defaultValue', checked: 'defaultChecked' };

// Elementos que ficam na linha do texto: uma quebra de linha do HTML entre dois
// deles (ou entre um deles e um texto) vale um espaço, e o JSX a jogaria fora
const NA_LINHA = new Set(['a', 'abbr', 'b', 'button', 'cite', 'code', 'em', 'i', 'img', 'input', 'label', 'output', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'svg']);
const BRANCO = /[ \t\r\n]/;

const ehTexto = (no) => no.nodeName === '#text';
const ehComentario = (no) => no.nodeName === '#comment';
const atributo = (no, nome) => (no.attrs || []).find((a) => a.name === nome)?.value;
const classes = (no) => (atributo(no, 'class') || '').split(/\s+/);
const ehSvg = (no) => no.namespaceURI === SVG;
const naLinha = (no) => (ehTexto(no) ? /\S/.test(no.value) : !ehComentario(no) && NA_LINHA.has(no.tagName) && (!ehSvg(no) || no.tagName === 'svg'));

function procurar(no, teste) {
  for (const filho of no.childNodes || []) {
    if (filho.attrs && teste(filho)) return filho;
    const achado = procurar(filho, teste);
    if (achado) return achado;
  }
  return null;
}

/** Abre o index.html e devolve uma função que acha um elemento por "#id" ou ".classe". */
function abrir(html) {
  const documento = parse5.parse(html, { sourceCodeLocationInfo: true });
  return (seletor) => {
    const nome = seletor.slice(1);
    const no = procurar(documento, (n) => (seletor[0] === '#' ? atributo(n, 'id') === nome : classes(n).includes(nome)));
    if (!no) throw new Error(`Não achei ${seletor} no index.html.`);
    return no;
  };
}

/** 'fichas.0.titulo' → t.fichas[0].titulo */
const acesso = (chave) => 't' + chave.split('.').map((p) => (/^\d+$/.test(p) ? `[${p}]` : `.${p}`)).join('');

/**
 * no:      o elemento do index.html que vira o componente
 * nome:    o nome do componente, para as mensagens
 * textos:  as linhas [chave, português, inglês] dele em textos.cjs
 * publico: (caminho em assets/) → endereço no site; quem chama copia o arquivo
 *
 * Devolve o corpo em TSX, o que ele usa, os ids e as âncoras que encontrou e os
 * textos que não bateram com textos.cjs.
 */
function converter(no, { nome, textos, publico }) {
  // Um texto com uma linha só em textos.cjs vale para todas as vezes em que aparece
  // no componente. Com várias linhas (o "S" de segunda, de sexta e de sábado, que
  // no inglês são M, F e S), cada vez usa a sua, na ordem da página
  const chavesDe = new Map();
  for (const [chave, pt] of textos) chavesDe.set(pt, [...(chavesDe.get(pt) || []), chave]);
  const vezes = new Map();
  const usadas = new Set();
  const usa = { t: false, link: false };
  const problemas = [];
  const ids = [];
  const ancoras = [];

  const onde = (el) => `${nome}, linha ${el.sourceCodeLocation.startLine} do index.html`;

  function traduzir(texto, linha) {
    const chaves = chavesDe.get(texto);
    if (!chaves) {
      problemas.push(`${nome}, linha ${linha} do index.html: "${texto}" não está em textos.cjs`);
      return '{/* FALTA O TEXTO */}';
    }
    const vez = vezes.get(texto) || 0;
    vezes.set(texto, vez + 1);
    if (chaves.length > 1 && vez >= chaves.length) {
      problemas.push(`${nome}, linha ${linha} do index.html: "${texto}" aparece mais vezes na página do que as ${chaves.length} linhas que tem em textos.cjs`);
      return '{/* FALTA O TEXTO */}';
    }
    const chave = chaves[chaves.length > 1 ? vez : 0];
    usadas.add(chave);
    usa.t = true;
    return `{${acesso(chave)}}`;
  }

  function estilo(valor, el) {
    const pares = valor.split(';').map((p) => p.trim()).filter(Boolean).map((p) => {
      const [, prop, v] = p.match(/^(--[\w-]+)\s*:\s*(.+)$/) || [];
      if (!prop) throw new Error(`${onde(el)}: style="${valor}" tem mais do que variáveis; pôr no CSS.`);
      return `'${prop}': ${/^-?(\d+\.?\d*|\.\d+)$/.test(v) ? Number(v) : `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`}`;
    });
    return `style={{ ${pares.join(', ')} } as React.CSSProperties}`;
  }

  // "assets/a-720.webp 720w, assets/a-1200.webp 1200w": cada endereço, o do site
  function variasImagens(valor, el) {
    return valor.split(',').map((parte) => parte.trim()).filter(Boolean).map((parte) => {
      const [endereco, ...medida] = parte.split(/\s+/);
      if (!endereco.startsWith('assets/')) throw new Error(`${onde(el)}: imagem ${endereco} no srcset: só de assets/.`);
      return [publico(endereco, onde(el)), ...medida].join(' ');
    }).join(', ');
  }

  function link(valor, el) {
    if (valor === AGENDA_DAQUI) return `to={comIdioma('${AGENDA_LA}')}`;
    if (valor.startsWith('https://wa.me/')) return `href=${traduzir(valor, el.sourceCodeLocation.startLine)}`;
    if (valor.startsWith('assets/')) return `href="${publico(valor, onde(el))}"`;
    if (EXTERNOS.has(valor)) {
      if (atributo(el, 'target') !== '_blank' || !/\bnoopener\b/.test(atributo(el, 'rel') || '')) {
        throw new Error(`${onde(el)}: link para ${valor} sem target="_blank" e rel="noopener".`);
      }
      return `href="${valor}"`;
    }
    if (/^#[\w-]+$/.test(valor)) {
      // Dentro de um desenho, #id é uma peça dele (um <use>), e não uma seção
      if (!ehSvg(el)) ancoras.push([valor.slice(1), onde(el)]);
      return `href="${valor}"`;
    }
    throw new Error(`${onde(el)}: link para ${valor}: dizer em html.cjs o que ele vira no site (EXTERNOS, se for para abrir em outra aba).`);
  }

  function umAtributo(el, { name, value }) {
    const svg = ehSvg(el);
    if (name === 'style') return estilo(value, el);
    if (name === 'tabindex') {
      if (!/^-?\d+$/.test(value)) throw new Error(`${onde(el)}: tabindex="${value}".`);
      return `tabIndex={${value}}`;
    }
    if (TRADUZIDOS.has(name) && value) return `${name}=${traduzir(value, el.sourceCodeLocation.startLine)}`;
    if (name === 'href') return link(value, el);
    // Imagem que muda com o idioma: o endereço está em textos.cjs, com o do inglês
    // (o gerador já pôs no dicionário os endereços do site)
    if ((name === 'src' || name === 'srcset') && chavesDe.has(value)) {
      return `${name === 'srcset' ? 'srcSet' : 'src'}=${traduzir(value, el.sourceCodeLocation.startLine)}`;
    }
    if (name === 'src') {
      if (!value.startsWith('assets/')) throw new Error(`${onde(el)}: imagem ${value}: só de assets/.`);
      return `src="${publico(value, onde(el))}"`;
    }
    if (name === 'srcset') return `srcSet="${variasImagens(value, el)}"`;
    if (name === 'id') ids.push([value, onde(el)]);
    if (/[{}"]/.test(value)) throw new Error(`${onde(el)}: atributo ${name} com aspas ou chaves.`);

    if (!svg && SIM_OU_NAO.has(name)) {
      if (value && value !== name) throw new Error(`${onde(el)}: ${name}="${value}": este atributo não leva valor.`);
      return name;
    }
    if (!svg && INICIAIS[name]) {
      if (el.tagName !== 'input') throw new Error(`${onde(el)}: ${name} num <${el.tagName}>: dizer em html.cjs como fica no React.`);
      return name === 'checked' ? INICIAIS[name] : `${INICIAIS[name]}="${value}"`;
    }
    const conhecido = ATRIBUTOS[name] || /^(aria|data)-[\w-]+$/.test(name) || (svg ? /^[A-Za-z][A-Za-z0-9]*$/.test(name) : IGUAIS.has(name));
    if (!conhecido) throw new Error(`${onde(el)}: atributo ${name}: dizer em html.cjs como ele se escreve no React.`);
    return `${ATRIBUTOS[name] || name}="${value}"`;
  }

  function atributos(el) {
    let lista = el.attrs;
    // Numa <img>, o React escreve os atributos na ordem em que vêm. Com o src antes,
    // o navegador começa a baixar a imagem dele e depois troca pela do srcset
    if (el.tagName === 'img') {
      const peso = (a) => (a.name === 'sizes' ? 0 : a.name === 'srcset' ? 1 : a.name === 'src' ? 2 : -1);
      const dasImagens = lista.filter((a) => peso(a) >= 0).sort((a, b) => peso(a) - peso(b));
      lista = lista.map((a) => (peso(a) >= 0 ? dasImagens.shift() : a));
    }
    return lista.map((a) => ` ${umAtributo(el, a)}`).join('');
  }

  // Os pedaços de um texto, na ordem: ' ' (espaço), '\n' (quebra), '\n\n' (linha
  // em branco) e o miolo
  function pedacos(no) {
    const v = no.value;
    let a = 0;
    let b = v.length;
    while (a < b && BRANCO.test(v[a])) a++;
    while (b > a && BRANCO.test(v[b - 1])) b--;
    const vao = (s) => {
      const quebras = s.split('\n').length - 1;
      return quebras > 1 ? ['\n\n'] : quebras ? ['\n'] : s ? [' '] : [];
    };
    if (a === b) return { antes: vao(v), miolo: null, depois: [] };
    const texto = v.slice(a, b).replace(/[ \t\r\n]+/g, ' ');
    // O que textos.cjs traz vale sempre, mesmo sendo só número ou só sinal
    const literal = !chavesDe.has(texto) && (LITERAL.test(texto) || !/[\p{L}\p{N}\p{Sc}]/u.test(texto));
    const linha = no.sourceCodeLocation.startLine;
    // Um sinal solto que o JSX leria como código vai entre chaves
    const comoEsta = /[{}<>&]/.test(texto) ? `{${JSON.stringify(texto)}}` : texto;
    return { antes: vao(v.slice(0, a)), miolo: literal ? comoEsta : traduzir(texto, linha), depois: vao(v.slice(b)) };
  }

  // Devolve o elemento em linhas de TSX
  function escrever(el, recuo) {
    const etiqueta = atributo(el, 'href') === AGENDA_DAQUI ? 'Link' : el.tagName;
    if (etiqueta === 'Link') usa.link = true;
    const abre = `<${etiqueta}${atributos(el)}`;
    const filhos = el.childNodes;
    if (!filhos.length) return [`${recuo}${abre} />`];

    const lugar = el.sourceCodeLocation;
    if (!lugar.endTag) throw new Error(`${onde(el)}: <${el.tagName}> sem a etiqueta de fechar.`);
    const desenho = classes(el).includes('desenho');
    const emLinhas = desenho || lugar.startTag.startLine !== lugar.endTag.startLine;
    const dentro = recuo + '  ';
    const linhas = [];
    let atual = '';
    // O último pedaço escrito fica na linha do texto? (para o espaço da quebra)
    let corrido = false;
    // No começo e no fim da linha, o JSX joga fora um espaço solto: ele vai como {' '}
    const virar = () => {
      if (atual.trim()) linhas.push(dentro + atual.replace(/^ /, "{' '}").replace(/ $/, "{' '}"));
      atual = '';
    };
    // A quebra de linha entre dois pedaços que ficam na linha do texto é um espaço
    const quebrar = (p, vemCorrido) => {
      if (corrido && vemCorrido && !ehSvg(el)) {
        if (atual) atual += "{' '}";
        else if (linhas.length) linhas[linhas.length - 1] += "{' '}";
        corrido = false; // um espaço só, mesmo com um comentário no meio
      }
      virar();
      if (p === '\n\n' && linhas.length && linhas[linhas.length - 1]) linhas.push('');
    };
    const proximo = (i) => filhos.slice(i + 1).find((f) => !ehComentario(f));

    filhos.forEach((filho, i) => {
      if (ehComentario(filho)) {
        const texto = filho.data.trim();
        if (!texto.includes('\n') && texto.length < 110 && !texto.includes('*/')) { virar(); linhas.push(`${dentro}{/* ${texto} */}`); }
      } else if (ehTexto(filho)) {
        const { antes, miolo, depois } = pedacos(filho);
        const seguinte = proximo(i);
        for (const p of antes) {
          if (p[0] === '\n') quebrar(p, miolo !== null || (!!seguinte && naLinha(seguinte)));
          else atual += p;
        }
        if (miolo !== null) { atual += miolo; corrido = true; }
        for (const p of depois) {
          if (p[0] === '\n') quebrar(p, !!seguinte && naLinha(seguinte));
          else atual += p;
        }
      } else {
        const partes = escrever(filho, dentro);
        if (partes.length === 1) {
          atual += partes[0].trim();
        } else {
          virar();
          linhas.push(...partes);
        }
        corrido = naLinha(filho);
        if (desenho) virar();
      }
    });
    if (!emLinhas) {
      if (linhas.length) throw new Error(`${onde(el)}: comentário ou elemento de várias linhas no meio de uma linha só.`);
      return [`${recuo}${abre}>${atual}</${etiqueta}>`];
    }
    virar();
    while (linhas[linhas.length - 1] === '') linhas.pop();
    return [`${recuo}${abre}>`, ...linhas, `${recuo}</${etiqueta}>`];
  }

  const corpo = escrever(no, '    ').join('\n');
  for (const [chave, pt] of textos) {
    if (!usadas.has(chave)) problemas.push(`${nome}: "${pt}" (${chave}) está em textos.cjs e não está mais no index.html`);
  }
  return { corpo, usa, problemas, ids, ancoras };
}

module.exports = { abrir, converter };
