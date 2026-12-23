// Fotos das folhas de um PDF, para ver no papel o que a página da Homio Stay
// imprime. Quem desenha é o leitor de PDF do próprio Chrome, uma folha por foto.
// O PDF da impressão sai de: node scripts/varrer/casos.cjs imprimir
// (grava .tmp/varrer/impressao.pdf).
//
// Como rodar (de qualquer pasta; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/sonda/pdf-foto.cjs <arquivo.pdf> [folhas] [largura]
//   node scripts/sonda/pdf-foto.cjs .tmp/varrer/impressao.pdf        todas as folhas
//   node scripts/sonda/pdf-foto.cjs .tmp/varrer/impressao.pdf 3      só as três primeiras
//   node scripts/sonda/pdf-foto.cjs .tmp/varrer/impressao.pdf 0 1200 todas, com 1200 px de largura
// As fotos saem ao lado do PDF, com o mesmo nome e "-p1.png", "-p2.png"...
// A proporção é a do A4 em pé; a borda escura em volta é o fundo do leitor.

const fs = require('fs');
const path = require('path');
const { abrir, esperar: dormir } = require('../chrome.cjs');


const [arquivo, folhasPedidas = '0', larguraPedida = '900'] = process.argv.slice(2);
if (!arquivo || !fs.existsSync(arquivo)) { console.log('Uso: node scripts/sonda/pdf-foto.cjs <arquivo.pdf> [folhas] [largura]'); process.exit(1); }
const pdf = path.resolve(arquivo);
const largura = Number(larguraPedida) || 900;
const altura = Math.round(largura * 297 / 210);

// Quantas folhas o PDF tem: conta os objetos "/Type /Page" (o Chrome grava um por folha)
const total = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length || 1;
const folhas = Number(folhasPedidas) > 0 ? Math.min(Number(folhasPedidas), total) : total;

(async () => {
  const browser = await abrir({ largura, altura });
  try {
    const endereco = 'file:///' + pdf.replace(/\\/g, '/').replace(/ /g, '%20');
    const base = pdf.replace(/\.pdf$/i, '');
    for (let n = 1; n <= folhas; n++) {
      const page = await browser.newPage();
      await page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1 });
      // #page abre na folha pedida; sem barra de ferramentas; a folha ocupa a largura
      await page.goto(`${endereco}#page=${n}&toolbar=0&navpanes=0&view=FitH`, { waitUntil: 'load' });
      await dormir(2500);
      const destino = `${base}-p${n}.png`;
      await page.screenshot({ path: destino });
      console.log(destino);
      await page.close();
    }
    console.log(`${folhas} de ${total} folhas de ${path.basename(pdf)}`);
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
