// Gera a página em inglês (en/index.html) a partir do index.html.
//
//   node scripts/idioma/ingles.cjs              grava en/index.html
//   node scripts/idioma/ingles.cjs --conferir   só diz se ela está em dia (saída 1 se não)
//   node scripts/idioma/ingles.cjs --pasta C:/Temp/copia   outra cópia da página (ver scripts/chrome.cjs)
//
// POR QUE EXISTE. O botão de idioma do cabeçalho troca o idioma DESTA página: do
// index.html vai para en/index.html, e de lá volta. Ele não leva ao site da Homio.
// A página em inglês é um arquivo pronto, e não uma troca de texto por JavaScript:
// abre sem JavaScript, o sistema de interface liga do zero já com o texto certo
// (os números da conta, por exemplo, saem com vírgula de milhar) e é o mesmo
// arranjo do site da Homio, onde a landing mora em /stay e /en/stay.
//
// DE ONDE VEM O INGLÊS.
//   - As seções: scripts/site-novo/textos.cjs, o MESMO dicionário do pacote do site.
//     Vale também para imagem que muda com o idioma (a tela do financeiro): o src e
//     o srcset dela estão no dicionário, com o arquivo do inglês.
//     Este arquivo anda a página como o gerador do pacote anda (html.cjs): um texto
//     com uma linha só no dicionário vale para todas as vezes em que aparece na
//     seção; com várias linhas (o "S" de segunda, de sexta e de sábado), cada vez
//     usa a sua, na ordem da página.
//   - O que só existe na página avulsa (o <head>, a réplica do cabeçalho, o rodapé):
//     scripts/idioma/avulsa.cjs.
// Texto do index.html sem inglês em nenhum dos dois: o programa para e diz qual.
//
// O QUE MAIS MUDA NA CÓPIA. lang="en"; os endereços de arquivo ganham "../" (ela mora
// uma pasta abaixo); os links para o site da Homio vão para a versão /en de lá; e o
// botão de idioma mostra "PT" e volta para ../index.html.
//
// en/index.html é GERADO: não se edita à mão. Mudou o index.html, o dicionário ou um
// desenho de ficha: rodar de novo. Precisa, uma vez: npm install --prefix scripts/site-novo

const fs = require('fs');
const path = require('path');
// RAIZ é a pasta da página: a do projeto, ou a cópia pedida com --pasta (ver scripts/chrome.cjs)
const { RAIZ, PROJETO } = require('../chrome.cjs');

const ORIGEM = path.join(RAIZ, 'index.html');
const DESTINO = path.join(RAIZ, 'en', 'index.html');

let parse5;
try { parse5 = require(path.join(PROJETO, 'scripts', 'site-novo', 'node_modules', 'parse5')); }
catch (e) { console.error('Falta o parse5. Rodar: npm install --prefix scripts/site-novo'); process.exit(1); }

const TEXTOS = require('../site-novo/textos.cjs');
const AVULSA = require('./avulsa.cjs');

// Os blocos de textos.cjs e onde cada um começa na página: os mesmos de COMPONENTES,
// em scripts/site-novo/gerar.cjs. Bloco novo lá: pôr aqui também (o programa avisa)
const SECOES = {
  Topo: '#topo', Plataforma: '#plataforma', Reservas: '#reservas', Depoimento: '#depoimento',
  ParaQuem: '#para-quem', Ferramentas: '#resultados', Planos: '#planos', Duvidas: '#duvidas',
  Agendar: '#agendar', VoltarAoTopo: '.topo',
};

// Iguais aos de scripts/site-novo/html.cjs: o que é texto para gente num atributo, e
// o que é igual nos dois idiomas (número inteiro solto, sinal sem letra)
const TRADUZIDOS = new Set(['aria-label', 'aria-description', 'aria-valuetext', 'aria-placeholder', 'aria-roledescription', 'title', 'placeholder', 'alt']);
const LITERAL = /^\d+$/;
const SEM_TEXTO = new Set(['script', 'style', 'noscript', 'template']);
// As pastas da página: na cópia, que mora em en/, o endereço delas ganha "../"
const PASTAS = '(?:assets|css|tema|interface|celular|cabecalho-homio)/';

