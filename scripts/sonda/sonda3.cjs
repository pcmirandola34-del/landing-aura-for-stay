// Sonda da Homio Stay: dúvidas pontuais de movimento e de janela.
//   entrada    a entrada do topo, quadro a quadro: título, texto e o mapa de reservas
//   larguras   a janela encolhe de 1920 a 280 px de 20 em 20, sem recarregar: em que
//              largura a página transborda, e onde algum tamanho dá um salto (tranco)
//   voltar     sai para outra página e volta pelo navegador: a leitura continua no lugar?
//   rolagem    custo da rolagem com o processador 4x mais lento: tempo por quadro
//
// Como rodar (de qualquer pasta; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/sonda/sonda3.cjs                      todos os casos
//   node scripts/sonda/sonda3.cjs larguras             só um
//   node scripts/sonda/sonda3.cjs entrada,larguras     alguns
//   node scripts/sonda/sonda3.cjs larguras --pasta C:/Temp/copia   outra cópia da página
// Fotos e medidas em <projeto>/.tmp/sonda3/. O caso "larguras" sai com código 1 se
// achar transbordo ou texto cortado em alguma largura.

const fs = require('fs');
const path = require('path');
// O Chrome e o servidor moram em scripts/chrome.cjs (porta sorteada: várias ferramentas rodam juntas)
const { abrir, servir, esperar: dormir, RAIZ } = require('../chrome.cjs');

const SAIDA = path.join(RAIZ, '.tmp', 'sonda3');
fs.mkdirSync(SAIDA, { recursive: true });
let URL = '';
const log = (...a) => console.log(...a);

async function esperarPronto(page) {
  // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
  const t0 = Date.now();
  for (;;) {
    if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) return;
    if (Date.now() - t0 > 15000) throw new Error('A página não ficou pronta');
    await dormir(150);
  }
}

