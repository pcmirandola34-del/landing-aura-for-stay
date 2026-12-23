// Prova o botão de idioma no Chrome sem janela: ele troca o idioma DESTA página
// (index.html ↔ en/index.html) e não leva ao site da Homio.
//
//   node scripts/idioma/provar.cjs
//
// O que confere, e sai com código 1 se algo falhar:
//   - o botão da barra e o do menu do celular apontam para a outra página daqui;
//   - clicar leva ao inglês, e clicar de novo volta ao português, sem erro de
//     JavaScript e sem arquivo que não carregou;
//   - quem troca no meio da leitura continua na mesma seção, nos dois sentidos;
//   - recarregar depois da troca começa do topo, como sempre;
//   - no celular (390 px), pelo menu;
//   - sem JavaScript, o botão continua funcionando;
//   - aberta do disco (dois cliques no arquivo), também;
//   - na página em inglês a conta de comissão escreve o milhar à inglesa (R$ 1,500).
// Antes de tudo, confere se en/index.html está em dia com o index.html.

const { execFileSync } = require('child_process');
const path = require('path');
const { abrir, esperar, servir, endereco } = require('../chrome.cjs');

const achados = [];
let feitos = 0;
const conferir = (certo, oQue, visto) => {
  feitos++;
  if (certo) console.log(`  ok    ${oQue}`);
  else { achados.push(oQue); console.log(`  FALHA ${oQue}${visto === undefined ? '' : `: ${JSON.stringify(visto)}`}`); }
};

const estado = (pagina) => pagina.evaluate(() => {
  let secao = '';
  let parte = 0;
  document.querySelectorAll('main section[id]').forEach((s) => {
    const c = s.getBoundingClientRect();
    if (c.top <= 1) { secao = s.id; parte = -c.top / c.height; }
  });
  return {
    caminho: location.pathname.replace(/^.*?(\/en)?\/index\.html$/, '$1/index.html'),
    lang: document.documentElement.lang,
    titulo: document.querySelector('h1').textContent.trim().replace(/\s+/g, ' '),
    rolagem: Math.round(scrollY),
    secao,
    parte: Math.round(parte * 100) / 100,
    botao: document.querySelector('.cabecalho__idioma').textContent.trim(),
    pronto: window.homioPronto === true,
  };
});

// Clica no botão de idioma e espera a outra página
async function trocar(pagina, seletor = '.cabecalho__idioma') {
  await Promise.all([pagina.waitForNavigation({ waitUntil: 'load' }), pagina.click(seletor)]);
  await esperar(900); // a letra chega e o lugar é reposto
}

async function novaPagina(navegador, erros) {
  const pagina = await navegador.newPage();
  pagina.on('pageerror', (e) => erros.push(`erro: ${e.message}`));
  pagina.on('console', (m) => { if (m.type() === 'error') erros.push(`console: ${m.text()}`); });
  pagina.on('requestfailed', (r) => erros.push(`não carregou: ${r.url()}`));
  pagina.on('response', (r) => { if (r.status() >= 400) erros.push(`${r.status()}: ${r.url()}`); });
  return pagina;
}