const atributo = (no, nome) => (no.attrs || []).find((a) => a.name === nome)?.value;
const classes = (no) => (atributo(no, 'class') || '').split(/\s+/);
const noTexto = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const noAtributo = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function procurar(no, teste) {
  for (const filho of no.childNodes || []) {
    if (filho.attrs && teste(filho)) return filho;
    const achado = procurar(filho, teste);
    if (achado) return achado;
  }
  return null;
}

// Quem traduz dentro de uma seção: as linhas [chave, português, inglês] dela
function daSecao(nome) {
  const ingles = new Map();
  for (const [, pt, en] of TEXTOS[nome].textos) ingles.set(pt, [...(ingles.get(pt) || []), en]);
  const vezes = new Map();
  return {
    nome,
    conhece: (texto) => ingles.has(texto),
    traduzir(texto) {
      const lista = ingles.get(texto);
      if (!lista) return null;
      const vez = vezes.get(texto) || 0;
      vezes.set(texto, vez + 1);
      if (lista.length > 1 && vez >= lista.length) return null;
      return lista[lista.length > 1 ? vez : 0];
    },
  };
}

// E fora delas: o dicionário da página avulsa
const daAvulsa = {
  nome: 'página avulsa (scripts/idioma/avulsa.cjs)',
  conhece: (texto) => Object.prototype.hasOwnProperty.call(AVULSA.textos, texto),
  traduzir: (texto) => (Object.prototype.hasOwnProperty.call(AVULSA.textos, texto) ? AVULSA.textos[texto] : null),
};

