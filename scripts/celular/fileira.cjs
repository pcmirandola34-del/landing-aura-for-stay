// Fotografa, um por um, os cartões de uma fileira do celular: as listas que na
// arte do celular deslizam de lado (as frentes da Plataforma, as situações do
// problema, os depoimentos e os planos). A prancha (prancha.cjs) rola a página
// para baixo e só vê o cartão que está à vista; esta ferramenta desliza a
// fileira e fotografa cada cartão, com as abas ou os pontos dele.
//
//   node scripts/celular/fileira.cjs                          as quatro fileiras, em 390 x 844
//   node scripts/celular/fileira.cjs --lista ".frentes"       só aquela
//   node scripts/celular/fileira.cjs --largura 320 --altura 700
//   node scripts/celular/fileira.cjs --arquivo en/index.html --nome ingles
//   node scripts/celular/fileira.cjs --movimento              com as animações (o padrão é
//                                                             "reduzir movimento": tudo à vista e parado)
//   node scripts/celular/fileira.cjs --pasta C:/Temp/copia    outra cópia da página (ver scripts/chrome.cjs)
//
// Para cada fileira: leva a página até ela, clica na aba de cada cartão (ou
// desliza a lista, quando ela só tem pontos) e fotografa o trecho que vai de
// 70 px acima da lista (onde ficam as abas) até 40 px abaixo (os pontos). As
// fotos de uma fileira saem lado a lado numa imagem só:
// .tmp/celular/<nome>-<largura>-fileira-<lista>.png. No fim o programa diz, de
// cada fileira, quantos cartões achou, a altura deles e qual aba ou ponto ficou
// marcado em cada parada (tem de ser o do próprio cartão).
//
// Confere também o pé do cartão da vez, em cada parada:
//   - cortado: o conteúdo passa do pé da caixa do cartão. É defeito em qualquer
//     fileira;
//   - vazio: a caixa passa do fim do conteúdo. Só é defeito na fileira que pede
//     a altura do cartão da vez (--altura: da-vez no CSS: a dos planos), em que
//     o interface/celular.js mede cada cartão e escreve a altura da lista.
// Sai com código 1 se a marca errar de cartão, se um cartão sair cortado ou se
// a fileira da altura da vez deixar pé vazio (mais de 3 px).
//
// É o Chrome de computador numa janela estreita, e não um celular de verdade:
// mostra o arranjo, e não o gesto do dedo.

const fs = require('fs');
const path = require('path');
const { abrir, esperar, servir, RAIZ } = require('../chrome.cjs');

const args = process.argv.slice(2);
const valor = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : padrao;
};
const tem = (nome) => args.includes(`--${nome}`);

const largura = Number(valor('largura', 390));
const altura = Number(valor('altura', 844));
const arquivo = valor('arquivo', 'index.html');
const nome = valor('nome', 'celular');
const LISTAS = valor('lista', '') ? [valor('lista', '')] : ['.frentes', '.pares', '.depoimentos', '.planos__lista'];
const pasta = path.join(RAIZ, '.tmp', 'celular');
const ACIMA = 70;  // px acima da lista que entram na foto: as abas
const ABAIXO = 40; // px abaixo: os pontos
const FOLGA = 16;  // px entre uma foto e outra, na imagem final

const comBarras = (caminho) => caminho.replace(/\\/g, '/');

/** A pasta fica no OneDrive: o que falha com EBUSY ou EPERM espera 2 s e repete */
async function insistir(acao) {
  for (let vez = 1; ; vez++) {
    try { return acao(); } catch (e) {
      if (vez >= 5 || !['EBUSY', 'EPERM'].includes(e.code)) throw e;
      await esperar(2000);
    }
  }
}

