// Homio Stay: os casos da varredura: situações de uso
//
// Quem navega pelo teclado, deita o celular, usa o alto contraste do Windows,
// imprime, sai e volta pelo navegador, chega por um link quebrado, está sem
// JavaScript ou tem um celular lento. Cada caso abre a página no Chrome sem
// janela, faz o que só o navegador de fora consegue (tecla de verdade, tela
// deitada, mídia de impressão, histórico, processador freado) e mede dentro da
// página com o casos.js desta pasta. Cada medida diz "DEFEITO", "ok" ou "nota"
// (só um número, ou uma pendência combinada, que não derruba a saída: hoje, a
// imagem do link compartilhado, que espera a página ter endereço público).
//
// Como se roda, de qualquer pasta (precisa do Chrome e, uma vez, de
// `npm install --prefix scripts/sonda`):
//   node scripts/varrer/casos.cjs                        todos os casos
//   node scripts/varrer/casos.cjs --lista                só mostra quais são
//   node scripts/varrer/casos.cjs menu-teclado,imprimir  só estes
//   node scripts/varrer/casos.cjs --site https://endereco-publicado/
//                                                        no endereço publicado
//   node scripts/varrer/casos.cjs imprimir --pasta C:/Temp/copia
//                                                        outra cópia da página (ver scripts/chrome.cjs)
//
// O relatório sai no terminal e em .tmp/varrer/casos.txt; o PDF da impressão, as
// fotos das folhas dele e as fotos sem JavaScript, em .tmp/varrer/. Sai com
// código 1 se houver defeito.
//
// Mede tempo: rodar com o computador livre (no máximo três testes juntos).

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { abrir: abrirChrome, servir, esperar: dormir, RAIZ } = require('../chrome.cjs');

const SAIDA = path.join(RAIZ, '.tmp', 'varrer');
const ROTEIRO = fs.readFileSync(path.join(__dirname, 'casos.js'), 'utf8');
const args = process.argv.slice(2);
const site = args.includes('--site') ? args.splice(args.indexOf('--site'), 2)[1] : '';
let PAGINA = site; // sem --site, o endereço do servidor local, que só existe depois de ligado
fs.mkdirSync(SAIDA, { recursive: true });

// O endereço da página com mais um pedaço, depois de "?" ou de "&"
const com = (resto) => PAGINA + (PAGINA.includes('?') ? '&' : '?') + resto;

// O arquivo de interface/ ainda é só o esqueleto ("a escrever")? Sem os comentários, não sobra código
function esqueleto(nome) {
  try {
    const codigo = fs.readFileSync(path.join(RAIZ, 'interface', nome), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s+/g, '');
    return codigo.length < 90;
  } catch (e) { return true; }
}

/* ── O navegador ── */
let browser = null;
let page = null;
let cdp = null;

async function ligar(extras = []) {
  browser = await abrirChrome({ largura: 1440, altura: 900, args: extras });
  page = await browser.newPage();
  cdp = await page.createCDPSession();
  await page.evaluateOnNewDocument(ROTEIRO);
}
async function desligar() {
  if (browser) await browser.close().catch(() => {});
  browser = null;
}

// Uma conta dentro da página, que não espera mais de um minuto (página travada não segura a rodada)
function js(conta) {
  let relogio;
  const estouro = new Promise((_, falha) => { relogio = setTimeout(() => falha(new Error('a página não respondeu em 60 s')), 60000); });
  return Promise.race([page.evaluate(conta), estouro]).finally(() => clearTimeout(relogio));
}
// Espera com sondagem (o waitForFunction do puppeteer não resolve neste Chrome)
async function esperar(condicao, prazo = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < prazo) {
    if (await page.evaluate(`!!(${condicao})`).catch(() => false)) return true;
    await dormir(150);
  }
  return false;
}
const midia = (tipo = '', preferencias = {}) => cdp.send('Emulation.setEmulatedMedia', { media: tipo, features: Object.entries(preferencias).map(([name, value]) => ({ name, value })) });
const tamanho = (largura, altura, celular) => page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
const abrir = (endereco) => page.goto(endereco, { waitUntil: 'load' });
const foto = (nome) => page.screenshot({ path: path.join(SAIDA, nome), captureBeyondViewport: false }).catch(() => {});
async function tecla(nome) {
  await page.keyboard.press(nome);
  await dormir(80);
}

