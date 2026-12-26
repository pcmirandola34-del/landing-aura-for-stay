// Mede peças da página numa ou em várias larguras de tela: a caixa de cada
// elemento que o seletor acha (largura e altura), o tamanho da letra e em
// quantas linhas o texto dele ficou. Serve para acertar a arte do celular sem
// adivinhar: se um botão partiu em duas linhas, se um cartão ficou mais alto que
// a tela, de quanto é a sobra de um bloco.
//
//   node scripts/celular/medir.cjs ".hero__acoes .btn"                      em 390 px
//   node scripts/celular/medir.cjs ".hero__acoes .btn" --larguras 320,360,390,430
//   node scripts/celular/medir.cjs ".frente__texto" ".frente .arte"         mais de um seletor
//   node scripts/celular/medir.cjs ".plano" --altura 700
//   node scripts/celular/medir.cjs ".aba" --arquivo en/index.html           a página em inglês
//   node scripts/celular/medir.cjs ".plano" --pasta C:/Temp/copia           outra cópia da página (ver scripts/chrome.cjs)
//
// Sai no terminal, para cada largura e cada elemento achado: a largura e a
// altura da caixa, em px, o tamanho da letra, o número de linhas do texto e o
// começo do texto. Só lê, não grava nada. A página é aberta com "reduzir
// movimento", para tudo estar à vista e parado.
//
// É o Chrome de computador numa janela estreita, e não um celular de verdade.

const { abrir, esperar, servir } = require('../chrome.cjs');

const args = process.argv.slice(2);
const COM_VALOR = ['largura', 'larguras', 'altura', 'arquivo', 'pasta'];
const valor = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : padrao;
};
const seletores = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && COM_VALOR.includes(args[i - 1].replace(/^--/, '')) && args[i - 1].startsWith('--')));
const larguras = String(valor('larguras', valor('largura', '390'))).split(',').map(Number);
const altura = Number(valor('altura', 844));
const arquivo = valor('arquivo', 'index.html');

(async () => {
  if (!seletores.length) throw new Error('Dizer o seletor: node scripts/celular/medir.cjs ".hero__acoes .btn"');
  if (larguras.some((l) => !Number.isInteger(l) || l < 1) || !Number.isInteger(altura) || altura < 1) {
    throw new Error('--largura, --larguras e --altura pedem números inteiros maiores que zero.');
  }
  const site = await servir();
  const navegador = await abrir({ largura: larguras[0], altura });
  try {
    const pagina = await navegador.newPage();
    await pagina.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    for (const largura of larguras) {
      await pagina.setViewport({ width: largura, height: altura, deviceScaleFactor: 1 });
      await pagina.goto(`${site.url}/${arquivo}`, { waitUntil: 'networkidle0' });
      await pagina.evaluate(() => document.fonts.ready);
      await esperar(500);
      const medidas = await pagina.evaluate((lista) => lista.map((seletor) => ({
        seletor,
        achados: [...document.querySelectorAll(seletor)].map((el) => {
          const r = el.getBoundingClientRect();
          // As linhas do texto: os retângulos do conteúdo, contados pelo topo
          const faixa = document.createRange();
          faixa.selectNodeContents(el);
          const topos = [];
          for (const q of faixa.getClientRects()) {
            if (q.width < 1 || q.height < 1) continue;
            if (!topos.some((t) => Math.abs(t - q.top) < q.height * 0.6)) topos.push(q.top);
          }
          return {
            largura: Math.round(r.width * 10) / 10,
            altura: Math.round(r.height * 10) / 10,
            letra: getComputedStyle(el).fontSize,
            linhas: el.textContent.trim() ? topos.length : 0,
            passa: el.scrollWidth > el.clientWidth + 1,
            texto: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 38),
          };
        }),
      })), seletores);
      console.log(`\n── ${largura} px ──`);
      for (const { seletor, achados } of medidas) {
        if (!achados.length) { console.log(`${seletor}: não achei na página.`); continue; }
        achados.forEach((m, i) => {
          console.log(`${seletor} [${i + 1}]  ${String(m.largura).padStart(6)} x ${String(m.altura).padEnd(6)}  letra ${m.letra.padEnd(9)}  ${m.linhas} linha${m.linhas === 1 ? ' ' : 's'}${m.passa ? '  PASSA DA CAIXA' : ''}  ${m.texto ? `"${m.texto}"` : ''}`);
        });
      }
    }
  } finally {
    await navegador.close();
    await site.fechar();
  }
})().catch((erro) => {
  console.error(erro.message || erro);
  process.exitCode = 1;
});