function gerar() {
  const pagina = fs.readFileSync(ORIGEM, 'utf8').replace(/\r\n/g, '\n');
  const documento = parse5.parse(pagina, { sourceCodeLocationInfo: true });

  for (const nome of Object.keys(TEXTOS)) {
    if (!SECOES[nome]) throw new Error(`textos.cjs tem o bloco ${nome}, que o ingles.cjs não conhece: dizer em SECOES onde ele começa.`);
  }
  // A raiz de cada seção, achada como o gerador do pacote acha: o primeiro elemento com o id ou a classe
  const raizes = new Map();
  for (const [nome, seletor] of Object.entries(SECOES)) {
    const alvo = seletor.slice(1);
    const no = procurar(documento, (n) => (seletor[0] === '#' ? atributo(n, 'id') === alvo : classes(n).includes(alvo)));
    if (!no) throw new Error(`Não achei ${seletor} no index.html.`);
    raizes.set(no, daSecao(nome));
  }

  const trocas = []; // [começo, fim, texto novo], em posições do index.html
  const problemas = [];
  const falta = (quem, texto, linha) => problemas.push(`linha ${linha} do index.html: "${texto}" não tem inglês em ${quem.nome === daAvulsa.nome ? quem.nome : `textos.cjs (bloco ${quem.nome})`}`);

  function andar(no, quem) {
    if (raizes.has(no)) quem = raizes.get(no);
    const lugar = no.sourceCodeLocation;

    for (const { name, value } of no.attrs || []) {
      const zap = quem !== daAvulsa && name === 'href' && value.startsWith('https://wa.me/'); // a mensagem pronta muda com o idioma
      const meta = no.tagName === 'meta' && name === 'content' && AVULSA.metas.includes(atributo(no, 'name') || atributo(no, 'property'));
      // Imagem que muda com o idioma: o endereço dela (src ou srcset) está no dicionário
      const imagem = (name === 'src' || name === 'srcset') && quem.conhece(value);
      if (!zap && !meta && !imagem && !(TRADUZIDOS.has(name) && value)) continue;
      const ingles = quem.traduzir(value);
      if (ingles === null) { falta(quem, value, lugar.startLine); continue; }
      const onde = lugar.attrs[name];
      trocas.push([onde.startOffset, onde.endOffset, `${name}="${noAtributo(ingles)}"`]);
    }

    if (SEM_TEXTO.has(no.tagName)) return;
    for (const filho of no.childNodes || []) {
      if (filho.nodeName === '#comment') continue;
      if (filho.nodeName !== '#text') { andar(filho, quem); continue; }
      const texto = filho.value.trim().replace(/[ \t\r\n]+/g, ' ');
      if (!texto) continue;
      if (!quem.conhece(texto) && (LITERAL.test(texto) || !/[\p{L}\p{N}\p{Sc}]/u.test(texto))) continue;
      const ingles = quem.traduzir(texto);
      if (ingles === null) { falta(quem, texto, filho.sourceCodeLocation.startLine); continue; }
      // Troca só o miolo: os espaços e as quebras de antes e de depois ficam como estão
      const { startOffset, endOffset } = filho.sourceCodeLocation;
      const cru = pagina.slice(startOffset, endOffset);
      const antes = cru.match(/^[ \t\r\n]*/)[0].length;
      const depois = cru.match(/[ \t\r\n]*$/)[0].length;
      trocas.push([startOffset + antes, endOffset - depois, noTexto(ingles)]);
    }
  }
  andar(documento, daAvulsa);

  if (problemas.length) throw new Error(`Falta inglês para ${problemas.length} texto(s):\n  ${problemas.join('\n  ')}`);

  let saida = pagina;
  for (const [a, b, novo] of trocas.sort((x, y) => y[0] - x[0])) saida = saida.slice(0, a) + novo + saida.slice(b);

  // Uma troca que tem de acontecer um número certo de vezes: se a página mudou e ela
  // deixou de valer, é melhor parar do que gravar uma cópia meio em português
  const trocar = (de, para, quantas, oQue) => {
    const achadas = saida.match(de) || [];
    if (quantas !== null ? achadas.length !== quantas : !achadas.length) throw new Error(`Esperava ${quantas ?? 'ao menos 1'} vez(es) de ${oQue} no index.html, achei ${achadas.length}.`);
    saida = saida.replace(de, para);
  };

  trocar(/<html lang="pt-BR"/g, '<html lang="en"', 1, 'lang="pt-BR" no <html>');
  trocar(/(property="og:locale" content=")pt_BR"/g, '$1en_US"', 1, 'og:locale');
  // O botão de idioma (o da barra e o do menu do celular): daqui, volta para o português
  trocar(/href="en\/index\.html"([^>]*?)hreflang="en"/g, 'href="../index.html"$1hreflang="pt-BR"', 2, 'botão de idioma (href="en/index.html" … hreflang="en")');
  // Os arquivos da página, vistos de dentro de en/
  trocar(new RegExp(`(\\s(?:src|href)=")(${PASTAS})`, 'g'), '$1../$2', null, 'endereço de arquivo da página');
  saida = saida.replace(/(\ssrcset=")([^"]+)"/g, (tudo, abre, valor) => `${abre}${valor.split(',').map((p) => p.trim().replace(new RegExp(`^(${PASTAS})`), '../$1')).join(', ')}"`);
  // O site da Homio, na versão em inglês de lá (o app, o WhatsApp e o checkout são os mesmos)
  trocar(/href="https:\/\/www\.homio\.com\.br\/(?!en(?:\/|"))([^"]*)"/g, (tudo, resto) => `href="https://www.homio.com.br/en${resto ? '/' + resto : ''}"`, null, 'link para o site da Homio');
  trocar(/<!DOCTYPE html>\n/, '<!DOCTYPE html>\n<!-- GERADO do index.html por scripts/idioma/ingles.cjs: não editar à mão. -->\n', 1, '<!DOCTYPE html>');

  const sobrou = saida.match(new RegExp(`\\s(?:src|href)="${PASTAS}[^"]*"`));
  if (sobrou) throw new Error(`Sobrou endereço sem "../" na cópia: ${sobrou[0].trim()}`);
  return { saida, textos: trocas.length };
}

const { saida, textos } = (() => {
  try { return gerar(); } catch (e) { console.error(e.message); process.exit(1); }
})();

const atual = fs.existsSync(DESTINO) ? fs.readFileSync(DESTINO, 'utf8').replace(/\r\n/g, '\n') : null;
if (process.argv.includes('--conferir')) {
  if (atual === saida) { console.log('Página em inglês em dia.'); process.exit(0); }
  console.log(atual === null ? 'en/index.html não existe. Rodar: node scripts/idioma/ingles.cjs' : 'en/index.html está atrás do index.html ou do dicionário. Rodar: node scripts/idioma/ingles.cjs');
  process.exit(1);
}
fs.mkdirSync(path.dirname(DESTINO), { recursive: true });
fs.writeFileSync(DESTINO, saida);
console.log(`en/index.html ${atual === saida ? 'já estava em dia' : 'gravado'}: ${textos} textos em inglês.`);