const CASOS = {
  async entrada(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page);
    const t0 = Date.now();
    for (const t of [0, 350, 700, 1100, 1600, 2400, 5200]) {
      await dormir(Math.max(0, t - (Date.now() - t0)));
      // Foto da janela (e não do elemento): a foto do elemento refaz a pintura e perde o que é 3D
      await page.screenshot({ path: path.join(SAIDA, `entrada-${String(t).padStart(4, '0')}ms.png`), captureBeyondViewport: false });
    }
    const fim = await page.evaluate(() => ({
      apagados: [...document.querySelectorAll('.hero :is(.titulo__linha, .hero__sub, .hero__acoes), .mapa')]
        .filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.99).length,
    }));
    log(`entrada: no fim, ${fim.apagados} parte(s) do topo ainda apagada(s)`);
    await page.close();
  },

  // A janela muda de tamanho sem recarregar, como quem arrasta a borda
  async larguras(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1500);
    // Desce a página uma vez para tudo que entra ao rolar já ter entrado
    await page.evaluate(async () => {
      const d = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await d(120); }
      scrollTo({ top: 0, behavior: 'instant' }); await d(400);
    });
    const medidas = [];
    for (let largura = 1920; largura >= 280; largura -= 20) {
      await page.setViewport({ width: largura, height: 900 });
      await dormir(420);
      medidas.push(await page.evaluate((largura) => {
        const raiz = document.documentElement;
        const px = (s, p) => { const e = document.querySelector(s); return e ? parseFloat(getComputedStyle(e)[p]) : 0; };
        const nome = (el) => `${el.tagName.toLowerCase()}.${String(el.className.baseVal === undefined ? el.className : el.className.baseVal).split(' ')[0]}`;
        // Quantos filhos ficam lado a lado: conta as faixas, da esquerda para a direita,
        // que eles ocupam sem pisar uma na outra. Serve para grade, flex e coluna, sem
        // depender de como o CSS foi escrito. Contar só a borda esquerda dava coluna a
        // mais na arte do tablet (celular/celular.css), em que um depoimento recua para um
        // lado e o seguinte para o outro, e os dois continuam um embaixo do outro.
        // Um filho que vai de ponta a ponta por cima dos outros é uma linha, e não uma
        // coluna: fica fora da conta quando sobram pelo menos dois. É o caso da linha do
        // número em cada frente da plataforma, no tablet, com o texto e o desenho lado a
        // lado embaixo dela, e dos dois cartões largos de reservas diretas, no celular.
        // (O scripts/conferir/roteiro.js faz a mesma conta.)
        const colunas = (s) => {
          const pai = document.querySelector(s);
          if (!pai) return 0;
          const todas = [...pai.children].filter((f) => f.getClientRects().length).map((f) => f.getBoundingClientRect()).filter((q) => q.width)
            .map((q) => [q.left, q.right]);
          const comeco = Math.min(...todas.map((f) => f[0]));
          const termino = Math.max(...todas.map((f) => f[1]));
          const semLinha = todas.filter(([esquerda, direita]) => !(esquerda <= comeco + 1 && direita >= termino - 1));
          const faixas = (semLinha.length >= 2 ? semLinha : todas).sort((a, b) => a[0] - b[0]);
          let quantas = 0;
          let fim = -Infinity;
          for (const [esquerda, direita] of faixas) {
            if (esquerda >= fim - 1) quantas++;
            fim = Math.max(fim, direita);
          }
          return quantas;
        };
        // As listas que deslizam de lado por conta própria (no celular, até 640 px: as
        // frentes da plataforma, as situações do problema, os depoimentos, os planos e
        // a linha das abas; celular/celular.css). O cartão que está para fora da tela,
        // e o que há dentro dele, espera o gesto: não caiu da página. Só vale enquanto
        // a lista desliza de fato, ela mesma cabe na janela e o elemento não sai do
        // próprio cartão (texto que vaza do cartão continua contando)
        const naFileira = (el) => {
          for (let cartao = el, lista = el.parentElement; lista && lista !== document.body; cartao = lista, lista = lista.parentElement) {
            if (!/auto|scroll/.test(getComputedStyle(lista).overflowX)) continue;
            const q = lista.getBoundingClientRect();
            if (q.left < -1 || q.right > raiz.clientWidth + 1) return false;
            const c = cartao.getBoundingClientRect();
            const r = el.getBoundingClientRect();
            return r.left >= c.left - 1 && r.right <= c.right + 1;
          }
          return false;
        };
        const fora = [];
        for (const el of document.querySelectorAll('body *')) {
          if (['SCRIPT', 'STYLE', 'CANVAS'].includes(el.tagName)) continue;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
          // Fundo, enfeite e o que rola de lado por conta própria: cortados de propósito
          if (el.closest('.hero__fundo, .visualmente-oculto, .mapa, .fundo-brilho, .ficha, .fichas, svg, [aria-hidden="true"]')) continue;
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          if (r.right > raiz.clientWidth + 1 || r.left < -1) {
            if (naFileira(el)) continue;
            // Imagem ou enfeite maior que a moldura dele, e a moldura cabe na janela (a
            // captura de tela recortada dentro de .tela): é recorte de propósito. Texto
            // recortado continua contando: letra cortada é defeito
            const temTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
            let naMoldura = false;
            for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
              if (getComputedStyle(n).overflowX === 'visible') continue;
              const q = n.getBoundingClientRect();
              naMoldura = q.left >= -1 && q.right <= raiz.clientWidth + 1;
              break;
            }
            if (temTexto || !naMoldura) fora.push(nome(el) + (el.closest('section[id]') ? ` em #${el.closest('section[id]').id}` : ''));
          }
        }
        const cortado = [...document.querySelectorAll('h1, h2, h3, h4, p, a, summary, dd, dt, label, output, .tarja')]
          .filter((e) => !e.closest('.visualmente-oculto, [aria-hidden="true"]') && e.getClientRects().length && getComputedStyle(e).overflow !== 'visible' && e.scrollWidth > e.clientWidth + 1)
          .map(nome);
        const mapa = document.querySelector('.mapa');
        const hero = document.querySelector('.hero');
        const ficha = document.querySelector('.ficha');
        const janela = document.querySelector('.fichas-janela');
        return {
          largura, transborda: raiz.scrollWidth > raiz.clientWidth, fora: [...new Set(fora)].slice(0, 6), cortado: [...new Set(cortado)].slice(0, 6),
          titulo: px('.titulo', 'fontSize'), h2: px('.secao h2', 'fontSize'), preco: px('.plano__valor', 'fontSize'),
          hero: hero ? Math.round(hero.getBoundingClientRect().height) : 0,
          // fichas inteiras à vista, por tela
          fichas: ficha && janela ? Math.max(1, Math.floor((janela.clientWidth + 2) / (ficha.getBoundingClientRect().width || 1))) : 0,
          mapa: !!mapa && getComputedStyle(mapa).display !== 'none' && mapa.getClientRects().length > 0,
          planos: colunas('.planos__lista'), perfis: colunas('.perfis'), cartoes: colunas('.difs--grade'), lados: colunas('#depoimento .par'), falas: colunas('#depoimento .depoimentos'), frentes: colunas('.frente'),
        };
      }, largura));
    }
    const ruins = medidas.filter((m) => m.transborda || m.fora.length || m.cortado.length);
    log(`larguras: ${medidas.length} larguras medidas, de 1920 a 280 px. Com transbordo ou texto cortado: ${ruins.length}`);
    for (const m of ruins) log(`   ${m.largura}px: ${m.transborda ? 'TRANSBORDA ' : ''}${m.fora.length ? 'fora: ' + m.fora.join(', ') + ' ' : ''}${m.cortado.length ? 'cortado: ' + m.cortado.join(', ') : ''}`);
    // Saltos: de uma largura para a seguinte (20 px), o tamanho de letra não deve pular
    const saltos = [];
    for (let i = 1; i < medidas.length; i++) {
      const a = medidas[i - 1], b = medidas[i];
      for (const [nome, limite] of [['titulo', 4], ['h2', 2.5], ['preco', 4]]) {
        if (Math.abs(a[nome] - b[nome]) > limite) saltos.push(`${nome}: ${a[nome].toFixed(1)} px em ${a.largura} -> ${b[nome].toFixed(1)} px em ${b.largura}`);
      }
    }
    log(saltos.length ? 'larguras: saltos de tamanho de letra:\n   ' + saltos.join('\n   ') : 'larguras: nenhum salto de tamanho de letra entre larguras vizinhas');
    const trocas = [];
    const ARRANJOS = [['fichas', 'resultados', 'fichas por tela'], ['planos', 'planos', 'lado a lado'], ['perfis', 'para quem', 'perfis lado a lado'],
      ['cartoes', 'reservas diretas', 'cartões lado a lado'], ['lados', 'par de problema e solução', 'colunas'], ['falas', 'depoimentos', 'por linha'], ['frentes', 'frente da plataforma (texto e desenho)', 'colunas']];
    for (let i = 1; i < medidas.length; i++) {
      const a = medidas[i - 1], b = medidas[i];
      for (const [chave, nome, unidade] of ARRANJOS) if (a[chave] !== b[chave]) trocas.push(`${nome} ${a[chave]} -> ${b[chave]} ${unidade} em ${b.largura}px`);
      if (a.mapa !== b.mapa) trocas.push(`mapa de reservas ${b.mapa ? 'aparece' : 'some'} em ${b.largura}px`);
    }
    log('larguras: trocas de arranjo -> ' + (trocas.join('; ') || 'nenhuma'));
    log('larguras: título em px por largura -> ' + medidas.filter((m, i) => i % 6 === 0).map((m) => `${m.largura}:${m.titulo.toFixed(0)}`).join('  '));
    log('larguras: altura do topo por largura -> ' + medidas.filter((m, i) => i % 6 === 0).map((m) => `${m.largura}:${m.hero}`).join('  '));
    fs.writeFileSync(path.join(SAIDA, 'larguras.json'), JSON.stringify(medidas, null, 1));
    await page.close();
    // Transbordo ou texto cortado em alguma largura: a sonda sai com código 1
    return ruins.length > 0;
  },

  async voltar(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(800);
    await page.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)); for (let y = 0; y <= 2200; y += 200) { scrollTo({ top: y, behavior: 'instant' }); await d(60); } });
    await dormir(600);
    const antes = await page.evaluate(() => Math.round(scrollY));
    await page.goto(URL + '?outra', { waitUntil: 'load' }); await esperarPronto(page); await dormir(500);
    await page.goBack({ waitUntil: 'load' }); await dormir(1800);
    const depois = await page.evaluate(() => ({ y: Math.round(scrollY), tipo: (performance.getEntriesByType('navigation')[0] || {}).type }));
    log(`voltar: antes de sair rolagem ${antes} px; ao voltar rolagem ${depois.y} px (navegação ${depois.tipo})${Math.abs(depois.y - antes) <= 2 ? '  ok, continuou no lugar' : depois.y === 0 ? '  VOLTOU AO TOPO' : '  mudou'}`);
    // Recarregar: sempre do alto
    await page.reload({ waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    log(`voltar: depois de recarregar, rolagem ${await page.evaluate(() => Math.round(scrollY))} px (o certo é 0)`);
    await page.close();
  },

  async rolagem(browser) {
    for (const [largura, celular, fator] of [[390, true, 4], [1440, false, 1], [1440, false, 4]]) {
      const page = await browser.newPage();
      await page.setViewport({ width: largura, height: celular ? 844 : 900, deviceScaleFactor: celular ? 3 : 1, isMobile: celular, hasTouch: celular });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1500);
      const cdp = await page.createCDPSession();
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: fator });
      await page.mouse.move(largura / 2, 400);
      const m = await page.evaluate(async () => {
        const tempos = [];
        let ultimo = performance.now();
        let rodando = true;
        const marcar = (t) => { tempos.push(t - ultimo); ultimo = t; if (rodando) requestAnimationFrame(marcar); };
        requestAnimationFrame(marcar);
        const fim = document.documentElement.scrollHeight - innerHeight;
        const t0 = performance.now();
        const dur = 6000;
        await new Promise((ok) => {
          const passo = (t) => { const p = Math.min(1, (t - t0) / dur); scrollTo({ top: fim * p, behavior: 'instant' }); if (p < 1) requestAnimationFrame(passo); else ok(); };
          requestAnimationFrame(passo);
        });
        rodando = false;
        tempos.shift();
        const ordenado = [...tempos].sort((a, b) => a - b);
        const media = tempos.reduce((a, b) => a + b, 0) / tempos.length;
        return { quadros: tempos.length, media: media.toFixed(1), p95: ordenado[Math.floor(ordenado.length * 0.95)].toFixed(1), pior: ordenado[ordenado.length - 1].toFixed(1), acima33: tempos.filter((t) => t > 33).length };
      });
      log(`rolagem ${largura}px processador ${fator}x mais lento: ${m.quadros} quadros em 6 s, média ${m.media} ms, p95 ${m.p95} ms, pior ${m.pior} ms, ${m.acima33} quadros acima de 33 ms`);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
      await page.close();
    }
  },
};

(async () => {
  const site = await servir();
  URL = site.url + 'index.html';
  const browser = await abrir({ largura: 1440, altura: 900 });
  let falhou = false;
  let achou = false; // um caso que devolve true achou defeito na página
  try {
    const pedidos = process.argv[2] ? process.argv[2].split(',') : Object.keys(CASOS);
    for (const nome of pedidos) {
      log(`\n──── ${nome}`);
      if (!CASOS[nome]) { log(`   caso desconhecido (existem: ${Object.keys(CASOS).join(', ')})`); continue; }
      try { if (await CASOS[nome](browser)) achou = true; } catch (e) { falhou = true; log('   A SONDA FALHOU (erro da ferramenta, não da página): ' + e.message); }
    }
  } finally {
    await browser.close();
    await site.fechar();
  }
  if (falhou || achou) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
