// Monta o index.html a partir das partes de html/ e liga as folhas de css/.
//
//   node scripts/montar.cjs
//
// FERRAMENTA DA CONSTRUÇÃO. Enquanto a página é feita por várias mãos ao mesmo
// tempo, cada seção mora num arquivo de html/ e num de css/, para ninguém pisar
// no trabalho do outro. Este programa junta tudo: as partes de html/ em ordem de
// nome, e um <link> por folha de css/ (as "NN-nome.css", depois a
// 95-responsivo.css, depois as "NN-nome.resp.css").
//
// Quando a página fecha, o index.html e o css/style.css passam a ser a fonte e
// este arquivo, com as pastas html/ e as partes de css/, some do repositório.

const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const ler = (nome) => fs.readFileSync(path.join(RAIZ, nome), 'utf8').replace(/\r\n/g, '\n');

const partes = fs.readdirSync(path.join(RAIZ, 'html')).filter((f) => f.endsWith('.html')).sort();
const folhas = fs.readdirSync(path.join(RAIZ, 'css')).filter((f) => /^\d\d-.*\.css$/.test(f)).sort();
const principais = folhas.filter((f) => !f.endsWith('.resp.css') && f !== '95-responsivo.css');
const ajustes = folhas.filter((f) => f.endsWith('.resp.css'));
const ordem = [...principais, '95-responsivo.css', ...ajustes];

const links = ordem.map((f) => `  <link rel="stylesheet" href="css/${f}" />`).join('\n');
const pagina = partes.map((f) => ler(`html/${f}`)).join('').replace('<!--CSS-->', links);

fs.writeFileSync(path.join(RAIZ, 'index.html'), pagina);
console.log(`index.html montado: ${partes.length} partes de html/, ${ordem.length} folhas de css/.`);
