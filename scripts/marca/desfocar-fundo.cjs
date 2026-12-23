// Desfoca o fundo de um retrato, como a câmera faz no modo retrato. A pessoa não muda.
//
// Serve para a foto de quem dá um depoimento quando o fundo distrai: com a foto
// pequena na página, um fundo cheio de coisas parece montagem. O contorno da
// pessoa é dado à mão, em pixels da foto de entrada; fora dele a foto é desfocada sem
// levar as cores da pessoa (senão o cabelo vira uma sombra em volta da cabeça).
// Hoje a página não usa foto de pessoa: a ferramenta fica pronta para quando usar.
//
// Como rodar (da raiz do projeto; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/marca/desfocar-fundo.cjs <entrada> <saida.png> <desfoque em px> "<x,y x,y ...>"
// A saída tem o tamanho da entrada; depois, cortar e reduzir com o reduzir-foto.cjs.
// Os dois comandos, em sequência (o contorno vai de ponto em ponto, em volta da pessoa):
//   node scripts/marca/desfocar-fundo.cjs foto.jpg .tmp/marca/retrato.png 26 "114,506 114,430 162,404 210,372 203,282 192,194 234,142 314,118 390,140 439,198 432,286 420,354 486,394 538,412 538,506"
//   node scripts/marca/reduzir-foto.cjs .tmp/marca/retrato.png .tmp/marca/retrato.webp 360 0.84 --corte=120,86,404,404

const fs = require('fs');
const path = require('path');
// O Chrome é o de scripts/chrome.cjs (o caminho dele mora só lá)
const { abrir } = require('../chrome.cjs');

const BORDA = 2.5; // a borda do contorno é macia, em px da foto

(async () => {
  const [entrada, saida, desfoqueTexto, contornoTexto] = process.argv.slice(2);
  const desfoque = Number(desfoqueTexto);
  const contorno = (contornoTexto || '').trim().split(/\s+/).map((p) => p.split(',').map(Number));
  if (!entrada || !saida || !(desfoque > 0) || contorno.length < 3 || contorno.flat().some(Number.isNaN)) {
    console.error('uso: node scripts/marca/desfocar-fundo.cjs <entrada> <saida.png> <desfoque> "<x,y x,y ...>"');
    process.exit(1);
  }
  const tipo = /\.png$/i.test(entrada) ? 'image/png' : /\.webp$/i.test(entrada) ? 'image/webp' : 'image/jpeg';
  const dados = `data:${tipo};base64,${fs.readFileSync(entrada).toString('base64')}`;

  const browser = await abrir();
  const page = await browser.newPage();
  const url = await page.evaluate(async (dados, desfoque, contorno, BORDA) => {
    const img = new Image();
    img.src = dados;
    await img.decode();
    const [l, a] = [img.naturalWidth, img.naturalHeight];
    const tela = () => { const c = document.createElement('canvas'); c.width = l; c.height = a; return c; };
    const pessoa = (folga) => {
      const c = tela();
      const g = c.getContext('2d');
      g.filter = `blur(${BORDA}px)`;
      g.lineJoin = 'round';
      g.beginPath();
      contorno.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fill();
      if (folga) { g.lineWidth = folga * 2; g.stroke(); }
      return c;
    };

    // O fundo, com um buraco no lugar da pessoa (um pouco maior que ela)
    const furado = tela();
    const f = furado.getContext('2d');
    f.drawImage(img, 0, 0);
    f.globalCompositeOperation = 'destination-out';
    f.drawImage(pessoa(8), 0, 0);

    // Desfocado, o buraco se enche com as cores de volta dele; desenhar várias vezes por
    // cima de si mesmo tira a transparência que sobra
    const fundo = tela();
    const g = fundo.getContext('2d');
    g.filter = `blur(${desfoque}px)`;
    g.drawImage(furado, 0, 0);
    g.filter = 'none';
    const copia = tela();
    for (let i = 0; i < 7; i++) {
      const c = copia.getContext('2d');
      c.clearRect(0, 0, l, a);
      c.drawImage(fundo, 0, 0);
      g.drawImage(copia, 0, 0);
    }

    // A pessoa, igual à foto, por cima
    const frente = tela();
    const p = frente.getContext('2d');
    p.drawImage(pessoa(0), 0, 0);
    p.globalCompositeOperation = 'source-in';
    p.drawImage(img, 0, 0);
    g.drawImage(frente, 0, 0);
    return fundo.toDataURL('image/png');
  }, dados, desfoque, contorno, BORDA);
  await browser.close();

  fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
  fs.writeFileSync(saida, Buffer.from(url.split(',')[1], 'base64'));
  console.log(`${saida}: fundo desfocado em ${desfoque} px`);
})().catch((e) => { console.error(e); process.exit(1); });
