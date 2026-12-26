// Das folhas de estilo da landing para uma só, no site da Homio. Usado pelo
// gerar.cjs.
//
// Lá, a landing divide a página com o CSS do site. Por isso, aqui:
//   - toda regra ganha ".homio-stay" na frente: nada nosso vale fora da landing;
//   - :root, html e body viram a própria .homio-stay;
//   - a entrada do topo não espera a classe "pronto" (a letra já está carregada);
//   - rem vira px: no site o rem vale 14 px, e aqui, 16;
//   - os quadros-chave ganham "hst-" no nome, para não trocar com os do site;
//   - os arquivos de assets/ (a letra do grifo, as imagens) passam a ser pedidos
//     em /homio-stay/, onde o pacote os deixa;
//   - o texto sai compacto (sem comentários, uma regra por linha), porque vai
//     inteiro dentro do HTML. Os comentários estão nas folhas daqui.

const path = require('path');
const postcss = require('postcss');
const seletores = require('postcss-selector-parser');

const CLASSE = 'homio-stay';
const CAIXA = `.${CLASSE}`;
const PREFIXO = 'hst-';

const ABERTURA = `/* HOMIO STAY: os estilos da landing.
   Gerado de tema/, css/, interface/ e celular/ do repositório landing-aura-for-stay por scripts/site-novo/gerar.cjs.
   As explicações de cada parte estão lá. Tudo vale só dentro de ${CAIXA}. */`;

// O que só existe por causa do site da Homio
const DO_SITE = `
/* ─── Dentro do site da Homio ─── */
/* A caixa da landing: letra de 16 px (a do site é 14) e camadas próprias. O
   voltar ao topo (z-index 40) fica sempre abaixo do menu do site */
${CAIXA} { position: relative; z-index: 0; isolation: isolate; font-size: 16px; }
/* Desfaz o que o site pede para todo p, h1, h2 e h3 (o peso 500 dos parágrafos é o
   mesmo aqui e lá). O :where não pesa: qualquer regra da landing continua ganhando destas */
:where(${CAIXA}) p { line-height: inherit; }
:where(${CAIXA}) :is(h1, h2, h3) { font-weight: 700; line-height: inherit; letter-spacing: inherit; }
`;

const NO_FIM = `
/* ─── Por cima das regras do site ─── */
/* O brilho do fundo acompanha a tela só dentro da landing. O trilho tem a altura
   dela: preso na tela (fixed), o brilho acenderia por cima do rodapé do site */
${CAIXA} .fundo-trilho { position: absolute; inset: 0; pointer-events: none; }
${CAIXA} .fundo-brilho { position: sticky; inset: 0 auto auto; height: 100vh; }
/* O site desenha o contorno do foco com !important */
${CAIXA} [tabindex="-1"]:focus { outline: none !important; }
${CAIXA} .fichas-janela:focus-visible { outline-offset: -2px !important; }
/* O controle da diária mostra o foco no botão dele (::-webkit-slider-thumb). Sem
   isto, a regra do site desenha outro contorno, em volta do controle inteiro */
${CAIXA} .conta__faixa:focus-visible { outline: none !important; }
/* Só no instante em que o JavaScript assume a página pronta (HomioStayPage.tsx) */
${CAIXA}.ligando *,
${CAIXA}.ligando *::before,
${CAIXA}.ligando *::after { transition: none !important; }
`;

// Não vão para o site, por serem só da página avulsa: a seleção de texto e o
// rodapé (lá são os dele), a prévia do cabeçalho da Homio (que nem está nestas
// folhas: fica aqui para o caso de uma regra dela escapar para cá) e a espera pela
// classe "pronto", que o chegada.js põe
const FORA = /::selection|\.rodape|\.cabecalho|\.gaveta|\.js:not\(\.pronto\)/;

function escopo(seletor) {
  return seletores((raiz) => {
    raiz.each((sel) => {
      const primeiro = sel.first;
      const texto = String(primeiro).trim();
      const resto = () => sel.nodes.slice(1);
      const proximo = sel.nodes[1];

      if (texto === ':root' || texto === 'body') {
        primeiro.replaceWith(seletores.className({ value: CLASSE }));
        return;
      }
      if (texto === 'html') { // html:not(.js) X
        primeiro.replaceWith(seletores.className({ value: CLASSE }));
        return;
      }
      if (texto === '.js' || texto === '.pronto') {
        if (!proximo || proximo.type !== 'combinator') throw new Error(`Seletor que não sei converter: ${sel}`);
        // A entrada do topo e a luz do fundo são só CSS: valem desde o primeiro quadro
        const sempre = texto === '.pronto' || /^\s*\.fundo-brilho/.test(resto().slice(1).join(''));
        const caixa = seletores.className({ value: CLASSE });
        primeiro.replaceWith(caixa);
        if (!sempre) sel.insertAfter(caixa, seletores.className({ value: 'js' }));
        return;
      }
      sel.prepend(seletores.combinator({ value: ' ' }));
      sel.prepend(seletores.className({ value: CLASSE }));
      sel.nodes[2].spaces.before = '';
    });
  }).processSync(seletor, { lossless: true }).replace(/\s*\n\s*/g, ' ').trim();
}

function umaLinha(texto) {
  return texto.replace(/\s*\n\s*/g, ' ').trim();
}

