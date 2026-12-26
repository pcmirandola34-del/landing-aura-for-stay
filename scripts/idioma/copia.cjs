// Faz uma cópia da página em que o index.html é o INGLÊS, para as ferramentas de
// layout olharem o texto em inglês (elas abrem sempre o index.html da pasta).
//
//   node scripts/idioma/copia.cjs
//   node scripts/varrer/varrer.cjs --pasta <a pasta que ele disse>
//   node scripts/sonda/sonda3.cjs larguras --pasta <a pasta que ele disse>
//
// POR QUE. O inglês tem outro comprimento: um rótulo que cabe em português pode
// transbordar em inglês. O varrer.cjs e o sonda3.cjs medem isso, mas só no
// index.html. A cópia vai para a pasta temporária do sistema (homio-stay-ingles),
// fora do projeto e do OneDrive, e é regravada por cima a cada vez. Os relatórios
// e as fotos dessas rodadas saem na .tmp da cópia, e não na do projeto.
//
// O conferir.cjs NÃO serve nela: ele confere os textos em português.

const fs = require('fs');
const os = require('os');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..');
const COPIA = path.join(os.tmpdir(), 'homio-stay-ingles');
const PASTAS = ['assets', 'css', 'tema', 'interface', 'celular', 'cabecalho-homio'];

const origem = path.join(RAIZ, 'en', 'index.html');
if (!fs.existsSync(origem)) { console.error('en/index.html não existe. Rodar antes: node scripts/idioma/ingles.cjs'); process.exit(1); }

fs.mkdirSync(COPIA, { recursive: true });
for (const pasta of PASTAS) fs.cpSync(path.join(RAIZ, pasta), path.join(COPIA, pasta), { recursive: true, force: true });

// A página em inglês mora uma pasta abaixo e por isso busca os arquivos em "../":
// na cópia ela é a da raiz
const pagina = fs.readFileSync(origem, 'utf8')
  .replace(/(\s(?:src|href)=")\.\.\//g, '$1')
  .replace(/(\ssrcset=")([^"]+)"/g, (tudo, abre, valor) => `${abre}${valor.replace(/(^|,\s*)\.\.\//g, '$1')}"`);
fs.writeFileSync(path.join(COPIA, 'index.html'), pagina);

console.log(COPIA.replace(/\\/g, '/'));
