// Reduz uma foto para a largura de uso na página e grava em WebP (ou JPEG), pelo Chrome.
//
// Para foto de verdade e para captura de tela, como a tela do financeiro que
// aparece na Plataforma: reduz a largura (em etapas de no máximo metade, para não
// serrilhar) e comprime. Só corta se for pedido, com --corte=x,y,largura,altura,
// em pixels da foto de entrada. Para imagem da marca, com fundo transparente,
// use o reduzir-imagem.cjs, que sai em PNG.
//
// Como rodar (da raiz do projeto; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/marca/reduzir-foto.cjs <entrada.jpg|png|webp> <saida.webp|jpg> <largura em px> [qualidade de 0 a 1] [--corte=x,y,l,a]
//   node scripts/marca/reduzir-foto.cjs captura.png assets/telas/financeiro-1200.webp 1200 0.8
//   node scripts/marca/reduzir-foto.cjs captura.png assets/telas/financeiro-720.webp 720 0.78
//   node scripts/marca/reduzir-foto.cjs retrato.jpg .tmp/marca/retrato.webp 360 0.82 --corte=114,82,424,424
//
// A qualidade padrão é 0.72. Mostra o tamanho final e quantos KB tem o arquivo.

const fs = require('fs');
const path = require('path');
// O Chrome é o de scripts/chrome.cjs (o caminho dele mora só lá)
const { abrir } = require('../chrome.cjs');

(async () => {
  const args = process.argv.slice(2);
  const [entrada, saida, larguraTexto, qualidadeTexto] = args.filter((a) => !a.startsWith('--'));
  const pedido = args.find((a) => a.startsWith('--corte='));
  const corte = pedido ? pedido.slice(8).split(',').map(Number) : null;
  const largura = parseInt(larguraTexto, 10);
  const qualidade = parseFloat(qualidadeTexto || '0.72');
  if (!entrada || !saida || !largura || (corte && (corte.length !== 4 || corte.some((n) => !(n >= 0))))) {
    console.error('uso: node scripts/marca/reduzir-foto.cjs <entrada> <saida.webp|jpg> <largura> [qualidade] [--corte=x,y,l,a]');
    process.exit(1);
  }
  const tipoEntrada = /\.png$/i.test(entrada) ? 'image/png' : /\.webp$/i.test(entrada) ? 'image/webp' : 'image/jpeg';
  const tipoSaida = /\.jpe?g$/i.test(saida) ? 'image/jpeg' : 'image/webp';
  const dados = `data:${tipoEntrada};base64,${fs.readFileSync(entrada).toString('base64')}`;

  const browser = await abrir();
  const page = await browser.newPage();
  const resultado = await page.evaluate(async (dados, largura, tipoSaida, qualidade, corte) => {
    const img = new Image();
    img.src = dados;
    await img.decode();

    let atual = document.createElement('canvas');
    const [x, y, l, a] = corte || [0, 0, img.naturalWidth, img.naturalHeight];
    atual.width = l;
    atual.height = a;
    atual.getContext('2d').drawImage(img, -x, -y);
    // Não amplia: foto menor que o pedido sai do tamanho que tem
    const alvo = Math.min(largura, l);
    while (atual.width / 2 > alvo) {
      const prox = document.createElement('canvas');
      prox.width = Math.round(atual.width / 2);
      prox.height = Math.round(atual.height / 2);
      const pg = prox.getContext('2d');
      pg.imageSmoothingQuality = 'high';
      pg.drawImage(atual, 0, 0, prox.width, prox.height);
      atual = prox;
    }
    const fim = document.createElement('canvas');
    fim.width = alvo;
    fim.height = Math.round(atual.height * (alvo / atual.width));
    const fg = fim.getContext('2d');
    fg.imageSmoothingQuality = 'high';
    fg.drawImage(atual, 0, 0, fim.width, fim.height);
    return { url: fim.toDataURL(tipoSaida, qualidade), largura: fim.width, altura: fim.height, de: [img.naturalWidth, img.naturalHeight] };
  }, dados, largura, tipoSaida, qualidade, corte);
  await browser.close();

  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const buf = Buffer.from(resultado.url.split(',')[1], 'base64');
  fs.writeFileSync(saida, buf);
  console.log(`${saida}: ${resultado.largura} × ${resultado.altura} px, ${(buf.length / 1024).toFixed(1)} KB (de ${resultado.de.join(' × ')} px, qualidade ${qualidade})`);
})().catch((e) => { console.error(e); process.exit(1); });
