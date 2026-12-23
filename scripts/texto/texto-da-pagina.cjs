// Despeja o texto visível da página da Homio Stay (index.html), uma linha por
// bloco, para ler a página como texto corrido, contar palavras e achar frases
// que se repetem. Não abre o Chrome: lê o arquivo.
//
// Como rodar (de qualquer pasta):
//   node scripts/texto/texto-da-pagina.cjs            escreve em .tmp/texto-da-pagina.txt e mostra o resumo
//   node scripts/texto/texto-da-pagina.cjs --stdout   imprime o texto na tela, sem gravar
//   node scripts/texto/texto-da-pagina.cjs --pasta C:/Temp/copia
//                                                     outra cópia da página (ver scripts/chrome.cjs)
//
// Marcas na saída: [TARJA] é o rótulo pequeno em cima de um título, [H1] a [H3]
// são os títulos, "=== SEÇÃO #id ===" separa as seções; o que vem antes da
// primeira seção é o cabeçalho e o menu, e o rodapé fica junto da última.
// Os desenhos (SVG), o <head> e os comentários do HTML ficam de fora; o texto dos
// enfeites em HTML com aria-hidden (rótulos do mapa de reservas, por exemplo)
// entra, porque está na tela.
// O resumo conta palavras por seção, lista os rótulos (tarjas) e avisa de duas
// coisas que o texto da página não pode ter: travessão e o nome antigo do produto
// fora da nota que explica a troca de nome. Com travessão no texto, sai com código 1.
const fs = require('fs');
const path = require('path');

// Só a pasta da página vem de scripts/chrome.cjs (que entende o --pasta); o Chrome não é aberto
const { RAIZ } = require('../chrome.cjs');
const ENTIDADES = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&times;': '×', '&middot;': '·', '&rarr;': '→', '&larr;': '←' };

let h = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
// Só o corpo: o título da aba e as descrições do <head> não são texto da página
h = h.replace(/^[\s\S]*?<body[^>]*>/, '').replace(/<\/body>[\s\S]*$/, '');
h = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '')
  .replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
  .replace(/<template[\s\S]*?<\/template>/g, '');
h = h.replace(/<p class="tarja[^"]*"[^>]*>/g, '\n[TARJA] ')
  .replace(/<h([1-3])[^>]*>/g, (m, n) => `\n[H${n}] `)
  .replace(/<section[^>]*\bid="([^"]+)"[^>]*>/g, '\n\n=== SEÇÃO #$1 ===\n')
  // Cada bloco vira uma linha; o que é pedaço de frase (span, strong, em) vira espaço
  .replace(/<\/?(p|li|div|ul|ol|dl|dt|dd|summary|button|a|label|output|blockquote|figcaption|h[1-6]|span|strong|em|b|i|section|header|nav|footer|main|details|figure|input)\b[^>]*>/g,
    (m) => (/^<\/?(li|p|summary|div|button|a|dt|dd|label|output|blockquote|figcaption|h[1-6])\b/.test(m) ? '\n' : ' '))
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z]+;|&#39;/g, (e) => (e in ENTIDADES ? ENTIDADES[e] : e))
  .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(Number(n)));
const linhas = h.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
const texto = linhas.join('\n') + '\n';

if (process.argv.includes('--stdout')) {
  process.stdout.write(texto);
} else {
  const pasta = path.join(RAIZ, '.tmp');
  fs.mkdirSync(pasta, { recursive: true });
  fs.writeFileSync(path.join(pasta, 'texto-da-pagina.txt'), texto);
  // Palavra é o que tem letra ou número: as marcas ([H2], ===) e a pontuação solta não contam
  const palavras = (s) => (s.replace(/^\[(TARJA|H\d)\]|^=== SEÇÃO #\S+ ===$/gm, ' ').match(/\S*[\p{L}\p{N}]\S*/gu) || []).length;
  console.log(`Gravado em .tmp/texto-da-pagina.txt: ${linhas.length} linhas, ${palavras(texto)} palavras`);
  const secoes = texto.split(/^=== SEÇÃO #/m);
  console.log(`  ${'(antes das seções)'.padEnd(19)} ${String(palavras(secoes[0])).padStart(4)} palavras (cabeçalho e menu)`);
  secoes.slice(1).forEach((s) => console.log(`  ${('#' + s.split(' ')[0]).padEnd(19)} ${String(palavras(s.replace(/^\S+ ===/, ''))).padStart(4)} palavras`));
  console.log(`Rótulos (tarjas): ${linhas.filter((l) => l.startsWith('[TARJA]')).map((l) => l.slice(8)).join(' | ') || 'nenhum'}`);
  const repetidas = Object.entries(linhas.filter((l) => l.split(' ').length >= 5).reduce((c, l) => { c[l] = (c[l] || 0) + 1; return c; }, {})).filter(([, n]) => n > 1);
  console.log(`Linhas de 5 palavras ou mais que se repetem: ${repetidas.length ? repetidas.map(([l, n]) => `${n}x "${l.slice(0, 60)}"`).join('; ') : 'nenhuma'}`);
  const travessoes = linhas.filter((l) => /[\u2014\u2013]/.test(l));
  // O trecho em volta do travessão, e não o começo da linha: é o que se procura no index.html
  const emVolta = (l) => { const i = l.search(/[\u2014\u2013]/); return `"${l.slice(Math.max(0, i - 30), i + 22)}"`; };
  console.log(`Travessões no texto: ${travessoes.length ? 'ACHEI em ' + travessoes.length + ' linha(s): ' + travessoes.map(emVolta).join('; ') : 'nenhum'}`);
  if (travessoes.length) process.exitCode = 1;
  const aura = linhas.filter((l) => /\bAura\b/.test(l));
  console.log(`"Aura" (o nome antigo) aparece em ${aura.length} linha(s)${aura.length ? ': ' + aura.map((l) => `"${l.slice(0, 70)}"`).join('; ') : ''}`);
}
