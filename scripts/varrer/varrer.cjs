// Homio Stay: a varredura de defeitos, em várias larguras
//
// Abre a página (por um servidor local, como a Vercel serviria) em nove larguras,
// rola tudo, lista o que achou estranho (varredura.js, nesta pasta, que roda dentro
// da página) e anda com o Tab para ver a marca do foco. Procura: erro de
// JavaScript ou arquivo que não carregou, transbordo, texto cortado, bloco que
// ficou escondido, contraste abaixo de AA, alvo de toque pequeno, foco sem marca
// e estrutura (id repetido, âncora sem destino, imagem sem alt, título fora de
// ordem). Nem tudo que aparece é defeito: o começo do varredura.js diz o que cada
// tipo mede e o que fica de fora.
//
// Como se roda, de qualquer pasta (precisa do Chrome e, uma vez, de
// `npm install --prefix scripts/sonda`):
//   node scripts/varrer/varrer.cjs                    todas as larguras
//   node scripts/varrer/varrer.cjs 390,1440           só estas
//   node scripts/varrer/varrer.cjs 667,844 375        tela baixa (celular deitado)
//   node scripts/varrer/varrer.cjs 390 --pasta C:/Temp/copia
//                                                     outra cópia da página (ver scripts/chrome.cjs)
//
// O relatório sai no terminal e em .tmp/varrer/relatorio.txt. Sai com código 1 se achar algo.

const fs = require('fs');
const path = require('path');
const { abrir, servir, esperar, RAIZ } = require('../chrome.cjs');

const SAIDA = path.join(RAIZ, '.tmp', 'varrer');
const larguras = (process.argv[2] || '320,390,520,600,860,900,1024,1440,1920').split(',').map(Number).filter(Boolean);
const baixa = Number(process.argv[3]) || 0;
const PRAZO = 150000; // uma largura não passa disto
fs.mkdirSync(SAIDA, { recursive: true });

function comPrazo(promessa, oQue) {
  let relogio;
  const estouro = new Promise((_, falha) => { relogio = setTimeout(() => falha(new Error(`passou de ${PRAZO / 1000} s (${oQue})`)), PRAZO); });
  return Promise.race([promessa, estouro]).finally(() => clearTimeout(relogio));
}

(async () => {
  const site = await servir();
  const navegador = await abrir({ largura: 1440, altura: 900 });
  const linhas = [];
  let total = 0;
  let versao = '';
  try {
    versao = await navegador.version();
    const page = await navegador.newPage();
    await page.evaluateOnNewDocument(fs.readFileSync(path.join(__dirname, 'varredura.js'), 'utf8'));
    for (const largura of larguras) {
      const celular = largura <= 520 || (baixa > 0 && baixa <= 520);
      const medida = String(largura + ' px').padEnd(8);
      let achados;
      const vistos = new Set();
      try {
        await page.setViewport({ width: largura, height: baixa || (celular ? 844 : 900), deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
        await page.goto(`${site.url}index.html?v=${largura}`, { waitUntil: 'load' });
        achados = await comPrazo(page.evaluate((c) => window.__varrer(c), celular), `${largura} px`);
        // Foco do teclado: Tab de verdade, elemento por elemento, até dar a volta.
        // Antes, a página guarda como cada elemento é em repouso: marca de foco é o que muda.
        // A volta é contada pelo elemento, e não pelo nome: dois botões de nome igual não a encerram
        await page.evaluate(() => window.__varrerFocoBase());
        for (let t = 0; t < 150; t++) {
          await page.keyboard.press('Tab');
          await esperar(60);
          const f = await page.evaluate(() => window.__varrerFoco());
          if (!f.nome || f.repetido) break;
          vistos.add(`${t} ${f.nome}`);
          if (!f.marcado) achados.push({ tipo: 'foco', onde: f.nome, detalhe: 'recebe o foco do teclado sem marca visível' });
          else if (!f.naTela) achados.push({ tipo: 'foco', onde: f.nome, detalhe: 'recebe o foco fora da tela' });
        }
      } catch (e) {
        achados = [{ tipo: 'ferramenta', onde: 'varrer.cjs', detalhe: 'a varredura desta largura parou: ' + e.message.split('\n')[0] }];
      }
      for (const a of achados) { const l = `${a.tipo.padEnd(11)} ${medida} ${a.onde}: ${a.detalhe}`; linhas.push(l); console.log(l); }
      if (!achados.length) { const l = `${'limpo'.padEnd(11)} ${medida} nada (o Tab passou por ${vistos.size} elementos)`; linhas.push(l); console.log(l); }
      total += achados.length;
    }
  } finally {
    await navegador.close().catch(() => {});
    await site.fechar();
    // Quantos achados de cada tipo, para ler o relatório de relance
    const porTipo = {};
    linhas.forEach((l) => { const t = l.split(' ')[0]; if (t !== 'limpo') porTipo[t] = (porTipo[t] || 0) + 1; });
    const resumo = `${total} achado(s)${total ? ': ' + Object.entries(porTipo).map(([t, n]) => `${n} de ${t}`).join(', ') : ''}.`;
    fs.writeFileSync(path.join(SAIDA, 'relatorio.txt'), [`Varredura da Homio Stay, ${new Date().toLocaleString('pt-BR')}, ${versao}`, `Larguras: ${larguras.join(', ')}${baixa ? `, com ${baixa} px de altura` : ''}`, '', ...linhas, '', resumo].join('\n'));
    console.log(`\n${resumo} Relatório em ${SAIDA}`);
    process.exitCode = total ? 1 : 0;
  }
})().catch((e) => { console.error(e); process.exit(1); });