// Página nova, num tamanho, sem nada do caso anterior
async function novo(largura, altura, celular) {
  await page.setJavaScriptEnabled(true);
  await page.emulateCPUThrottling(null);
  await midia();
  await tamanho(largura, altura, celular);
  await abrir(PAGINA);
}

/* ── O relatório ── */
const resultados = [];
let atual = '';
// r: { defeito, detalhe } e, se for só uma medida sem certo ou errado, nota: true
function resultado(onde, r) {
  const tipo = r.nota ? 'nota' : r.defeito ? 'defeito' : 'ok';
  const marca = { defeito: 'DEFEITO', ok: 'ok     ', nota: 'nota   ' }[tipo];
  resultados.push({ tipo, linha: `${marca}  ${atual} (${onde}): ${r.detalhe}` });
  console.log(`${marca}  ${atual.padEnd(18)} ${onde.padEnd(22)} ${r.detalhe}`);
}

/* ── O papel ── */
// O PDF como o navegador imprime por padrão: papel A4, sem os fundos
async function imprimir(nome) {
  const { data } = await cdp.send('Page.printToPDF', { printBackground: false, paperWidth: 8.27, paperHeight: 11.69 });
  const arquivo = path.join(SAIDA, nome);
  fs.writeFileSync(arquivo, Buffer.from(data, 'base64'));
  return arquivo;
}