(async () => {
  console.log('Página em inglês');
  try {
    execFileSync(process.execPath, [path.join(__dirname, 'ingles.cjs'), '--conferir'], { stdio: 'pipe' });
    conferir(true, 'en/index.html em dia com o index.html e com o dicionário');
  } catch (e) {
    conferir(false, 'en/index.html em dia com o index.html e com o dicionário', String(e.stdout || e.message).trim());
  }

  const site = await servir();
  const navegador = await abrir({ largura: 1366, altura: 800 });
  try {
    const erros = [];
    const pagina = await novaPagina(navegador, erros);

    console.log('Computador, 1366 px');
    await pagina.goto(site.url + 'index.html', { waitUntil: 'load' });
    await esperar(600);
    const links = await pagina.evaluate(() => [...document.querySelectorAll('a[hreflang]')].map((a) => ({ href: a.href, aqui: a.origin === location.origin, hreflang: a.hreflang })));
    conferir(links.length === 2 && links.every((l) => l.aqui && l.href.endsWith('/en/index.html') && l.hreflang === 'en'), 'os dois botões (barra e menu do celular) apontam para en/index.html, daqui', links);
    const pt = await estado(pagina);

    await trocar(pagina);
    let e = await estado(pagina);
    conferir(e.caminho === '/en/index.html' && e.lang === 'en', 'clicar leva à página em inglês', e);
    conferir(e.titulo !== pt.titulo && e.botao === 'PT' && pt.botao === 'EN', 'o título mudou e o botão passou a oferecer PT', { pt: pt.titulo, en: e.titulo, botao: e.botao });
    conferir(e.rolagem === 0, 'quem troca no topo continua no topo', e.rolagem);
    conferir(e.pronto, 'o sistema de interface ligou na página em inglês');
    const voltam = await pagina.evaluate(() => [...document.querySelectorAll('a[hreflang]')].map((a) => ({ aqui: a.origin === location.origin, caminho: a.pathname, hreflang: a.hreflang })));
    conferir(voltam.length === 2 && voltam.every((l) => l.aqui && l.caminho === '/index.html' && l.hreflang === 'pt-BR'), 'na inglesa, os dois botões voltam para o index.html, daqui', voltam);
    const sobras = await pagina.evaluate(() => [...document.querySelectorAll('img, link[rel="stylesheet"], script[src]')].filter((el) => (el.tagName === 'IMG' ? el.complete && !el.naturalWidth : false)).map((el) => el.src));
    conferir(sobras.length === 0, 'nenhuma imagem quebrada na página em inglês', sobras);

    await trocar(pagina);
    e = await estado(pagina);
    conferir(e.caminho === '/index.html' && e.lang === 'pt-BR' && e.titulo === pt.titulo, 'clicar de novo volta ao português', e);

    console.log('No meio da leitura');
    for (const id of ['plataforma', 'reservas', 'planos', 'duvidas']) {
      await pagina.evaluate((alvo) => {
        const c = document.getElementById(alvo).getBoundingClientRect();
        window.scrollTo({ top: c.top + scrollY + c.height * 0.4, behavior: 'instant' });
      }, id);
      await esperar(300);
      const antes = await estado(pagina);
      await trocar(pagina);
      const depois = await estado(pagina);
      conferir(depois.lang !== antes.lang && depois.secao === id && Math.abs(depois.parte - antes.parte) <= 0.03,
        `#${id}: de ${antes.lang} para ${depois.lang}, mesma seção e mesmo ponto (${antes.parte} → ${depois.parte})`, { antes, depois });
    }
    await pagina.reload({ waitUntil: 'load' });
    await esperar(600);
    e = await estado(pagina);
    conferir(e.rolagem === 0, 'recarregar depois da troca começa do topo', e.rolagem);

    console.log('A conta, em inglês');
    if (e.lang !== 'en') await trocar(pagina);
    const conta = await pagina.evaluate(async () => {
      const faixa = document.getElementById('conta-diaria');
      faixa.scrollIntoView({ block: 'center', behavior: 'instant' });
      faixa.value = '1500';
      faixa.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((ok) => setTimeout(ok, 1500));
      return { lang: document.documentElement.lang, diaria: document.querySelector('.conta__diaria').textContent.trim(), falado: faixa.getAttribute('aria-valuetext') };
    });
    conferir(conta.lang === 'en' && conta.diaria === 'R$ 1,500', 'diária de 1500 aparece como "R$ 1,500"', conta);

    conferir(erros.length === 0, 'nenhum erro de JavaScript e nenhum arquivo que não carregou', erros);
    await pagina.close();

    console.log('Celular, 390 px, pelo menu');
    const errosCel = [];
    const cel = await novaPagina(navegador, errosCel);
    await cel.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await cel.goto(site.url + 'index.html', { waitUntil: 'load' });
    await esperar(600);
    await cel.evaluate(() => {
      const c = document.getElementById('planos').getBoundingClientRect();
      window.scrollTo({ top: c.top + scrollY + c.height * 0.3, behavior: 'instant' });
    });
    await esperar(300);
    const celAntes = await estado(cel);
    await cel.click('.cabecalho__abrir');
    await esperar(900); // o painel entra, e o primeiro meio segundo dele não aceita toque
    await trocar(cel, '.gaveta__idioma');
    e = await estado(cel);
    conferir(e.caminho === '/en/index.html' && e.lang === 'en', 'o botão do menu leva à página em inglês', e);
    conferir(e.secao === 'planos' && Math.abs(e.parte - celAntes.parte) <= 0.03, `e ela abre na mesma seção (${celAntes.parte} → ${e.parte})`, { celAntes, e });
    const gaveta = await cel.evaluate(() => document.getElementById('cabecalho-gaveta').hidden);
    conferir(gaveta, 'com o menu fechado');
    await cel.click('.cabecalho__abrir');
    await esperar(900);
    await trocar(cel, '.gaveta__idioma');
    e = await estado(cel);
    conferir(e.caminho === '/index.html' && e.lang === 'pt-BR', 'e o da página em inglês volta ao português', e);
    conferir(errosCel.length === 0, 'nenhum erro no celular', errosCel);
    await cel.close();

    console.log('Sem JavaScript');
    const semJs = await navegador.newPage();
    await semJs.setJavaScriptEnabled(false);
    await semJs.goto(site.url + 'index.html', { waitUntil: 'load' });
    await Promise.all([semJs.waitForNavigation({ waitUntil: 'load' }), semJs.click('.cabecalho__idioma')]);
    conferir(semJs.url().endsWith('/en/index.html'), 'o botão leva à página em inglês', semJs.url());
    await Promise.all([semJs.waitForNavigation({ waitUntil: 'load' }), semJs.click('.cabecalho__idioma')]);
    conferir(semJs.url().endsWith('/index.html') && !semJs.url().endsWith('/en/index.html'), 'e volta', semJs.url());
    await semJs.close();

    console.log('Do disco (file://)');
    const errosDisco = [];
    const disco = await novaPagina(navegador, errosDisco);
    await disco.goto(endereco('index.html'), { waitUntil: 'load' });
    await esperar(600);
    await disco.evaluate(() => {
      const c = document.getElementById('reservas').getBoundingClientRect();
      window.scrollTo({ top: c.top + scrollY + c.height * 0.4, behavior: 'instant' });
    });
    await esperar(300);
    await trocar(disco);
    e = await estado(disco);
    conferir(e.caminho === '/en/index.html' && e.lang === 'en', 'o botão leva à página em inglês', e);
    conferir(e.secao === 'reservas', 'na mesma seção', e);
    // Do disco o Chrome barra a letra do grifo (outra "origem"): é o único erro esperado.
    // O aviso do console sobre ela não diz o arquivo; quem diz é o 'não carregou'
    const outros = errosDisco.filter((t) => !/woff2|CORS/i.test(t) && !/^console: Failed to load resource: net::ERR_FAILED$/.test(t));
    conferir(errosDisco.filter((t) => t.startsWith('não carregou')).every((t) => /\.woff2$/.test(t)), 'do disco, só a letra do grifo deixa de carregar', errosDisco);
    conferir(outros.length === 0, 'nenhum erro além da letra do grifo, que o Chrome barra no disco', outros);
    await disco.close();
  } finally {
    await navegador.close();
    await site.fechar();
  }

  console.log(achados.length ? `\n${achados.length} de ${feitos} falharam.` : `\n${feitos} de ${feitos} ok.`);
  process.exit(achados.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