function escrever(nos, recuo = '') {
  let saida = '';
  for (const no of nos) {
    if (no.type === 'comment') {
      // Só o título de cada parte: "─── Botões ───"
      const titulo = no.text.match(/^\s*([─═]{3})\s+(.+?)\s+[─═]{3}/);
      if (titulo && !recuo) saida += `\n/* ─── ${titulo[2].replace(' em tema/tema.css,', ' no começo,')} ─── */\n`;
    } else if (no.type === 'decl') {
      saida += `${recuo}${no.prop}: ${umaLinha(no.value)}${no.important ? ' !important' : ''};\n`;
    } else if (no.type === 'rule') {
      const decls = no.nodes.filter((n) => n.type === 'decl')
        .map((d) => `${d.prop}: ${umaLinha(d.value)}${d.important ? ' !important' : ''};`).join(' ');
      if (no.nodes.some((n) => n.type === 'rule')) throw new Error(`Regra dentro de regra: ${no.selector}`);
      saida += `${recuo}${no.selectors.map(umaLinha).join(`,\n${recuo}`)} { ${decls} }\n`;
    } else if (no.type === 'atrule') {
      const abre = `${recuo}@${no.name} ${umaLinha(no.params)}`.trimEnd();
      if (!no.nodes) saida += `${abre};\n`;
      else if (no.nodes.every((n) => n.type === 'decl' || n.type === 'comment')) saida += `${abre} { ${no.nodes.filter((n) => n.type === 'decl').map((d) => `${d.prop}: ${umaLinha(d.value)};`).join(' ')} }\n`;
      else saida += `${abre} {\n${escrever(no.nodes, recuo + '  ')}${recuo}}\n`;
    }
  }
  return saida;
}

/**
 * folhas:  [{ nome: 'css/style.css', texto }], na ordem em que a página as carrega
 *          (tema, as de css/, interface, celular).
 * publico: (caminho em assets/, quem pede) → endereço no site; quem chama copia o
 *          arquivo para public/.
 */
function converter(folhas, { publico }) {
  const raiz = postcss.root();
  for (const { nome, texto } of folhas) {
    const folha = postcss.parse(texto, { from: nome });
    folha.walkAtRules('keyframes', (r) => { r.daFolha = nome; });
    // Os endereços valem a partir da pasta de cada folha: resolve antes de juntar
    folha.walkDecls((d) => {
      if (!/url\(/i.test(d.value)) return;
      const lugar = `${nome}, linha ${d.source.start.line}`;
      d.value = d.value.replace(/url\(\s*(['"]?)([^'")]*)\1\s*\)/gi, (_, aspas, endereco) => {
        const daqui = path.posix.normalize(path.posix.join(path.posix.dirname(nome), endereco));
        if (/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(endereco) || !daqui.startsWith('assets/')) {
          throw new Error(`${lugar}: url(${endereco}) não é de assets/: o pacote não tem como levar.`);
        }
        return `url('${publico(daqui, lugar)}')`;
      });
    });
    raiz.append(folha.nodes);
  }

  // Dois com o mesmo nome no mesmo lugar: o segundo apaga o primeiro sem avisar.
  // (Dentro de um @media, redefinir um de fora é de propósito e passa.)
  const nomes = new Set();
  const vistos = new Set();
  raiz.walkAtRules('keyframes', (r) => {
    const lugar = `${r.parent.type === 'atrule' ? `@${r.parent.name} ${r.parent.params}` : ''}|${r.params}`;
    if (vistos.has(lugar)) throw new Error(`Dois @keyframes com o nome "${r.params}" (o segundo em ${r.daFolha}, linha ${r.source.start.line}): um apaga o outro. Dar nomes próprios.`);
    vistos.add(lugar);
    nomes.add(r.params);
    r.params = PREFIXO + r.params;
  });
  const animacao = nomes.size ? new RegExp(`(^|[\\s,])(${[...nomes].join('|')})(?=$|[\\s,])`, 'g') : null;

  raiz.walkRules((regra) => {
    if (regra.parent.type === 'atrule' && regra.parent.name === 'keyframes') return;
    const ficam = regra.selectors.filter((s) => !FORA.test(s));
    // A rolagem suave do navegador, sem JS, é do <html>: no site, quem decide é ele
    if (!ficam.length || (regra.selector === 'html:not(.js)')) { regra.remove(); return; }
    regra.selectors = ficam.flatMap((s) => {
      const novo = escopo(s);
      // "*" também alcançava o html: a caixa entra junto
      return s === '*' ? [CAIXA, novo] : [novo];
    });
  });

  raiz.walkDecls((d) => {
    d.value = d.value.replace(/(-?\d*\.?\d+)rem\b/g, (_, n) => `${Number((n * 16).toFixed(3))}px`);
    if (animacao && /^animation(-name)?$/.test(d.prop)) d.value = d.value.replace(animacao, `$1${PREFIXO}$2`);
    if (d.value.includes('../')) throw new Error(`Endereço que não vai no pacote: ${d}`);
  });

  // Blocos que ficaram vazios (os :hover do rodapé)
  raiz.walkAtRules((r) => { if (r.nodes && !r.nodes.some((n) => n.type !== 'comment')) r.remove(); });

  const texto = ABERTURA + '\n' + DO_SITE + escrever(raiz.nodes) + NO_FIM;

  // Última conferência: nenhuma regra escapa da caixa, e nenhum rem sobrou
  const pronto = postcss.parse(texto);
  const comeco = new RegExp(`^(\\.${CLASSE}(?![\\w-])|:where\\(\\.${CLASSE}\\) )`);
  pronto.walkRules((regra) => {
    if (regra.parent.type === 'atrule' && regra.parent.name === 'keyframes') return;
    regra.selectors.forEach((s) => {
      if (!comeco.test(s)) throw new Error(`Regra fora da landing: ${s}`);
    });
  });
  pronto.walkDecls((d) => {
    if (/\drem\b/.test(d.value)) throw new Error(`Sobrou rem: ${d}`);
  });
  return texto;
}

module.exports = { converter, CAIXA, CLASSE, PREFIXO };