(async () => {
  if (!Number.isInteger(largura) || !Number.isInteger(altura) || largura < 1 || altura < 1) {
    throw new Error('--largura e --altura pedem um número inteiro maior que zero.');
  }
  fs.mkdirSync(pasta, { recursive: true });
  const site = await servir();
  // A janela é alta o bastante para o cartão mais comprido caber numa foto só
  const navegador = await abrir({ largura, altura: Math.max(altura, 1400) });
  const feitas = [];
  try {
    const pagina = await navegador.newPage();
    if (!tem('movimento')) await pagina.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await pagina.goto(`${site.url}/${arquivo}`, { waitUntil: 'networkidle0' });
    await pagina.evaluate(() => document.fonts.ready);
    await esperar(600);

    for (const lista of LISTAS) {
      const achou = await pagina.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho')) || 0;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - cab - 90, behavior: 'instant' });
        return { cartoes: el.children.length, desliza: getComputedStyle(el).getPropertyValue('--desliza').trim(), daVez: getComputedStyle(el).getPropertyValue('--altura').trim() === 'da-vez' };
      }, lista);
      if (!achou) { console.log(`${lista}: não achei na página.`); continue; }
      if (!achou.desliza) { console.log(`${lista}: nesta largura a lista não desliza (sem --desliza).`); continue; }
      await esperar(tem('movimento') ? 1600 : 500);

      const fotos = [];
      const marcados = [];
      const alturas = [];
      const pes = []; // quanto a caixa do cartão da vez passa do fim do conteúdo (negativo: o conteúdo passa da caixa)
      for (let i = 0; i < achou.cartoes; i++) {
        const quadro = await pagina.evaluate(async ({ s, i }) => {
          const el = document.querySelector(s);
          const antes = el.previousElementSibling;
          const abas = antes && antes.classList.contains('abas') ? [...antes.children] : [];
          if (abas[i]) abas[i].click();
          else {
            const primeira = el.children[0].getBoundingClientRect().left;
            el.scrollTo({ left: el.children[i].getBoundingClientRect().left - primeira, behavior: 'instant' });
          }
          // A lista para de deslizar: duas medidas seguidas iguais
          let x = -1;
          for (let vez = 0; vez < 40 && x !== el.scrollLeft; vez++) {
            x = el.scrollLeft;
            await new Promise((ok) => setTimeout(ok, 120));
          }
          const depois = el.nextElementSibling;
          const pontos = depois && depois.classList.contains('pontos') ? [...depois.children] : [];
          const marcado = abas.length
            ? abas.findIndex((b) => b.getAttribute('aria-current') === 'true')
            : pontos.findIndex((p) => p.classList.contains('ativo'));
          const r = el.getBoundingClientRect();
          // O fim do conteúdo do cartão: o pé do último filho que ocupa lugar, mais o respiro e a borda de baixo
          const cartao = el.children[i];
          const caixa = cartao.getBoundingClientRect();
          const ultimo = [...cartao.children].reverse().find((f) => !/absolute|fixed/.test(getComputedStyle(f).position));
          const px = (v) => parseFloat(v) || 0;
          const cs = getComputedStyle(cartao);
          const fim = ultimo ? ultimo.getBoundingClientRect().bottom + px(getComputedStyle(ultimo).marginBottom) + px(cs.paddingBottom) + px(cs.borderBottomWidth) : caixa.bottom;
          return { topo: r.top, altura: r.height, marcado, cartao: Math.round(caixa.height), pe: Math.round(caixa.bottom - fim) };
        }, { s: lista, i });
        await esperar(tem('movimento') ? 1400 : 250);
        marcados.push(quadro.marcado + 1);
        alturas.push(quadro.cartao);
        pes.push(quadro.pe);
        const y = Math.max(0, Math.round(quadro.topo - ACIMA));
        const a = Math.round(quadro.altura + ACIMA + ABAIXO);
        // A foto é da janela inteira; o trecho da fileira é recortado na montagem
        fotos.push({ png: await pagina.screenshot({ captureBeyondViewport: false }), y, altura: a });
      }

      // As fotos lado a lado, numa imagem só
      const maior = Math.max(...fotos.map((f) => f.altura));
      const total = fotos.length * largura + (fotos.length + 1) * FOLGA;
      const folha = await navegador.newPage();
      await folha.setViewport({ width: total, height: maior + 2 * FOLGA, deviceScaleFactor: 1 });
      await folha.setContent(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Fileira</title>
<style>html, body { margin: 0; background: #2b2b2b; } div { display: flex; align-items: flex-start; gap: ${FOLGA}px; padding: ${FOLGA}px; } span { flex: none; display: block; width: ${largura}px; overflow: hidden; outline: 1px solid #555; } img { display: block; width: ${largura}px; }</style></head>
<body><div>${fotos.map((f) => `<span style="height: ${f.altura}px"><img alt="" style="margin-top: -${f.y}px" src="data:image/png;base64,${Buffer.from(f.png).toString('base64')}"></span>`).join('')}</div></body></html>`, { waitUntil: 'load' });
      const destino = path.join(pasta, `${nome}-${largura}-fileira-${lista.replace(/[^a-z0-9]+/gi, '')}.png`);
      const imagem = await folha.screenshot({ clip: { x: 0, y: 0, width: total, height: maior + 2 * FOLGA } });
      await insistir(() => fs.writeFileSync(destino, imagem));
      await folha.close();

      const esperado = fotos.map((_, i) => i + 1).join(', ');
      const certo = marcados.join(', ') === esperado;
      const iguais = alturas.every((a) => a === alturas[0]);
      const cortados = pes.filter((p) => p < -2).length;
      const vazios = achou.daVez ? pes.filter((p) => p > 3).length : 0;
      const doPe = cortados ? ` ${cortados} CARTÃO(ÕES) COM O PÉ CORTADO (o conteúdo passa da caixa em ${Math.max(...pes.map((p) => -p))} px).`
        : vazios ? ` ${vazios} CARTÃO(ÕES) COM PÉ VAZIO (até ${Math.max(...pes)} px; nesta fileira a altura é a do cartão da vez).`
          : achou.daVez ? ' A altura acompanha o cartão da vez, sem pé cortado nem vazio.' : ' Nenhum com o pé cortado.';
      console.log(`${lista}: ${fotos.length} cartões de ${iguais ? alturas[0] : alturas.join(', ')} px de altura${iguais ? '' : ' (na parada de cada um)'}, modo "${achou.desliza}". Marcado em cada parada: ${marcados.join(', ')}${certo ? ' (certo)' : ` (ESPERADO ${esperado})`}.${doPe}`);
      console.log(`   ${comBarras(destino)}`);
      feitas.push(certo && !cortados && !vazios);
    }
  } finally {
    await navegador.close();
    await site.fechar();
  }
  if (feitas.includes(false)) process.exitCode = 1;
})().catch((erro) => {
  console.error(erro.message || erro);
  process.exitCode = 1;
});
