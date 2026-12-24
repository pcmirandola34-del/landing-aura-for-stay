// Homio Stay: a conferência da página: o combinado funciona?
//
// Abre a página no Chrome sem janela e passa item por item do roteiro
// (roteiro.js, nesta pasta, que roda dentro da página): estrutura, os dados que
// vêm do site do Aura (preços, prazos, depoimentos, perguntas), o que não pode
// aparecer, links, botão de idioma e página em inglês, topo, conta da comissão, carrossel, planos, dúvidas, agendar,
// rolagem, menu, e as situações de fora: recarregar, janela mudando de tamanho,
// celular, link direto, "reduzir movimento", sem JavaScript e abrir do disco.
// Os valores que a página tem de mostrar ficam numa lista só, DADOS_DO_AURA, no
// começo do roteiro.js: mudou preço, é lá.
//
// Como se roda, de qualquer pasta (precisa do Chrome e, uma vez, de
// `npm install --prefix scripts/sonda`):
//   node scripts/conferir/conferir.cjs                todos os itens (uns 5 minutos)
//   node scripts/conferir/conferir.cjs --leitura      só o que se lê sem esperar nada:
//                                                     estrutura, dados do Aura, o que não
//                                                     pode aparecer, links e idioma (segundos)
//   node scripts/conferir/conferir.cjs --pasta C:/Temp/copia
//                                                     outra cópia da página (ver scripts/chrome.cjs)
//
// Cada linha diz "ok", "FALHOU" ou "AVISO" (parte da página que ainda não foi
// feita: não derruba a rodada). O relatório sai no terminal e em
// .tmp/conferir/relatorio.txt; as fotos dos momentos principais, em
// .tmp/conferir/. Sai com código 1 se algo falhar.
//
// Mede tempo: rodar com o computador livre (no máximo três testes juntos). Se um
// item de movimento falhar com a máquina ocupada, repetir antes de mexer no código.

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { abrir, servir, esperar, endereco, RAIZ } = require('../chrome.cjs');

const SAIDA = path.join(RAIZ, '.tmp', 'conferir');
const ROTEIRO = fs.readFileSync(path.join(__dirname, 'roteiro.js'), 'utf8');
const PRAZO = 120000; // um item não passa disto: página travada não segura a rodada
fs.mkdirSync(SAIDA, { recursive: true });

// A pasta fica no OneDrive, que às vezes segura o arquivo por um instante
function gravar(arquivo, conteudo) {
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(arquivo, conteudo); return; } catch (e) {
      if (vez >= 4 || !['EBUSY', 'EPERM'].includes(e.code)) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 2000);
    }
  }
}

// O arquivo de interface/ ainda é só o esqueleto ("a escrever")? Sem os comentários, não sobra código
function esqueleto(nome) {
  try {
    const codigo = fs.readFileSync(path.join(RAIZ, 'interface', nome), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s+/g, '');
    return codigo.length < 90;
  } catch (e) { return true; }
}

// --leitura: só os itens que leem a página parada (não medem tempo nem movimento)
const SO_LEITURA = process.argv.includes('--leitura');
class FimDaLeitura extends Error {}

const resultados = [];
function anotar(item, onde, res) {
  const tipo = !res.ok ? 'FALHOU' : res.aviso ? 'AVISO' : 'ok';
  resultados.push({ item, onde, tipo, detalhe: res.detalhe });
  console.log(`${tipo.padEnd(6)}  ${item.padEnd(32)} ${onde.padEnd(26)} ${res.detalhe}`);
}

function comPrazo(promessa, oQue) {
  let relogio;
  const estouro = new Promise((_, falha) => { relogio = setTimeout(() => falha(new Error(`passou de ${PRAZO / 1000} s (${oQue})`)), PRAZO); });
  return Promise.race([promessa, estouro]).finally(() => clearTimeout(relogio));
}