// Fotografa cada folha de um PDF com o leitor do próprio Chrome e mede a tinta do
// miolo dela (a fração de pontos que não são brancos; na primeira folha, só abaixo
// do logo, que sai sempre). O texto pode estar dentro do PDF e não ser desenhado:
// só a foto mostra o papel.
async function folhasDoPdf(arquivo, prefixo) {
  const folhas = (fs.readFileSync(arquivo, 'latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  const emBranco = [];
  const semFoto = [];
  const mesa = await browser.newPage();
  for (let n = 1; n <= folhas; n++) {
    let m = null;
    for (const espera of [2500, 5000]) {
      const leitor = await browser.newPage();
      await leitor.setViewport({ width: 900, height: 1273 });
      await leitor.goto(`${pathToFileURL(arquivo).href}#page=${n}&toolbar=0&navpanes=0&view=FitH`, { waitUntil: 'load' }).catch(() => {});
      await dormir(espera);
      const dados = await leitor.screenshot({ encoding: 'base64' });
      await leitor.close();
      fs.writeFileSync(path.join(SAIDA, `${prefixo}-p${n}.png`), Buffer.from(dados, 'base64'));
      m = await mesa.evaluate(async (d64, folha) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + d64;
        await img.decode();
        const tela = document.createElement('canvas');
        tela.width = img.width; tela.height = img.height;
        const lapis = tela.getContext('2d');
        lapis.drawImage(img, 0, 0);
        const d = lapis.getImageData(0, 0, tela.width, tela.height).data;
        const branco = (x, y) => { const i = (y * tela.width + x) * 4; return d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235; };
        const x0 = Math.round(tela.width * 0.08), x1 = Math.round(tela.width * 0.92);
        const y0 = Math.round(tela.height * (folha === 1 ? 0.11 : 0.04)), y1 = Math.round(tela.height * 0.93);
        let tinta = 0, total = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { total++; if (!branco(x, y)) tinta++; }
        // Folha desenhada: a beirada da foto é o fundo escuro do leitor e, logo ao lado, vem a margem branca do papel
        const meio = Math.round(tela.height / 2);
        return { tinta: tinta / total, papel: !branco(2, meio) && branco(30, meio) };
      }, dados, n);
      if (m.papel) break;
    }
    if (!m.papel) semFoto.push(n);
    else if (m.tinta < 0.001) emBranco.push(n);
  }
  await mesa.close();
  return { folhas, emBranco, semFoto };
}

/* ── Os casos ── */
const reais = (n) => 'R$ ' + n.toLocaleString('pt-BR');

const casos = {
  'menu-teclado': ['Menu do cabeçalho pelo teclado: abrir com Enter, seguir com Tab, fechar com Esc', async () => {
    await novo(900, 800, false);
    if (!await js('__casos.focarMenu()')) { resultado('900 px', { defeito: true, detalhe: 'o botão do menu não recebeu o foco' }); return; }
    await tecla('Enter'); await dormir(800);
    await tecla('Tab'); await dormir(200);
    resultado('900 px', await js('__casos.menuTeclado()'));
    // Dando voltas com o Tab: o foco não pode parar na página, que está atrás do painel
    for (let n = 0; n < 16; n++) await tecla('Tab');
    await dormir(300);
    resultado('900 px, voltas', await js('__casos.menuDepoisDosTabs(16)'));
    await tecla('Escape'); await dormir(600);
    resultado('900 px, Esc', await js('__casos.menuDepoisDoEsc()'));
  }],

  'menu-deitado': ['Menu com o celular deitado: todos os itens ao alcance?', async () => {
    for (const [l, a] of [[844, 390], [667, 375], [568, 320]]) {
      await novo(l, a, true);
      resultado(`${l} × ${a}`, await js('__casos.menuDeitado()'));
    }
  }],

  'duvida-teclado': ['Dúvidas pelo teclado: Tab chega, Enter abre, Espaço fecha', async () => {
    await novo(1440, 900, false);
    if (!await js('__casos.focarDuvida(0)')) { resultado('1440 px', { defeito: true, detalhe: 'a primeira pergunta não recebeu o foco' }); return; }
    await tecla('Tab'); await dormir(200);
    const chegou = await js('__casos.duvida(1)');
    await tecla('Enter'); await dormir(1000);
    const abriu = await js('__casos.duvida(1)');
    await tecla('Space'); await dormir(1000);
    // A mola anda por quadro: com o computador ocupado, fechar leva mais de 1 s
    await esperar('!document.querySelectorAll(".pergunta")[1].open', 4000);
    const fechou = await js('__casos.duvida(1)');
    await tecla('Tab'); await dormir(200);
    const seguinte = await js('__casos.duvida(2)');
    const falhas = [];
    if (!chegou.focoNela) falhas.push(`o Tab foi para ${chegou.foco}, e não para a segunda pergunta`);
    if (!chegou.marca) falhas.push('a pergunta recebe o foco sem marca visível');
    if (!abriu.aberta || abriu.resposta < 40) falhas.push('Enter não abriu a resposta');
    if (!abriu.focoNela) falhas.push('o foco saiu da pergunta ao abrir');
    if (fechou.aberta) falhas.push('Espaço não fechou a resposta');
    if (fechou.abertas !== 1) falhas.push(`ficaram ${fechou.abertas} dúvidas abertas (o certo é só a primeira)`);
    if (!seguinte.focoNela) falhas.push(`o Tab seguinte foi para ${seguinte.foco}, e não para a terceira pergunta`);
    resultado('1440 px', { defeito: falhas.length, detalhe: falhas.length ? 'FALHAS: ' + falhas.join('; ')
      : `o Tab chegou à segunda pergunta, com a marca de foco à vista; Enter abriu ${abriu.resposta} px de resposta e o foco ficou nela; Espaço fechou; o Tab seguinte foi para a terceira` });
  }],

  'conta-teclado': ['A conta da comissão pelo teclado: seta, Home e End mudam a diária, e os valores acompanham', async () => {
    await novo(1440, 900, false);
    if (esqueleto('conta.js')) { resultado('1440 px', { nota: true, detalhe: 'ainda não implementado: interface/conta.js é só o esqueleto' }); return; }
    if (!await js('__casos.focarConta()')) { resultado('1440 px', { defeito: true, detalhe: 'o controle da diária (#conta-diaria) não recebeu o foco' }); return; }
    // Lê a conta depois de a mola assentar: igual por meio segundo, até 6 s
    const assentada = async () => {
      let ultima = '';
      let desde = Date.now();
      for (const t0 = Date.now(); Date.now() - t0 < 6000;) {
        const agora = JSON.stringify(await js('__casos.conta()'));
        if (agora !== ultima) { ultima = agora; desde = Date.now(); } else if (Date.now() - desde >= 500) break;
        await dormir(100);
      }
      return JSON.parse(ultima);
    };
    const inicio = await assentada();
    const passos = [];
    for (const [nome, espera] of [['ArrowRight', 'um passo a mais'], ['Home', 'o mínimo'], ['End', 'o máximo']]) {
      await tecla(nome);
      passos.push([nome, espera, await assentada()]);
    }
    await foto('conta-teclado.png');
    const falhas = [];
    const lidos = [];
    for (const [nome, espera, c] of passos) {
      // 85% para o dono e 15% para a OTA; meio real pode ir para um lado ou para o outro
      const certa = c.diaria === c.valor && c.direta === c.valor && c.voce + c.ota === c.valor && Math.abs(c.voce - c.valor * 0.85) <= 0.51;
      if (!certa) falhas.push(`depois de ${nome} (controle em ${c.valor}) a conta mostra diária ${reais(c.diaria)}, ${reais(c.voce)} para você, ${reais(c.ota)} para a OTA e ${reais(c.direta)} pelo site`);
      lidos.push(`${nome} (${espera}): ${reais(c.valor)} = ${reais(c.voce)} + ${reais(c.ota)}`);
    }
    const [seta, home, fim] = passos.map((p) => p[2]);
    if (seta.valor <= inicio.valor) falhas.push(`a seta para a direita não aumentou a diária (${inicio.valor} → ${seta.valor})`);
    if (home.valor >= seta.valor || fim.valor <= home.valor) falhas.push(`Home e End não levaram ao mínimo e ao máximo (${home.valor} e ${fim.valor})`);
    if (!fim.foco) falhas.push('o foco saiu do controle');
    resultado('1440 px', { defeito: falhas.length, detalhe: falhas.length ? 'FALHAS: ' + falhas.join('; ')
      : `de ${reais(inicio.valor)}: ${lidos.join('; ')}; o controle diz "${fim.dito || '(sem aria-valuetext)'}"; marca de foco: ${fim.marca ? 'sim, no próprio controle' : fim.bolinha ? 'sim, na bolinha do controle (regra de :focus-visible nas folhas de estilo)' : 'NÃO ACHEI (ver .tmp/varrer/conta-teclado.png)'}` });
  }],

  'numero-celular': ['O "+40" da faixa de reservas no celular: conta só quando aparece?', async () => {
    await novo(390, 844, true);
    resultado('390 px', await js('__casos.numeroNoCelular()'));
  }],

  'botao-com-mouse': ['Botão roxo com o mouse em cima: o texto continua legível?', async () => {
    const botao = "'.hero__acoes .btn--primary'";
    await novo(1440, 900, false);
    await js('__casos.pronto()');
    await dormir(1600);
    const antes = await js(`__casos.contrasteDe(${botao})`);
    const m = await js(`__casos.meio(${botao})`);
    await page.mouse.move(m.x, m.y); await dormir(700);
    const c = await js(`__casos.contrasteDe(${botao})`);
    await page.mouse.move(5, 500);
    resultado('1440 px', { defeito: c.taxa < c.minimo,
      detalhe: `${c.nome}: parado, contraste ${antes.taxa.toFixed(2)}; com o mouse em cima, texto ${c.texto} sobre ${c.fundo}: ${c.taxa.toFixed(2)} (mínimo ${c.minimo}, letra de ${c.tamanho} px)` });
  }],

  'alto-contraste': ['Alto contraste do Windows (cores forçadas): algo some?', async () => {
    await novo(390, 844, true);
    await midia('', { 'forced-colors': 'active' });
    await page.reload({ waitUntil: 'load' });
    resultado('390 px', await js('__casos.altoContraste()'));
    await foto('alto-contraste-390.png');
    await midia();
  }],

  letra: ['Letras da página (Montserrat e o grifo dos títulos): carregam nos pesos que a página usa?', async () => {
    await cdp.send('Network.clearBrowserCache');
    await novo(1440, 900, false);
    resultado('1440 px', await js('__casos.letra()'));
  }],

  imprimir: ['Imprimir ou salvar em PDF, no meio da leitura', async () => {
    await novo(1440, 900, false);
    await js('__casos.irPara(1500)');
    // Os números que contam levam 1,8 s do zero ao fim quando aparecem: esta medida
    // espera a contagem acabar (a de quem imprime no meio dela vem depois)
    await dormir(2600);
    await midia('print');
    await dormir(400);
    const r = await js('__casos.impressao()');
    const arquivo = await imprimir('impressao.pdf');
    await midia();
    const f = await folhasDoPdf(arquivo, 'impressao');
    let papel = `${f.folhas} folhas, todas com tinta`;
    if (f.emBranco.length) papel = `FOLHA EM BRANCO: a ${f.emBranco.join(', a ')} de ${f.folhas} (na primeira, sobra só o logo)`;
    if (f.semFoto.length) papel += `; o leitor não desenhou a folha ${f.semFoto.join(', ')}`;
    resultado('1440 px', { defeito: r.defeito || f.emBranco.length || !f.folhas,
      detalhe: `${r.detalhe}; papel: ${papel} (PDF e fotos em .tmp/varrer/impressao*)` });

    // Quem manda imprimir bem na hora em que o número está contando
    await novo(1440, 900, false);
    await js('__casos.pronto()');
    await js('__casos.irAoNumero()');
    if (await esperar('document.querySelector(\'[data-contar] [aria-hidden="true"]\')')) {
      await midia('print');
      await dormir(150);
      const n = await js('__casos.numerosNoPapel()');
      await imprimir('impressao-contando.pdf');
      resultado('contando', n);
      await midia();
    } else {
      resultado('contando', { defeito: true, detalhe: 'a contagem não começou a tempo de medir' });
    }
  }],

  voltar: ['Sair da página e voltar pelo navegador: a leitura continua no lugar?', async () => {
    // Duas situações: o navegador devolve a página guardada como estava, ou abre de
    // novo. A segunda medida roda num Chrome com a guarda de páginas desligada,
    // que é o que acontece quando o navegador decide não guardar.
    for (const semGuardar of [false, true]) {
      if (semGuardar) { await desligar(); await ligar(['--disable-features=BackForwardCache']); }
      await novo(1440, 900, false);
      const y = await js("__casos.irPara('fim')");
      await js('__casos.sair()');
      await abrir(com('outra=1'));
      await dormir(800);
      await js('setTimeout(() => history.back(), 0)');
      if (!await esperar('window.__casos && __casos.chegada() && !location.search.includes("outra")')) throw new Error('a página não voltou');
      await dormir(2500);
      const e = await page.evaluate(() => ({
        y: Math.round(scrollY),
        chegada: window.__casos.chegada(),
        tipo: (performance.getEntriesByType('navigation')[0] || {}).type,
        escondidos: [...document.querySelectorAll('[data-revelar]')].filter((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2 && parseFloat(getComputedStyle(el).opacity) < 0.99; }).length,
      }));
      const falhas = [];
      if (Math.abs(e.y - y) > 5) falhas.push('perdeu o lugar');
      if (e.escondidos) falhas.push(`${e.escondidos} blocos da tela ainda invisíveis`);
      if (semGuardar && e.chegada === 'guardada') falhas.push('a medida não conseguiu impedir a guarda');
      const como = e.chegada === 'guardada' ? 'devolvida pelo navegador como estava' : `aberta de novo (chegada "${e.tipo}")`;
      resultado(`1440 px, ${semGuardar ? 'página aberta de novo' : 'como o navegador quiser'}`, { defeito: falhas.length,
        detalhe: `leitura no fim da página (${y} px); depois de ir para outra página e voltar pelo navegador, a página foi ${como} e ficou em ${e.y} px${falhas.length ? ': ' + falhas.join('; ') : ''}` });
    }
    // Recarregar continua começando do topo
    await page.reload({ waitUntil: 'load' });
    await dormir(2500);
    const topo = await js('Math.round(scrollY)');
    resultado('1440 px, recarregar', { defeito: topo > 5, detalhe: `recarregar no fim da leitura abriu a página em ${topo} px (o certo é o topo)` });
    // Os casos seguintes voltam ao Chrome de sempre
    await desligar();
    await ligar();
  }],

  'ancora-quebrada': ['Endereço com # malformado ou que não existe (ex.: link colado pela metade)', async () => {
    for (const ancora of ['#%', '#nao-existe']) {
      await novo(1440, 900, false);
      await abrir(com(`a=${ancora.length}${ancora}`));
      const erros = await js('__casos.pronto().then(() => __casos.erros())');
      await dormir(1500);
      const e = await js('({ classes: document.documentElement.className, y: Math.round(scrollY) })');
      resultado(`1440 px, ${ancora}`, { defeito: erros.length || e.y > 5 || !/\bpronto\b/.test(e.classes),
        detalhe: `aberta com ${ancora} no fim do endereço: ${erros.length ? `erro de JavaScript (${erros[0]})` : 'nenhum erro'}; a página abriu (classes "${e.classes}") e ficou em ${e.y} px` });
    }
  }],

  'sem-js': ['Sem JavaScript (ou com script bloqueado): dá para ler e navegar?', async () => {
    await midia();
    for (const [l, a, celular] of [[390, 844, true], [900, 800, false], [1440, 900, false]]) {
      await tamanho(l, a, celular);
      await page.setJavaScriptEnabled(false);
      await abrir(com(`semjs=${l}`));
      await dormir(3000);
      const e = await page.evaluate(() => {
        const q = (s) => [...document.querySelectorAll(s)];
        const aVista = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
        const largura = document.documentElement.clientWidth;
        const lido = (s) => { const el = document.querySelector(s); return el ? el.textContent.replace(/\s+/g, ' ').trim() : '(sem ' + s + ')'; };
        return {
          classes: document.documentElement.className,
          escondidos: q('[data-revelar]').filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length,
          apagados: q('.hero__texto .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova, .mapa')
            .filter((el) => el.getClientRects().length > 0 && parseFloat(getComputedStyle(el).opacity) < 0.5).length,
          numeros: q('[data-contar]').map((el) => el.textContent.trim()).join(', '),
          conta: [lido('.conta__diaria'), lido('.conta__voce'), lido('.conta__ota'), lido('.conta__direta')].join(' / '),
          controle: aVista(document.querySelector('#conta-diaria')),
          setas: q('.seta').filter(aVista).length,
          abertas: q('.pergunta[open]').length,
          atalhos: q('.hero__acoes a').filter((x) => aVista(x) && document.querySelector(x.getAttribute('href'))).length,
          botaoMenu: aVista(document.querySelector('.cabecalho__abrir')),
          cabecalho: getComputedStyle(document.querySelector('.cabecalho')).position + ', ' + document.querySelector('.cabecalho').offsetHeight + ' px',
          paraOLado: document.documentElement.scrollWidth - largura,
        };
      });
      await foto(`sem-js-${l}.png`);
      // A dúvida é um <details> do navegador: abre com um clique de verdade, sem script.
      // Sem JavaScript a página rola macio (scroll-behavior: smooth): o salto é pedido
      // "instant" e o lugar do clique só é lido com a página já parada
      await js("document.querySelectorAll('.pergunta summary')[2].scrollIntoView({ block: 'center', behavior: 'instant' })");
      await dormir(400);
      const m = await js("(() => { const c = document.querySelectorAll('.pergunta summary')[2].getBoundingClientRect(); return { x: Math.round(c.left + 40), y: Math.round(c.top + c.height / 2) }; })()");
      await page.mouse.click(m.x, m.y); await dormir(500);
      const abriu = await js("document.querySelectorAll('.pergunta')[2].open");
      const partes = [];
      if (e.escondidos) partes.push(`${e.escondidos} blocos invisíveis`);
      if (e.apagados) partes.push(`${e.apagados} partes do topo apagadas`);
      if (e.numeros !== '+40, 48 h') partes.push(`números fora do valor final (${e.numeros})`);
      if (e.conta !== 'R$ 500 / R$ 425 / R$ 75 / R$ 500') partes.push(`a conta não mostra a diária padrão (${e.conta})`);
      if (e.controle) partes.push('o controle da conta aparece, e sem JavaScript não muda nada');
      if (e.setas) partes.push(`${e.setas} setas do carrossel à vista, e sem JavaScript não passam nada`);
      if (e.abertas !== 1) partes.push(`${e.abertas} dúvidas abertas ao chegar (o certo é uma)`);
      if (!abriu) partes.push('a dúvida não abre com o clique');
      if (e.paraOLado > 1) partes.push(`rola ${e.paraOLado} px para o lado`);
      if (e.atalhos !== 2) partes.push(`${e.atalhos} botões do topo levando a uma seção (o certo são dois)`);
      if (e.botaoMenu) partes.push('o botão do menu aparece mas não abre nada');
      resultado(`${l} px`, { defeito: partes.length,
        detalhe: `classes "${e.classes}"; ${partes.length ? partes.join('; ') : 'tudo à vista, com os números no valor final e a conta em R$ 500 / R$ 425 / R$ 75, sem o controle; os dois botões do topo levam a uma seção; sem botão de menu nem setas que não fariam nada; a dúvida abre com o clique'}; cabeçalho ${e.cabecalho} (foto em .tmp/varrer/sem-js-${l}.png)` });
    }
    await page.setJavaScriptEnabled(true);
  }],

  'previa-do-link': ['A imagem do link compartilhado (og:image): existe e tem 1200 × 630 px? (nota enquanto a página não tem endereço)', async () => {
    await novo(1440, 900, false);
    resultado('<head>', await js('__casos.previaDoLink()'));
  }],

  peso: ['Peso da página pela rede (nota)', async () => {
    await cdp.send('Network.clearBrowserCache');
    await novo(1440, 900, false);
    resultado('1440 px', { nota: true, detalhe: (await js('__casos.peso()')).detalhe });
  }],

  rolagem: ['Custo da rolagem num celular simples (processador 4× mais lento)', async () => {
    await novo(390, 844, true);
    await js('__casos.pronto()');
    await page.emulateCPUThrottling(4);
    await dormir(1500);
    // Parada no topo, por 3 s; depois, rolando a página inteira em 6 s
    const p0 = await page.metrics(); await dormir(3000); const p1 = await page.metrics();
    const f = await js('__casos.rolarMedindo(6000)');
    const p2 = await page.metrics();
    await page.emulateCPUThrottling(null);
    const parada = (p1.TaskDuration - p0.TaskDuration) / 3 * 100;
    const tempo = Math.max(0.001, p2.Timestamp - p1.Timestamp);
    const parte = (campo) => (p2[campo] - p1[campo]) / tempo * 100;
    resultado('390 px', { defeito: f.longos > f.quadros * 0.1,
      detalhe: `parada, a página ocupa ${parada.toFixed(0)}% do processador; rolando a página inteira em 6 s, ${parte('TaskDuration').toFixed(0)}% (script ${parte('ScriptDuration').toFixed(0)}%, layout e estilo ${(parte('LayoutDuration') + parte('RecalcStyleDuration')).toFixed(0)}%); ${f.quadros} quadros, em média ${f.media.toFixed(0)} ms cada, 95% até ${f.p95.toFixed(0)} ms, o pior ${f.pior.toFixed(0)} ms, ${f.longos} acima de 50 ms` });
  }],
};

if (args.includes('--lista')) {
  for (const [chave, [oQue]] of Object.entries(casos)) console.log(`${chave.padEnd(18)} ${oQue}`);
  process.exit(0);
}
const pedidos = args[0] ? args[0].split(/[,\s]+/).filter(Boolean) : Object.keys(casos);
const desconhecidos = pedidos.filter((p) => !casos[p]);
if (desconhecidos.length) { console.error(`Caso desconhecido: ${desconhecidos.join(', ')}. Veja a lista com --lista.`); process.exit(1); }

(async () => {
  const local = site ? null : await servir();
  if (local) PAGINA = local.url + 'index.html';
  let versao = '';
  try {
    await ligar();
    versao = await browser.version();
    for (const chave of pedidos) {
      atual = chave;
      try { await casos[chave][1](); } catch (e) {
        resultado('não rodou', { defeito: true, detalhe: 'o caso parou no meio: ' + e.message.split('\n')[0] });
        // Página travada (ou Chrome caído) não serve para o caso seguinte: abre outro
        await desligar();
        await ligar();
      }
    }
  } finally {
    await desligar();
    if (local) await local.fechar();
  }
  const defeitos = resultados.filter((r) => r.tipo === 'defeito').length;
  const notas = resultados.filter((r) => r.tipo === 'nota').length;
  fs.writeFileSync(path.join(SAIDA, 'casos.txt'), [`Casos da varredura da Homio Stay em ${PAGINA}, ${new Date().toLocaleString('pt-BR')}, ${versao}`, '', ...resultados.map((r) => r.linha)].join('\n'));
  console.log(`\n${defeitos} defeito(s) e ${notas} nota(s) em ${resultados.length} medidas de ${pedidos.length} caso(s). Relatório em ${SAIDA}`);
  process.exitCode = defeitos ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
