// Dos arquivos de interface/ para módulos do site da Homio. Usado pelo gerar.cjs.
//
// O código não muda: só a primeira e a última linha de cada arquivo (ver o começo
// do interface/nucleo.js) e, no núcleo, a raiz, que aqui é o <html> e lá é a caixa
// da landing. Quem liga e desliga todos é o moldes/index.js.

const ABRE = "(() => {\n  'use strict';\n\n  const H = window.Homio;\n";
const ABRE_NUCLEO = "(() => {\n  'use strict';\n\n  const H = (window.Homio = { raiz: document.documentElement });\n";
const FECHA = '})();\n';

// Lá as folhas de estilo são uma só, e o chegada.js não existe (é da página
// avulsa): os comentários acompanham, para não citar arquivo que ninguém acha.
const FOLHA = /(css|tema|interface|celular)\/[\w.-]+\.css/;
const COMENTARIOS = [
  [/ \(Recarregar\n\/\/ e voltar pelo navegador são com o chegada\.js\.\)/, ''],
  [/ver \.pronto em\n\/\/ css\/[\w.-]+\.css e o chegada\.js\./, 'ver estilo.css.'],
  [new RegExp(FOLHA.source, 'g'), 'estilo.css'],
];

function converter(nome, fonte) {
  const texto = fonte.replace(/\r\n/g, '\n').trimEnd() + '\n';
  const nucleo = nome === 'nucleo';
  const abre = nucleo ? ABRE_NUCLEO : ABRE;
  const partes = texto.split(abre);
  if (partes.length !== 2 || !texto.endsWith(FECHA)) {
    throw new Error(`interface/${nome}.js não começa e termina como os outros (ver interface/nucleo.js).`);
  }
  const [comentario, corpo] = partes;
  const miolo = corpo.slice(0, -FECHA.length);
  const saida = nucleo
    ? `${comentario}export default function nucleo(raiz) {\n  const H = { raiz };\n${miolo}\n  return H;\n}\n`
    : `${comentario}export default function ${nome}(H) {\n${miolo.replace(/^\n/, '')}}\n`;
  // Só o código conta: os comentários podem falar da página avulsa
  const codigo = miolo.replace(/^\s*\/\/.*$/gm, '');
  if (/window\.[Hh]omio/.test(codigo)) throw new Error(`interface/${nome}.js ainda usa uma variável global.`);
  // No site, document é a página inteira, com o menu e o rodapé dele: os elementos
  // da landing se acham com H.achar e H.acharTodos
  if (/document\.(querySelector(All)?|getElementById|getElementsBy\w+)\(/.test(codigo) && !nucleo) {
    throw new Error(`interface/${nome}.js procura elementos em document: usar H.achar, H.acharTodos ou H.porId.`);
  }
  const pronto = COMENTARIOS.reduce((t, [de, para]) => t.replace(de, para), saida);
  // O nucleo.js explica as duas moradas e pode citar o chegada.js
  if (FOLHA.test(pronto) || (!nucleo && pronto.includes('chegada.js'))) {
    throw new Error(`interface/${nome}.js: comentário cita um arquivo que não vai para o site (ver COMENTARIOS).`);
  }
  return `// Gerado de interface/${nome}.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).\n//\n${pronto}`;
}

module.exports = { converter };