(async () => {
  const site = await servir();
  const SITE = site.url + 'index.html';
  const navegador = await abrir({ largura: 1440, altura: 900 });
  let versao = '';
  try {
    versao = await navegador.version();
    const page = await navegador.newPage();
    await page.evaluateOnNewDocument(ROTEIRO);
    const tamanho = (largura, altura, celular) => page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
    const ir = (url) => page.goto(url, { waitUntil: 'load' });
    const rodar = (nome, ...args) => comPrazo(page.evaluate((n, a) => window.__conferir[n](...a), nome, args), nome);
    const conferir = async (item, onde, nome, ...args) => {
      let res;
      try { res = await rodar(nome, ...args); } catch (e) { res = { ok: false, detalhe: 'parou: ' + e.message.split('\n')[0] }; }
      anotar(item, onde, res);
    };
    const foto = async (nome) => {
      try { await page.screenshot({ path: path.join(SAIDA, nome + '.png'), captureBeyondViewport: false }); } catch (e) { console.log(`        (a foto ${nome}.png não saiu: ${e.message.split('\n')[0]})`); }
    };
    const semMapa = esqueleto('mapa.js');
    const semConta = esqueleto('conta.js');

    // ── No computador ──
    await tamanho(1440, 900, false);
    let onde = 'computador, 1440 px';
    await ir(SITE);
    // A ordem importa: os dados são lidos antes de qualquer item mexer na conta, e os
    // números da faixa de reservas contam uma vez só por carga, então vêm antes de
    // quem rola a página inteira
    await conferir('Abrir pelo servidor', onde, 'carregou');
    await conferir('Estrutura', onde, 'estrutura');
    await conferir('Dados do Aura: planos', onde, 'dadosPlanos');
    await conferir('Dados do Aura: conta e frases', onde, 'dadosFrases');
    await conferir('Dados do Aura: depoimentos', onde, 'dadosDepoimentos');
    await conferir('Depoimentos literais', onde, 'depoimentosLiterais');
    await conferir('Dados do Aura: perguntas', onde, 'dadosPerguntas');
    await conferir('O que não pode aparecer', onde, 'proibido');
    await conferir('Links', onde, 'links');
    await conferir('Botão de idioma', onde, 'idioma');
    // A página em inglês (en/index.html) sai do index.html e do dicionário: quem diz se
    // ela ficou para trás é o próprio gerador dela. O clique de verdade, de um idioma ao
    // outro, é provado à parte: node scripts/idioma/provar.cjs
    {
      const g = spawnSync(process.execPath, [path.join(__dirname, '..', 'idioma', 'ingles.cjs'), '--conferir', '--pasta', RAIZ], { encoding: 'utf8', env: { ...process.env, HOMIO_PASTA: '' } });
      const dito = ((g.stdout || '') + (g.stderr || '')).trim().split('\n').map((l) => l.trim()).filter(Boolean);
      anotar('Página em inglês', 'en/index.html', { ok: g.status === 0, detalhe: dito.slice(0, 3).join(' ') || `o gerador saiu com código ${g.status}` });
    }
    if (SO_LEITURA) throw new FimDaLeitura();
    await conferir('Entrada do topo', onde, 'topo');
    await foto('topo');
    await conferir('Mouse inclina o mapa', onde, 'mapa', semMapa);
    await conferir('Cabeçalho e anel', onde, 'cabecalho');
    await foto('cabecalho');
    await conferir('Plataforma', onde, 'plataforma');
    await foto('plataforma');
    await conferir('Números que contam', onde, 'numeros');
    await conferir('Conta da comissão', onde, 'conta', semConta);
    await foto('conta');
    await conferir('Reservas diretas', onde, 'reservas');
    await foto('reservas');
    await conferir('Problema e depoimentos', onde, 'depoimento');
    await foto('depoimento');
    await conferir('Para quem', onde, 'paraQuem');
    await conferir('Carrossel das ferramentas', onde, 'carrossel');
    await foto('carrossel');
    await conferir('Planos', onde, 'planos');
    await foto('planos');
    await conferir('Dúvidas abrem e fecham', onde, 'duvidas');
    await foto('duvidas');
    await conferir('Agendar', onde, 'agendar');
    await foto('agendar');
    await conferir('Rolagem até a seção e roda', onde, 'rolagem');
    await conferir('Voltar ao topo', onde, 'voltarAoTopo');
    await conferir('Um menu só, o da Homio', onde, 'menuSo');
    await conferir('Sem erro de JavaScript', onde, 'semErros');

    // ── A primeira tela num notebook comum ──
    await tamanho(1366, 768, false);
    await ir(SITE);
    await conferir('Primeira tela', 'computador, 1366 × 768', 'primeiraTela');
    await foto('primeira-tela-1366');

    // ── Recarregar no meio da página ──
    await tamanho(1440, 900, false);
    await ir(SITE);
    await rodar('irPara', 1500);
    await page.reload({ waitUntil: 'load' });
    await conferir('Recarregar no meio', onde, 'recarregou');

    // ── Janela mudando de tamanho, como quem arrasta a borda ──
    async function redimensionar(nome) {
      try {
        await tamanho(1440, 900, false);
        await ir(SITE);
        await rodar('prepararLeitura');
        const marca = await rodar('marcarLeitura');
        let maior = 0;
        let pior = 0;
        let sobra = 0;
        let semAviso = 0;
        const layouts = {};
        const larguras = [];
        for (let l = 1440; l >= 400; l -= 40) larguras.push(l);
        for (let l = 440; l <= 1440; l += 40) larguras.push(l);
        for (const l of larguras) {
          await tamanho(l, 900, false);
          const medida = await rodar('desvioAssentado', l);
          // A página não chegou a ser avisada desta largura em 5 s: é o computador ocupado, e a medida não vale
          if (!medida.tratou) { semAviso++; continue; }
          const d = medida.desvio;
          if (d > maior) { maior = d; pior = l; }
          if ([1000, 920, 840, 480].includes(l) && !layouts[l]) {
            // Os blocos deslizam até o lugar novo em até 0,9 s (interface/adaptacao.js): só se mede depois
            await esperar(900);
            layouts[l] = await rodar('layout');
            sobra = Math.max(sobra, layouts[l].sobra);
          }
        }
        await esperar(1200);
        const final = (await rodar('desvio')).desvio;
        // O arranjo em cada largura é só registro (quem decide é o CSS de cada seção);
        // o que reprova é a leitura sair do lugar ou a página passar da janela
        const por = (campo) => [1000, 920, 840, 480].map((l) => (layouts[l] ? layouts[l][campo] : '?')).join('/');
        anotar('Janela mudando de tamanho', nome, { ok: marca.ok && maior <= 6 && final <= 3 && sobra <= 1,
          detalhe: `${marca.detalhe}; arrastando de 1440 a 400 px e de volta, a leitura saiu no máximo ${maior} px do lugar${maior > 6 ? `, em ${pior} px de largura` : ''} (até 6) e terminou a ${final} px (até 3)${semAviso ? `; ${semAviso} larguras ficaram sem medida (o Chrome não avisou a página a tempo)` : ''}; a página passou da janela em ${sobra} px; ` +
            `em 1000, 920, 840 e 480 px: fichas por tela ${por('fichas')}, planos por linha ${por('planos')}, perfis ${por('perfis')}, cartões de reservas ${por('cartoes')}, colunas de cada par de problema e solução ${por('lados')}, depoimentos por linha ${por('falas')}, mapa à vista ${por('mapa')}` });
      } catch (e) {
        anotar('Janela mudando de tamanho', nome, { ok: false, detalhe: 'parou: ' + e.message.split('\n')[0] });
      }
    }
    await redimensionar('1440 → 400 → 1440 px');

    // ── Celular ──
    await tamanho(390, 844, true);
    onde = 'celular, 390 px';
    await ir(SITE);
    await conferir('Entrada do topo', onde, 'topo');
    await conferir('Primeira tela', 'celular, 390 × 844', 'primeiraTela');
    await foto('celular-topo');
    await conferir('Plataforma', onde, 'plataforma');
    await foto('celular-plataforma');
    await conferir('Números que contam', onde, 'numeros');
    await conferir('Conta da comissão', onde, 'conta', semConta);
    await foto('celular-conta');
    await conferir('Reservas diretas', onde, 'reservas');
    await conferir('Problema e depoimentos', onde, 'depoimento');
    await foto('celular-depoimento');
    await conferir('Para quem', onde, 'paraQuem');
    await conferir('Carrossel das ferramentas', onde, 'carrossel');
    await foto('celular-carrossel');
    await conferir('Planos', onde, 'planos');
    await foto('celular-planos');
    await conferir('Dúvidas abrem e fecham', onde, 'duvidas');
    await conferir('Voltar ao topo', onde, 'voltarAoTopo');
    await conferir('Menu no celular', onde, 'menuCelular');
    await foto('celular-agendar');
    await conferir('Sem erro de JavaScript', onde, 'semErros');

    // ── Link direto para uma seção ──
    await tamanho(1440, 900, false);
    await ir(`${SITE}?direto#planos`);
    await conferir('Link direto para uma seção', '#planos', 'linkDireto', 'planos');

    // ── Reduzir movimento ──
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await ir(SITE);
    await conferir('Reduzir movimento', 'computador, 1440 px', 'reduzido', semConta);
    await redimensionar('reduzir movimento');
    await tamanho(390, 844, true);
    await ir(SITE);
    await conferir('Reduzir movimento', 'celular, 390 px', 'reduzido', semConta);
    await page.emulateMediaFeatures([]);

    // ── Sem JavaScript ──
    // O roteiro não entra sozinho numa página sem JavaScript: é posto depois da carga, e
    // só as funções que não esperam nada rodam (relógio e quadro não andam). Os cliques
    // são de verdade, do mouse
    async function semJavaScript(largura, altura, celular) {
      const nome = `${celular ? 'celular' : 'computador'}, ${largura} px`;
      try {
        await tamanho(largura, altura, celular);
        await page.setJavaScriptEnabled(false);
        await ir(`${SITE}?semjs=${largura}`);
        await esperar(2500);
        await page.evaluate(ROTEIRO);
        const chamar = (funcao, ...args) => page.evaluate((n, a) => window.__conferir[n](...a), funcao, args);
        const visto = await chamar('semJs');
        await foto(`sem-js-${largura}`);
        // Um link do topo leva à seção (o navegador rola macio: espera parar)
        const botao = await chamar('pontoDe', '.hero a[href="#planos"]');
        await page.mouse.click(botao.x, botao.y);
        await esperar(2200);
        const link = await chamar('chegouA', 'planos');
        // A dúvida é um <details> do navegador: abre com o clique
        const pergunta = await chamar('pontoDe', '.pergunta summary', 2);
        await esperar(300);
        await page.mouse.click(pergunta.x, pergunta.y);
        await esperar(500);
        const abriu = await chamar('duvidaAberta', 2);
        anotar('Sem JavaScript', nome, { ok: visto.ok && link.ok && abriu,
          detalhe: `${visto.detalhe}; clique em "Conhecer os planos": ${link.detalhe}${link.ok ? '' : ' (NÃO CHEGOU)'}; a dúvida abre com o clique: ${abriu ? 'sim' : 'NÃO'}` });
      } catch (e) {
        anotar('Sem JavaScript', nome, { ok: false, detalhe: 'parou: ' + e.message.split('\n')[0] });
      } finally {
        await page.setJavaScriptEnabled(true);
      }
    }
    await semJavaScript(1440, 900, false);
    await semJavaScript(390, 844, true);

    // ── Direto do disco, sem servidor ──
    await tamanho(1440, 900, false);
    await ir(endereco('index.html'));
    await conferir('Abrir direto do arquivo', 'file://', 'arquivo');
  } catch (e) {
    if (!(e instanceof FimDaLeitura)) anotar('A conferência', 'parou no meio', { ok: false, detalhe: e.message.split('\n')[0] });
  } finally {
    await navegador.close().catch(() => {});
    await site.fechar();
    const falhas = resultados.filter((r) => r.tipo === 'FALHOU').length;
    const avisos = resultados.filter((r) => r.tipo === 'AVISO').length;
    const resumo = `${SO_LEITURA ? 'Só a leitura: ' : ''}${resultados.length - falhas} de ${resultados.length} itens passaram${avisos ? `, ${avisos} deles com aviso (parte ainda não feita)` : ''}; ${falhas} falharam.`;
    gravar(path.join(SAIDA, SO_LEITURA ? 'relatorio-leitura.txt' : 'relatorio.txt'), [`Conferência da Homio Stay, ${new Date().toLocaleString('pt-BR')}, ${versao}`, '',
      ...resultados.map((r) => `${r.tipo.padEnd(6)}  ${r.item} (${r.onde}): ${r.detalhe}`), '', resumo].join('\n'));
    console.log(`\n${resumo} Relatório e fotos em ${SAIDA}`);
    process.exitCode = falhas ? 1 : 0;
  }
})().catch((e) => { console.error(e); process.exit(1); });
