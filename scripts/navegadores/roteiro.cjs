// Homio Stay: o roteiro da medição de navegadores
//
// O que a medição faz com a página, igual em todo navegador e em todo aparelho:
// abre, espera a entrada do topo, para em cada uma das nove seções, rola a página
// inteira e usa cada coisa que se mexe (o calendário do topo, a conta da
// comissão, as dúvidas, o carrossel, o menu, o voltar ao topo e o botão de
// idioma). Em cada momento conta os quadros por segundo e confere se o movimento
// chegou aonde devia.
//
// Este arquivo não se roda: é usado pelo navegadores.cjs.
//   const roteiro = require('./roteiro.cjs');
//   const resultado = await roteiro.rodar(sessao, { url, aparelho, pastaDasFotos });
//   const reduzido = await roteiro.rodarReduzido(sessao, { url });
//   const telas = await roteiro.rodarTelas(sessao, { url, aparelho, pastaDasFotos });
//
// rodar() fotografa cada passo e a primeira tela de cada seção. rodarTelas() é
// outra rodada, mais curta: desce a página de tela em tela, do topo ao rodapé, e
// fotografa todas, para se ver também o que fica abaixo da primeira tela.
//
// Como os quadros são contados: dentro da página, um pedido de quadro
// (requestAnimationFrame) atrás do outro. É a mesma conta em todo navegador, e
// mede o que o JavaScript da página consegue acompanhar. Onde o navegador deixa
// (os do Chromium), conta-se também quantas imagens novas a placa de vídeo
// entregou por segundo: com a tela parada esse número é baixo, e está certo.
//
//   qps      quadros por segundo (o teto é a régua: o mesmo navegador numa página em branco)
//   lentos   quantos quadros, em cada 100, demoraram mais de 25 ms (um quadro perdido)
//   pior     95 em cada 100 quadros foram mais rápidos que isto, em ms
//   maior    o maior engasgo, em ms
//   imagens  imagens novas por segundo que a placa de vídeo entregou (só no Chromium)
//   anim     animações rodando / quantas delas fora da tela
//   máq.     quanto do processador do computador estava ocupado durante a medida
//
// Navegador com proteção contra impressão digital (o LibreWolf) entrega à página
// um relógio que anda aos saltos. Nele a conta é feita pela quantidade de quadros
// num intervalo, e as colunas "lentos", "pior" e "maior" ficam vazias.
//
// Tudo o que roda dentro da página fica em window.__m, posto por instalar().

const os = require('os');
const path = require('path');

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const SECOES = ['topo', 'plataforma', 'reservas', 'depoimento', 'para-quem', 'resultados', 'planos', 'duvidas', 'agendar'];
const CHECKOUT = 'https://www.auraforstay.com.br/checkout?plano=';

/* ── O processador do computador ─────────────────────────────────── */

const cpu = () => os.cpus().reduce((s, c) => {
  const t = c.times;
  s.ocupado += t.user + t.nice + t.sys + t.irq;
  s.total += t.user + t.nice + t.sys + t.irq + t.idle;
  return s;
}, { ocupado: 0, total: 0 });
const ocupacao = (a, b) => Math.round((100 * (b.ocupado - a.ocupado)) / Math.max(1, b.total - a.total));

/* ── O que roda dentro da página ─────────────────────────────────── */

const INSTALAR = () => {
  if (window.__m) return true;
  const m = (window.__m = {});
  m.quadro = () => new Promise((ok) => requestAnimationFrame(ok));
  m.pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));
  // Até onde vai o cabeçalho, do alto da tela para baixo
  m.fixo = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho')) || 0;
  m.nome = (el) => {
    const texto = (el.getAttribute('aria-label') || el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return el.tagName.toLowerCase() + (el.id ? `#${el.id}` : el.classList[0] ? `.${el.classList[0]}` : '') + (texto ? ` "${texto}"` : '');
  };
  // De quanto em quanto anda o relógio que a página enxerga, em ms
  m.relogio = (() => {
    let menor = Infinity;
    let ultimo = performance.now();
    for (let i = 0; i < 30000; i++) {
      const agora = performance.now();
      if (agora !== ultimo) { menor = Math.min(menor, agora - ultimo); ultimo = agora; }
    }
    return menor === Infinity ? 100 : menor;
  })();
  m.grosso = m.relogio >= 4;

  // Leva a seção para o alto da tela, sem animação, com a folga que a página pede para quem chega
  // por um link (scroll-margin-top). Quase sempre é a altura do cabeçalho. "Para quem é" pede 28 px
  // a mais: sem eles, a tarja da seção sairia na foto colada no cabeçalho, como nenhum visitante vê
  m.irPara = (id) => {
    const el = document.getElementById(id);
    if (!el) return false;
    const pedida = parseFloat(getComputedStyle(el).scrollMarginTop);
    const folga = pedida > 0 ? pedida : m.fixo();
    const y = id === 'topo' ? 0 : el.getBoundingClientRect().top + window.scrollY - folga;
    window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'instant' });
    return true;
  };

  m.resumo = (passos, relogio, vistos) => {
    const n = passos.length;
    if (!n) return { quadros: 1, qps: 0, lentos: null, pior: null, maior: null, relogio, vistos, grosso: m.grosso };
    const soma = passos.reduce((a, b) => a + b, 0);
    const ordem = [...passos].sort((a, b) => a - b);
    // Com o relógio aos saltos, o intervalo entre dois quadros não diz nada: vale a quantidade no intervalo todo
    if (m.grosso || soma <= 0) return { quadros: n + 1, qps: (1000 * (n + 1)) / Math.max(1, relogio), lentos: null, pior: null, maior: null, relogio, vistos, grosso: true };
    return {
      quadros: n + 1,
      qps: (1000 * n) / soma,
      lentos: (100 * passos.filter((p) => p > 25).length) / n,
      pior: ordem[Math.floor(n * 0.95)],
      maior: ordem[n - 1],
      relogio,
      vistos,
      grosso: false,
    };
  };

  // Conta os quadros por `ms`. A cada quadro chama fazer(decorrido), se houver, e
  // soma o que olhar() devolver (nomes de estados vistos)
  m.medir = (ms, o = {}) => new Promise((ok) => {
    const passos = [];
    const vistos = {};
    let ultimo = 0;
    const t0 = performance.now();
    const r0 = Date.now();
    const q = (t) => {
      if (ultimo) passos.push(t - ultimo);
      ultimo = t;
      const decorrido = m.grosso ? Date.now() - r0 : performance.now() - t0;
      if (o.fazer) o.fazer(decorrido);
      if (o.olhar) { const v = o.olhar(); if (v) [].concat(v).forEach((x) => { vistos[x] = (vistos[x] || 0) + 1; }); }
      if (decorrido < ms) requestAnimationFrame(q); else ok(m.resumo(passos, Date.now() - r0, vistos));
    };
    requestAnimationFrame(q);
  });
  // A mesma conta, sem duração marcada: comecar() liga, parar() devolve o resumo.
  // Para o que é feito de fora e não se sabe quanto leva (uma série de passadas de dedo)
  m.contando = null;
  m.comecar = () => {
    const passos = [];
    let ultimo = 0;
    let vivo = true;
    const r0 = Date.now();
    const q = (t) => { if (ultimo) passos.push(t - ultimo); ultimo = t; if (vivo) requestAnimationFrame(q); };
    requestAnimationFrame(q);
    m.contando = () => { vivo = false; return m.resumo(passos, Date.now() - r0, {}); };
    return true;
  };
  m.parar = () => { const fim = m.contando; m.contando = null; return fim ? fim() : m.resumo([], 1, {}); };

  // As animações que estão rodando, e quantas delas fora da tela. A regra é a da
  // página (interface/descanso.js): a animação sem fim para quando o BLOCO dela sai
  // da tela, com 50 px de folga. Por isso quem se mede é o bloco, e não o elemento
  // animado: um ponto que pulsa 70 px acima da tela, dentro de um calendário que
  // ainda está a 20 px dela, está dentro da regra. A lista de blocos é a do
  // descanso.js. Se ela mudar lá e não aqui, a animação do bloco novo passa a ser
  // medida pelo próprio elemento, que é a régua mais dura: no máximo acusa à toa.
  // Fora desses blocos, só a animação sem fim conta como falha. A que tem começo e
  // fim (a dica de dois toques da seta do carrossel, por exemplo) acaba sozinha em
  // poucos segundos e não pesa: se tocou com o elemento ainda longe da tela, vai
  // para a lista das curtas, que vira nota, porque quem estava olhando não viu
  m.BLOCOS = '.hero, .mapa, .frente, .arte__estado, .est--limpando, .conta, .dif, .dif__sinal, .extranet__vivo, .plano, .agende__cartao';
  m.animacoes = () => {
    if (!document.getAnimations) return { rodando: 0, fora: 0, quais: [], nomes: [], naBeira: 0, beira: [], curtas: [] };
    const lista = document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target);
    const longe = (el) => { const r = el.getBoundingClientRect(); return r.bottom < -50 || r.top > window.innerHeight + 50; };
    const blocos = (el) => {
      const achados = [];
      for (let b = el.closest(m.BLOCOS); b; b = b.parentElement && b.parentElement.closest(m.BLOCOS)) achados.push(b);
      return achados.length ? achados : [el];
    };
    // Sem fim é a que repete para sempre. Se o navegador não disser quantas vezes ela repete, conta como sem fim
    const semFim = (a) => { try { return a.effect.getComputedTiming().iterations === Infinity; } catch (e) { return true; } };
    const longeDoBloco = lista.filter((a) => blocos(a.effect.target).some(longe));
    const curtas = longeDoBloco.filter((a) => !semFim(a) && !a.effect.target.closest(m.BLOCOS));
    const fora = longeDoBloco.filter((a) => !curtas.includes(a));
    // Na beira: o elemento já saiu da tela, e o bloco dele ainda está na folga. Não é defeito, é o custo da folga
    const beira = lista.filter((a) => !longeDoBloco.includes(a) && longe(a.effect.target));
    const como = (a) => `${a.animationName || a.transitionProperty || 'sem nome'} em ${m.nome(a.effect.target)}`;
    const unicos = (l, n) => [...new Set(l.map(como))].slice(0, n);
    return { rodando: lista.length, fora: fora.length, quais: unicos(fora, 6), nomes: unicos(lista, 12), naBeira: beira.length, beira: unicos(beira, 4), curtas: unicos(curtas, 6) };
  };

  // O que está à vista e tem entrada (data-revelar): já entrou e ficou inteiro?
  // A conta de "à vista" é a do interface/revelar.js: 15% da área do elemento dentro da
  // tela, fora os 6% de baixo. Conta a largura também: nas fileiras do celular a ponta
  // do cartão seguinte fica à vista (uns 11% dele), e ele só entra quando chega
  m.entradas = () => {
    const faltam = [];
    let aVista = 0;
    document.querySelectorAll('[data-revelar]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || r.right <= 0 || r.left >= window.innerWidth) return;
      const naAltura = Math.min(r.bottom, window.innerHeight * 0.94) - Math.max(r.top, 0);
      const naLargura = Math.min(r.right, window.innerWidth) - Math.max(r.left, 0);
      if (naAltura <= 0 || (naAltura * naLargura) / (r.width * r.height) < 0.15) return;
      aVista++;
      if (!el.classList.contains('visivel') || parseFloat(getComputedStyle(el).opacity) < 0.99) faltam.push(m.nome(el));
    });
    return { aVista, faltam: faltam.slice(0, 6), quantas: faltam.length };
  };

  // O que tem entrada e espera o gesto dentro de uma fileira que desliza de lado (no
  // celular: as frentes da plataforma, as situações do problema, os depoimentos e os
  // planos; celular/celular.css). Quem está para fora da
  // fileira só entra quando chega à tela, e descer a página não o traz. Antes de contar as
  // entradas que faltam, a ferramenta vai até cada um, desliza a fileira até ele e dá
  // tempo de a entrada acontecer. Devolve quantos foram buscados assim. Quem continuar
  // sem entrar depois disso é defeito da página
  m.deslizarFileiras = async () => {
    const fileiraDe = (el) => {
      for (let pai = el.parentElement; pai; pai = pai.parentElement) {
        if (/auto|scroll/.test(getComputedStyle(pai).overflowX) && pai.scrollWidth > pai.clientWidth + 1) return pai;
      }
      return null;
    };
    let buscados = 0;
    for (const el of document.querySelectorAll('[data-revelar]:not(.visivel)')) {
      if (!fileiraDe(el)) continue;
      buscados++;
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      await m.quadro(); await m.quadro(); await m.pausa(500);
    }
    return buscados;
  };

  // O calendário do topo: que canal está na vez, e se o painel está inclinado ou com uma reserva acesa
  m.olharCanais = () => {
    const c = document.querySelector('.mapa');
    if (!c) return null;
    const v = ['direto', 'ota1', 'ota2'].filter((n) => c.classList.contains(`mapa--vez-${n}`));
    return v.length ? v : null;
  };
  m.olharMapa = () => {
    const c = document.querySelector('.mapa');
    const v = [];
    if (c && c.classList.contains('mapa--inclina')) v.push('inclinado');
    if (document.querySelector('.mapa__reserva--acesa')) v.push('reserva acesa');
    return v;
  };

  // O carrossel: onde está cada ficha, e quanto a fileira andou entre duas fotos.
  // A fileira dá a volta (a ficha que sai por um lado reaparece do outro): vale a mediana
  m.fichas = () => [...document.querySelectorAll('#resultados .ficha')].map((f) => Math.round(f.getBoundingClientRect().left * 10) / 10);
  m.andou = (a, b) => {
    const d = a.map((x, i) => Math.abs(x - b[i])).sort((x, y) => x - y);
    return d.length ? d[Math.floor(d.length / 2)] : 0;
  };
  m.passo = () => {
    const l = m.fichas().sort((a, b) => a - b);
    let menor = Infinity;
    for (let i = 1; i < l.length; i++) if (l[i] - l[i - 1] > 1) menor = Math.min(menor, l[i] - l[i - 1]);
    return menor === Infinity ? 0 : Math.round(menor);
  };
  // Espera a fileira parar (0,4 s no mesmo lugar, em pelo menos quatro quadros) e conta os quadros da espera.
  // A conta é pelo relógio, e não por quadros: navegador que desenha devagar não fica esperando à toa
  m.fileiraParar = async (prazo = 5000) => {
    let ultima = m.fichas();
    let iguais = 0;
    let desde = 0;
    let n = 0;
    const r0 = Date.now();
    for (;;) {
      await m.quadro();
      n++;
      const agora = m.fichas();
      if (m.andou(ultima, agora) < 0.05) { iguais++; if (!desde) desde = Date.now(); } else { iguais = 0; desde = 0; }
      ultima = agora;
      const parou = iguais >= 4 && Date.now() - desde >= 380;
      if (parou || Date.now() - r0 > prazo) return { parou, ms: Date.now() - r0, quadros: n, fichas: agora };
    }
  };
  return true;
};

const instalar = (pagina) => pagina.evaluate(INSTALAR);

/* ── Apoio do roteiro ────────────────────────────────────────────── */

// Pergunta de 150 em 150 ms até a resposta servir, ou até o prazo
async function ate(perguntar, serve, prazo = 8000) {
  const comeco = Date.now();
  for (;;) {
    let visto;
    try { visto = await perguntar(); } catch (e) { visto = undefined; } // a página pode estar trocando de documento
    const ms = Date.now() - comeco;
    if (visto !== undefined && serve(visto)) return { visto, ms, chegou: true };
    if (ms >= prazo) return { visto, ms, chegou: false };
    await esperar(150);
  }
}

const curto = (visto) => {
  if (visto === undefined || visto === null || visto === '') return '';
  const texto = typeof visto === 'string' ? visto : JSON.stringify(visto);
  return `: ${texto.length > 300 ? `${texto.slice(0, 300)}...` : texto}`;
};

/** O caderno de uma rodada: conferências, notas, medidas de quadros, erros e fotos. */
function caderno(dizer) {
  const R = { conferencias: [], notas: [], quadros: [], erros: [], fotos: [] };
  R.conferir = (certo, oQue, visto) => {
    R.conferencias.push({ certo: !!certo, oQue, visto: visto === undefined ? null : visto });
    dizer(`    ${certo ? 'ok    ' : 'FALHOU'} ${oQue}${curto(visto)}`);
    return !!certo;
  };
  R.nota = (oQue, visto) => {
    R.notas.push({ oQue, visto: visto === undefined ? null : visto });
    dizer(`    nota   ${oQue}${curto(visto)}`);
  };
  return R;
}

/** Liga a escuta de erros da página. Devolve a lista, que vai enchendo. */
function escutarErros(pagina) {
  const erros = [];
  const guardar = (texto) => { if (erros.length < 40 && !erros.includes(texto)) erros.push(texto); };
  pagina.on('pageerror', (e) => guardar(`erro de JavaScript: ${e && e.message ? e.message : e}`));
  pagina.on('console', (m) => { try { if (m.type() === 'error') guardar(`console: ${m.text()}`); } catch (e) { /* mensagem sem texto */ } });
  pagina.on('requestfailed', (r) => {
    let motivo = '';
    try { motivo = (r.failure() && r.failure().errorText) || ''; } catch (e) { motivo = ''; }
    // Pedido interrompido porque a página foi trocada (o botão de idioma): não é defeito
    if (/ABORTED|cancel/i.test(motivo)) return;
    guardar(`não carregou: ${r.url()}${motivo ? ` (${motivo})` : ''}`);
  });
  pagina.on('response', (r) => { try { if (r.status() >= 400) guardar(`${r.status()}: ${r.url()}`); } catch (e) { /* resposta sem estado */ } });
  return erros;
}

/**
 * Separa os erros da rodada. O que é do programa do navegador, e não da página,
 * sai da conta e vira nota, com o motivo. Quem diz quais são é a receita do
 * navegador (errosDoPrograma: [{ padrao, motivo }]), que chega aqui pela sessão.
 */
function separarErros(R, sessao) {
  const casos = sessao.errosDoPrograma || [];
  if (!casos.length) return;
  for (const caso of casos) {
    const achados = R.erros.filter((e) => caso.padrao.test(e));
    if (achados.length) R.nota(`erro do programa deste navegador, que não conta contra a página. ${caso.motivo}`, achados.slice(0, 4));
  }
  R.erros = R.erros.filter((e) => !casos.some((caso) => caso.padrao.test(e)));
}

// A régua: quantos quadros o navegador desenha por segundo numa página em branco. Roda dentro da página
const REGUA = () => new Promise((ok) => {
  let n = 0;
  const r0 = Date.now();
  const contar = () => { n++; if (Date.now() - r0 < 1500) requestAnimationFrame(contar); else ok((1000 * n) / (Date.now() - r0)); };
  requestAnimationFrame(contar);
});

/**
 * Devolve o medir(nome, fazer, { anim }) de uma rodada: roda fazer(), que devolve
 * a contagem de quadros feita dentro da página, e guarda a linha no caderno, com
 * o processador do computador e, se pedido, as animações que rodavam.
 */
function medidor(sessao, R, dizer) {
  const { pagina } = sessao;
  return async (nome, fazer, { anim = false } = {}) => {
    const antes = cpu();
    const animacoes = anim ? await pagina.evaluate(() => window.__m.animacoes()) : null;
    if (sessao.rastro) await sessao.rastro.comecar();
    let r = null;
    let imagens = null;
    try { r = await fazer(); } finally { if (sessao.rastro) imagens = await sessao.rastro.terminar(); }
    const linha = {
      nome,
      qps: Math.round(r.qps * 10) / 10,
      lentos: r.lentos === null ? null : Math.round(r.lentos * 10) / 10,
      pior: r.pior === null ? null : Math.round(r.pior * 10) / 10,
      maior: r.maior === null ? null : Math.round(r.maior * 10) / 10,
      imagens: imagens ? Math.round(imagens.porSegundo) : null,
      anim: animacoes ? `${animacoes.rodando}/${animacoes.fora}` : '',
      animacoes: animacoes ? animacoes.nomes : [],
      foraDaTela: animacoes && animacoes.fora ? animacoes.quais : [],
      naBeira: animacoes && animacoes.naBeira ? { quantas: animacoes.naBeira, quais: animacoes.beira } : null,
      curtas: animacoes && animacoes.curtas ? animacoes.curtas : [],
      maquina: ocupacao(antes, cpu()),
      grosso: !!r.grosso,
    };
    R.quadros.push(linha);
    dizer(`    quadros  ${nome.padEnd(46)} ${String(Math.round(linha.qps)).padStart(3)} qps${linha.lentos === null ? '' : `, ${Math.round(linha.lentos)}% lentos, pior ${Math.round(linha.pior)} ms`}${linha.imagens === null ? '' : `, ${linha.imagens} imagens/s`}${linha.anim ? `, anim ${linha.anim}` : ''}, máq. ${linha.maquina}%`);
    return r;
  };
}

/**
 * Fecha a conta das animações de uma rodada, pelo que cada medida guardou.
 * Falha: animação rodando com o bloco dela longe da tela, que é o que a página
 * promete não deixar. Notas: a que segue rodando na folga de 50 px, e o movimento
 * curto, com começo e fim, que tocou com o elemento ainda fora da tela.
 * `limite` é quantas linhas da nota da folga vão para o relatório.
 */
function conferirAnimacoes(R, oQue, limite = Infinity) {
  const fora = R.quadros.filter((q) => q.foraDaTela.length);
  R.conferir(fora.length === 0, oQue, fora.length ? fora.map((q) => `${q.nome}: ${q.foraDaTela.join('; ')}`).slice(0, 5) : undefined);
  const beira = R.quadros.filter((q) => q.naBeira);
  if (beira.length) R.nota('animações que seguem rodando com o elemento já fora da tela, porque o bloco delas ainda está na folga de 50 px que a página usa', beira.map((q) => `${q.nome}: ${q.naBeira.quantas} (${q.naBeira.quais.join('; ')})${q.imagens === null ? '' : `, ${q.imagens} imagens por segundo`}`).slice(0, limite));
  R.curtas = R.quadros.filter((q) => q.curtas && q.curtas.length).map((q) => `${q.nome}: ${q.curtas.join('; ')}`);
  if (R.curtas.length) R.nota('movimento curto, com começo e fim, que tocou com o elemento ainda fora da tela. Não entra na conferência acima, que trata das animações que não param sozinhas: este acaba em poucos segundos e não pesa. Fica anotado porque quem estava olhando não viu', R.curtas.slice(0, 8));
}

/** Devolve o foto(nome, legenda) de uma rodada: fotografa a tela e guarda o arquivo no caderno. Sem pasta, não faz nada. */
function fotografo(pagina, R, pastaDasFotos) {
  let fotos = 0;
  return async (nome, legenda) => {
    if (!pastaDasFotos) return;
    const arquivo = path.join(pastaDasFotos, `${String(++fotos).padStart(2, '0')}-${nome}.jpg`);
    try { await pagina.screenshot({ path: arquivo, type: 'jpeg', quality: 72 }); R.fotos.push({ arquivo, legenda: legenda || nome }); } catch (e) { R.nota(`não deu para fotografar "${nome}"`, e.message.split('\n')[0]); }
  };
}

/* ── A rodada completa ───────────────────────────────────────────── */

async function rodar(sessao, { url, aparelho, pastaDasFotos = '', dizer = console.log }) {
  const { pagina } = sessao;
  const R = caderno(dizer);
  R.erros = escutarErros(pagina);
  const fotografar = !!pastaDasFotos;
  const medir = medidor(sessao, R, dizer);
  const foto = fotografo(pagina, R, pastaDasFotos);
  // Uma medida que corre enquanto se faz alguma coisa de fora (clicar, arrastar, mover o mouse)
  const medirDurante = (nome, ms, agir, opcoes) => medir(nome, async () => {
    const contando = pagina.evaluate((ms) => window.__m.medir(ms), ms);
    contando.catch(() => {});
    await esperar(150);
    await agir();
    return contando;
  }, opcoes);

  // Num celular de verdade não há ponteiro de mouse. Em tela de toque o roteiro só
  // usa o mouse quando o navegador não sabe tocar ou arrastar com o dedo por
  // automação, e depois o leva para o canto: parado em cima do carrossel, o
  // ponteiro o seguraria (a página para a fileira debaixo do mouse)
  let mouseEmCena = !aparelho.toque;
  const tirarMouse = async () => { if (mouseEmCena) await pagina.mouse.move(Math.round(aparelho.largura / 2), 12); };
  // Tela de toque: toca. Senão, clica. Se este navegador não souber tocar por automação, clica
  const acionar = async (seletor) => {
    if (aparelho.toque && typeof pagina.tap === 'function') {
      try { await pagina.tap(seletor); return 'toque'; } catch (e) { /* cai no clique */ }
    }
    await pagina.click(seletor);
    if (aparelho.toque) mouseEmCena = true;
    return 'clique';
  };
  // O dedo deste navegador, provado antes de abrir a página (ver "O dedo", abaixo):
  // toca = a página recebe o toque que anda; rola = o toque que anda rola a página
  const dedo = { toca: false, rola: false };
  let comoArrasta = '';
  const arrastar = async (x1, y1, x2, y2, ms = 300) => {
    if (dedo.toca) {
      try { await sessao.arrastarDedo(x1, y1, x2, y2, ms); comoArrasta = 'com o dedo'; return; } catch (e) { /* cai no mouse */ }
    }
    comoArrasta = 'com o mouse';
    mouseEmCena = true;
    await pagina.mouse.move(x1, y1);
    await pagina.mouse.down();
    await pagina.mouse.move(x2, y2, { steps: Math.max(8, Math.round(ms / 20)) });
    await pagina.mouse.up();
  };
  const passo = async (nome, fazer) => {
    dizer(`  ${nome}`);
    try { await fazer(); } catch (e) { R.conferir(false, `o passo "${nome}" chegou ao fim`, String(e && e.message ? e.message : e).split('\n')[0]); }
  };
  const noTopo = async () => { await pagina.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })); await esperar(450); };

  /* O dedo: numa página em branco e alta, um toque que anda chega à página? E rola?
     Assim, se mais tarde o dedo não rolar a página de verdade, sabe-se que o
     defeito é dela, e não do navegador comandado por automação. Navegador que
     não passa nesta prova arrasta com o mouse, e a rolagem de dedo não é medida */
  if (aparelho.toque && sessao.arrastarDedo) {
    try {
      await pagina.goto('data:text/html,<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;height:6000px">', { timeout: 30000 });
      await pagina.evaluate(() => { window.__toques = 0; window.addEventListener('touchmove', () => { window.__toques++; }, { passive: true }); return true; });
      const x = Math.round(aparelho.largura / 2);
      await sessao.arrastarDedo(x, Math.round(aparelho.altura * 0.75), x, Math.round(aparelho.altura * 0.3), 250);
      await esperar(400);
      const visto = await pagina.evaluate(() => ({ toques: window.__toques, y: Math.round(window.scrollY) }));
      dedo.toca = visto.toques > 0;
      dedo.rola = visto.y > 50;
      dizer(`  o dedo neste navegador: ${dedo.toca ? 'a página recebe o toque' : 'a página não recebe o toque (arrastar será com o mouse)'}${dedo.rola ? ', e ele rola a página' : ', e ele não rola a página (a rolagem de dedo não é medida)'}`);
    } catch (e) {
      dizer(`  o dedo neste navegador: o toque por automação não funciona nele (${String(e && e.message ? e.message : e).split('\n')[0].slice(0, 110)}). Tocar e arrastar serão com o mouse, e a rolagem de dedo não é medida`);
    }
  }
  R.dedo = { ...dedo };

  /* A régua: quantos quadros este navegador desenha numa página em branco */
  await pagina.goto('about:blank').catch(() => {});
  R.regua = Math.round(await pagina.evaluate(REGUA));
  dizer(`  régua: numa página em branco, ${R.regua} quadros por segundo`);

  let base = null;
  await passo('Abertura e entrada do topo', async () => {
    const resposta = await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    R.estado = resposta ? resposta.status() : 0;
    await instalar(pagina);
    await medir('entrada do topo (os primeiros 4 s)', () => pagina.evaluate(() => window.__m.medir(4000)));
    await ate(() => pagina.evaluate(() => document.readyState === 'complete' && window.homioPronto === true && document.documentElement.classList.contains('pronto')), (v) => v === true, 20000);
    await pagina.evaluate(() => Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 12000))]).then(() => true));
    await esperar(600);
    // O título termina de entrar: num navegador rápido já terminou, num lento espera-se até 8 s
    await ate(() => pagina.evaluate(() => { const t = document.querySelector('.hero h1'); return t ? parseFloat(getComputedStyle(t).opacity) : 1; }), (v) => v > 0.99, 8000);

    base = await pagina.evaluate(() => {
      const raiz = document.documentElement;
      const largura = raiz.clientWidth;
      const secoes = [...document.querySelectorAll('main section[id]')].map((s) => ({ id: s.id, largura: Math.round(s.getBoundingClientRect().width * 10) / 10, altura: Math.round(s.getBoundingClientRect().height) }));
      // A letra: conta se o arquivo foi carregado e se um texto escrito com ela mede diferente do mesmo texto na letra reserva
      const tela = document.createElement('canvas').getContext('2d');
      const mede = (fonte, reserva) => {
        tela.font = `${fonte}, ${reserva}`;
        const com = tela.measureText('Reservas diretas, sem comissão 0123').width;
        tela.font = fonte.replace(/"?[A-Z][A-Za-z ]+"?$/, reserva);
        return Math.abs(com - tela.measureText('Reservas diretas, sem comissão 0123').width) > 0.5;
      };
      const carregadas = (familia) => [...document.fonts].filter((f) => f.family.replace(/["']/g, '') === familia && f.status === 'loaded').length;
      const mapa = document.querySelector('.mapa');
      const caixa = mapa ? mapa.getBoundingClientRect() : null;
      const partidos = [...document.querySelectorAll('.grifo')].filter((g) => g.getClientRects().length > 1).map((g) => `"${g.textContent.trim()}"`);
      const titulo = document.querySelector('.hero h1');
      return {
        pronto: window.homioPronto === true, js: raiz.classList.contains('js'), classePronto: raiz.classList.contains('pronto'),
        lang: raiz.lang, janela: `${window.innerWidth} x ${window.innerHeight}`, larguraJanela: window.innerWidth, largura, rolavel: raiz.scrollWidth,
        densidade: window.devicePixelRatio, agente: navigator.userAgent, relogio: window.__m.relogio, grosso: window.__m.grosso,
        secoes, largas: secoes.filter((s) => s.largura > largura + 0.5).map((s) => s.id),
        montserrat: { arquivos: carregadas('Montserrat'), desenha: mede('800 40px Montserrat', 'monospace') },
        cormorant: { arquivos: carregadas('Cormorant Garamond'), desenha: mede('italic 600 40px "Cormorant Garamond"', 'monospace') },
        mapa: caixa ? { largura: Math.round(caixa.width), altura: Math.round(caixa.height), aVista: getComputedStyle(mapa).display !== 'none' && getComputedStyle(mapa).visibility !== 'hidden' && caixa.width > 0 } : null,
        partidos,
        titulo: titulo ? { opacidade: parseFloat(getComputedStyle(titulo).opacity), texto: titulo.textContent.trim().replace(/\s+/g, ' ') } : null,
        subgrid: CSS.supports('grid-template-rows', 'subgrid'), colorMix: CSS.supports('color', 'color-mix(in srgb, red, blue)'),
        balance: CSS.supports('text-wrap', 'balance'), pretty: CSS.supports('text-wrap', 'pretty'),
        reduzir: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        comMouse: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
        dedo: window.matchMedia('(pointer: coarse)').matches,
        altura: raiz.scrollHeight,
      };
    });
    R.base = base;
    R.conferir(R.estado === 200, 'a página respondeu 200', R.estado);
    R.conferir(base.pronto && base.js && base.classePronto, 'o sistema de interface ligou (homioPronto, classes "js" e "pronto")', { homioPronto: base.pronto, js: base.js, pronto: base.classePronto });
    R.conferir(base.larguraJanela === aparelho.largura, `a página tem a largura do aparelho (${aparelho.largura} px)`, base.janela);
    R.conferir(base.rolavel <= base.largura, 'a página não passa da largura da tela', `página ${base.rolavel} px, tela ${base.largura} px`);
    R.conferir(base.secoes.length === 9 && base.largas.length === 0, 'as nove seções cabem na tela', base.largas.length ? base.largas : `${base.secoes.length} seções`);
    R.conferir(base.montserrat.arquivos > 0 && base.montserrat.desenha, 'a letra Montserrat chegou', base.montserrat);
    R.conferir(base.cormorant.arquivos > 0 && base.cormorant.desenha, 'a letra do grifo, Cormorant Garamond, chegou', base.cormorant);
    R.conferir(base.partidos.length === 0, 'nenhum grifo de título partido em duas linhas', base.partidos);
    R.conferir(!!base.titulo && base.titulo.opacidade > 0.99, 'o título do topo terminou de entrar', base.titulo);
    // No celular deitado o calendário some de propósito (css/style.css)
    if (aparelho.altura >= 500) R.conferir(!!base.mapa && base.mapa.aVista, 'o calendário do topo aparece', base.mapa && `${base.mapa.largura} x ${base.mapa.altura} px`);
    R.nota('o que este navegador aceita', `subgrid ${base.subgrid ? 'sim' : 'não'}, color-mix ${base.colorMix ? 'sim' : 'não'}, text-wrap balance ${base.balance ? 'sim' : 'não'}, text-wrap pretty ${base.pretty ? 'sim' : 'não'}`);
    R.nota('como a página enxerga o aparelho', `tela ${base.janela}, densidade ${base.densidade}, ponteiro ${base.dedo ? 'de dedo' : 'de mouse'}, passar por cima ${base.comMouse ? 'sim' : 'não'}, reduzir movimento ${base.reduzir ? 'sim' : 'não'}, página de ${base.altura} px de altura`);
    if (base.grosso) R.nota('o relógio que a página enxerga anda aos saltos', `de ${Math.round(base.relogio * 10) / 10} em ${Math.round(base.relogio * 10) / 10} ms: os quadros foram contados pela quantidade no intervalo`);
    R.nota('altura de cada seção, em px', base.secoes.map((s) => `${s.id} ${s.altura}`).join(', '));
  });
  if (!base) return R; // a página nem abriu: não há o que medir

  await passo('Topo, parado', async () => {
    await noTopo();
    let r = await medir('topo, parado', () => pagina.evaluate(() => window.__m.medir(4300, { olhar: window.__m.olharCanais })), { anim: true });
    await foto('topo', 'topo');
    const aVista = await pagina.evaluate(() => {
      const c = document.querySelector('.mapa');
      if (!c || getComputedStyle(c).display === 'none') return null;
      const q = c.getBoundingClientRect();
      return (Math.min(q.bottom, window.innerHeight) - Math.max(q.top, 0)) / Math.max(1, q.height);
    });
    if (aVista === null) return; // sem calendário neste aparelho
    if (aVista < 0.6) {
      // No celular o calendário fica embaixo do texto: leva-se ele para o meio da tela
      await pagina.evaluate(() => document.querySelector('.mapa').scrollIntoView({ block: 'center', behavior: 'instant' }));
      await esperar(900);
      r = await medir('calendário do topo, à vista', () => pagina.evaluate(() => window.__m.medir(4300, { olhar: window.__m.olharCanais })), { anim: true });
      await foto('calendario', 'calendário do topo');
    }
    if (!base.reduzir) R.conferir(['direto', 'ota1', 'ota2'].every((c) => r.vistos[c] > 0), 'no calendário do topo, os três canais se revezam', r.vistos);
  });

  await passo('As outras oito seções', async () => {
    for (const id of SECOES.slice(1)) {
      const existe = await pagina.evaluate((id) => window.__m.irPara(id), id);
      if (!existe) { R.nota(`a seção #${id} não existe nesta página`); continue; }
      await medir(`${id}, chegando`, () => pagina.evaluate(() => window.__m.medir(1800)));
      await medir(`${id}, parada`, () => pagina.evaluate(() => window.__m.medir(2200)), { anim: true });
      // Quatro segundos depois de chegar, tudo o que está à vista já entrou. Navegador lento ganha mais 5 s
      const { visto: e, ms } = await ate(() => pagina.evaluate(() => window.__m.entradas()), (v) => v.quantas === 0, 5000);
      R.conferir(e.quantas === 0, `#${id}: o que está à vista terminou de entrar (${e.aVista} blocos)`, e.quantas ? e.faltam : (ms > 400 ? `só ${(4 + ms / 1000).toFixed(1).replace('.', ',')} s depois de chegar` : undefined));
    }
  });

  await passo('Rolagem da página inteira', async () => {
    await noTopo();
    const r = await medir('rolando a página inteira', () => pagina.evaluate(() => {
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      const ms = Math.min(12000, Math.max(5000, (alto / 1500) * 1000));
      return window.__m.medir(ms, { fazer: (dt) => window.scrollTo({ top: alto * Math.min(1, dt / ms), left: 0, behavior: 'instant' }) }).then((x) => ({ ...x, alto, ms }));
    }));
    await esperar(1300);
    const fim = await pagina.evaluate(() => {
      const semEntrar = [...document.querySelectorAll('[data-revelar]:not(.visivel)')].map((el) => window.__m.nome(el));
      const botao = document.querySelector('.topo');
      return {
        total: document.querySelectorAll('[data-revelar]').length, semEntrar: semEntrar.slice(0, 8), quantas: semEntrar.length,
        botao: botao ? { mostrar: botao.classList.contains('mostrar'), lido: parseFloat(botao.style.getPropertyValue('--lido')) } : null,
        y: Math.round(window.scrollY), alto: document.documentElement.scrollHeight - window.innerHeight,
      };
    });
    R.nota('a rolagem', `${Math.round(r.alto)} px em ${(r.ms / 1000).toFixed(1).replace('.', ',')} s`);
    if (fim.quantas === 0) {
      R.conferir(true, `depois de rolar até o fim, as ${fim.total} entradas da página aconteceram`);
    } else {
      // Com poucos quadros por segundo, a rolagem corrida salta um bloco inteiro entre um
      // quadro e o seguinte: ele não chega a aparecer na tela, e a página não tem por que
      // fazê-lo entrar. Isso é do navegador (ou da máquina ocupada), e já aparece nos
      // quadros por segundo. O que cabe à página se vê tela por tela, de meia em meia
      // altura, com dois quadros de parada em cada uma: assim todo bloco aparece, e o
      // que não entrar é defeito dela
      const depois = await pagina.evaluate(async () => {
        const m = window.__m;
        const fundo = document.documentElement.scrollHeight - window.innerHeight;
        const meia = Math.max(120, window.innerHeight * 0.5);
        for (let y = 0; y < fundo + meia; y += meia) {
          window.scrollTo({ top: Math.min(y, fundo), left: 0, behavior: 'instant' });
          await m.quadro(); await m.quadro(); await m.pausa(200);
        }
        await m.pausa(1300);
        // Quem espera o gesto numa fileira que desliza de lado não aparece descendo a
        // página: a ferramenta desliza a fileira até cada um (m.deslizarFileiras) e volta
        // ao fim da página, onde a rolagem tinha parado
        const buscados = await m.deslizarFileiras();
        if (buscados) { window.scrollTo({ top: fundo, left: 0, behavior: 'instant' }); await m.pausa(300); }
        const semEntrar = [...document.querySelectorAll('[data-revelar]:not(.visivel)')].map((el) => m.nome(el));
        return { semEntrar: semEntrar.slice(0, 8), quantas: semEntrar.length, buscados };
      });
      const como = [];
      if (fim.quantas > depois.buscados) como.push(`na rolagem corrida, a ${Math.round(r.qps)} quadros por segundo, ${fim.quantas - depois.buscados} blocos passaram sem aparecer em nenhum quadro; tela por tela, todos entraram`);
      if (depois.buscados) como.push(`${depois.buscados} esperavam o gesto numa fileira que desliza de lado; a ferramenta deslizou a fileira até cada um, e todos entraram`);
      R.conferir(depois.quantas === 0, `depois de rolar até o fim, as ${fim.total} entradas da página aconteceram`, depois.quantas ? depois.semEntrar : como.join('. '));
    }
    if (fim.botao) R.conferir(fim.botao.mostrar && fim.botao.lido >= 0.97, 'no fim da página o botão de voltar ao topo está à vista, com o anel de leitura cheio', fim.botao);

    // Com o dedo, como quem lê no celular: doze passadas de baixo para cima, uma atrás da outra.
    // A primeira começa em cima do calendário do topo: é a prova de que ele não segura a rolagem
    if (dedo.rola) {
      await noTopo();
      const PASSADAS = 12;
      const x = Math.round(aparelho.largura / 2);
      const de = Math.round(aparelho.altura * 0.78);
      const ate = Math.round(aparelho.altura * 0.22);
      const t0 = Date.now();
      await medir('rolando com o dedo', async () => {
        await pagina.evaluate(() => window.__m.comecar());
        for (let i = 0; i < PASSADAS; i++) { await sessao.arrastarDedo(x, de, x, ate, 260); await esperar(110); }
        return pagina.evaluate(() => window.__m.parar());
      });
      const segundos = (Date.now() - t0) / 1000;
      const y = await pagina.evaluate(() => Math.round(window.scrollY));
      const pedido = PASSADAS * (de - ate);
      R.conferir(y >= pedido * 0.7, 'a rolagem com o dedo desce a página', `${PASSADAS} passadas de ${de - ate} px: desceu ${y} px em ${segundos.toFixed(1).replace('.', ',')} s`);
      // Solto o dedo, a página segue rolando por inércia. Um toque dado nessa hora só
      // para a rolagem, e não aciona o botão: é assim em qualquer celular. O passo
      // seguinte toca num botão, e por isso se espera a página parar. Sem esta espera,
      // o toque em "Conhecer os planos" se perdeu no iPhone 14 Pro Max (24/12/2026)
      let antes = -1;
      for (const t0 = Date.now(); Date.now() - t0 < 5000;) {
        const agora = await pagina.evaluate(() => Math.round(window.scrollY));
        if (agora === antes) break;
        antes = agora;
        await esperar(300);
      }
    }
  });

  await passo('Rolagem suave até os planos e volta ao topo', async () => {
    await noTopo();
    const como = { por: '' };
    await medirDurante('rolagem suave até os planos', 2000, async () => { como.por = await acionar('.hero a[href="#planos"]'); });
    // Dois segundos bastam num navegador rápido. O lento ganha mais 5 s para chegar, e a demora fica escrita
    const chegada = await ate(() => pagina.evaluate(() => {
      const el = document.getElementById('planos');
      return { distancia: Math.round(el.getBoundingClientRect().top - window.__m.fixo()), foco: document.activeElement === el, y: Math.round(window.scrollY) };
    }), (v) => Math.abs(v.distancia) <= 4 && v.y > 200 && v.foco, 5000);
    const chegou = chegada.visto;
    if (chegada.ms > 400) chegou.levou = `${(2 + chegada.ms / 1000).toFixed(1).replace('.', ',')} s`;
    R.conferir(Math.abs(chegou.distancia) <= 4 && chegou.y > 200, `o botão "Conhecer os planos" (${como.por}) leva até os planos, logo abaixo do cabeçalho`, chegou);
    R.conferir(chegou.foco, 'ao chegar, o foco do teclado fica na seção dos planos', chegou.foco);

    // O botão de voltar ao topo se recolhe enquanto a página desce: sobe-se um pouco, como quem volta a ler
    await pagina.evaluate(() => window.scrollBy({ top: -90, left: 0, behavior: 'instant' }));
    await esperar(700);
    const { visto: botao } = await ate(() => pagina.evaluate(() => {
      const b = document.querySelector('.topo');
      if (!b) return null;
      const r = b.getBoundingClientRect();
      const c = getComputedStyle(b);
      return { mostrar: b.classList.contains('mostrar'), descendo: b.classList.contains('descendo'), opacidade: parseFloat(c.opacity), naTela: r.top >= 0 && r.bottom <= window.innerHeight && r.left >= 0 && r.right <= window.innerWidth, tamanho: `${Math.round(r.width)} x ${Math.round(r.height)}` };
    }), (v) => v === null || (v.mostrar && v.opacidade > 0.9 && v.naTela), 3500);
    if (!botao) return;
    R.conferir(botao.mostrar && botao.opacidade > 0.9 && botao.naTela, 'depois do topo, o botão de voltar ao topo aparece na tela', botao);
    await medirDurante('voltando ao topo pelo botão', 2000, () => acionar('.topo'));
    const volta = await ate(() => pagina.evaluate(() => Math.round(window.scrollY)), (v) => v <= 1, 5000);
    R.conferir(volta.visto <= 1, 'o botão de voltar ao topo leva ao começo da página', `rolagem em ${volta.visto} px${volta.ms > 400 ? `, ${(2 + volta.ms / 1000).toFixed(1).replace('.', ',')} s depois do toque` : ''}`);
  });

  if (base.comMouse) {
    await passo('Calendário do topo, com o mouse', async () => {
      await noTopo();
      const caixas = await pagina.evaluate(() => {
        const corte = (el) => {
          const r = el.getBoundingClientRect();
          const cima = Math.max(r.top, window.__m.fixo() + 4);
          const baixo = Math.min(r.bottom, window.innerHeight - 4);
          return { x: r.left, y: cima, w: r.width, h: Math.max(0, baixo - cima) };
        };
        const grade = document.querySelector('.mapa__grade');
        return { hero: corte(document.querySelector('.hero')), grade: grade ? corte(grade) : null };
      });
      if (!caixas.grade || caixas.grade.h < 40) { R.nota('o calendário não está à vista no alto da página: o passeio do mouse não foi feito'); return; }
      let movimentos = 0;
      const r = await medir('calendário do topo, com o mouse passeando', async () => {
        const contando = pagina.evaluate(() => window.__m.medir(2800, { olhar: window.__m.olharMapa }));
        contando.catch(() => {});
        const t0 = Date.now();
        while (Date.now() - t0 < 2600) {
          const s = (Date.now() - t0) / 1000;
          const area = s < 1.2 ? caixas.hero : caixas.grade;
          await pagina.mouse.move(area.x + area.w * (0.5 + 0.42 * Math.sin(s * 2.1)), area.y + area.h * (0.5 + 0.38 * Math.sin(s * 3.3)));
          movimentos++;
        }
        return contando;
      });
      R.nota('o passeio do mouse', `${movimentos} posições em 2,6 s`);
      R.conferir(r.vistos.inclinado > 0, 'com o mouse no topo, o calendário inclina', r.vistos);
      R.conferir(r.vistos['reserva acesa'] > 0, 'com o mouse em cima de uma reserva, ela acende', r.vistos);
      await foto('calendario-com-mouse', 'calendário, com o mouse em cima');
      // O cabeçalho fica por cima do topo: levar o mouse até ele é sair do topo
      await pagina.mouse.move(Math.round(aparelho.largura / 2), 12);
      await esperar(1200);
      const { visto: inclinado } = await ate(() => pagina.evaluate(() => document.querySelector('.mapa').classList.contains('mapa--inclina')), (v) => v === false, 5000);
      R.conferir(!inclinado, 'tirando o mouse, o calendário volta a ficar de frente, sem 3D', inclinado ? 'continuou inclinado' : undefined);
    });
  }

  await passo('Conta da comissão', async () => {
    const tem = await pagina.evaluate(() => {
      const c = document.querySelector('.conta');
      if (!c || !document.getElementById('conta-diaria')) return false;
      c.scrollIntoView({ block: 'center', behavior: 'instant' });
      return true;
    });
    if (!tem) { R.nota('a conta da comissão não existe nesta página'); return; }
    await esperar(2300); // o cartão entra e as barras crescem
    const ingles = /^en/i.test(base.lang);
    const reais = (v) => `R$ ${String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ingles ? ',' : '.')}`;
    const lida = () => pagina.evaluate(() => ({
      valor: document.getElementById('conta-diaria').value,
      diaria: document.querySelector('.conta__diaria').textContent.trim(),
      voce: document.querySelector('.conta__voce').textContent.trim(),
      ota: document.querySelector('.conta__ota').textContent.trim(),
    }));

    // O menor e o maior valor do controle saem do HTML: a página já teve o controle
    // de 150 a 2000 e de 150 a 4000, e o roteiro serve às duas
    const faixa = await pagina.evaluate(() => { const f = document.getElementById('conta-diaria'); return { min: Number(f.min), max: Number(f.max), passo: Number(f.step) || 1 }; });
    const curso = faixa.max - faixa.min;
    // Um valor no alto do controle, que não é o do HTML (1500, quando o controle vai de 150 a 2000)
    const alto = Math.round((faixa.min + curso * 0.73) / faixa.passo) * faixa.passo;
    // A agência fica com 15% da diária, arredondados para o real, e o dono com o resto (interface/conta.js)
    const agencia = Math.round(faixa.min * 0.15);

    await medirDurante('conta da comissão, os valores correndo', 1800, () => pagina.evaluate((alto) => {
      const f = document.getElementById('conta-diaria');
      f.value = String(alto);
      f.dispatchEvent(new Event('input', { bubbles: true }));
    }, alto));
    let c = await ate(lida, (v) => v.diaria === reais(alto), 7000);
    R.conferir(c.chegou, `a conta: com a diária em ${alto}, o valor corre até "${reais(alto)}"`, { ...c.visto, levou: `${(1.8 + c.ms / 1000).toFixed(1).replace('.', ',')} s` });

    // Pelo teclado, com o foco no controle: End vai ao máximo e Home ao mínimo
    await pagina.evaluate(() => document.getElementById('conta-diaria').focus({ preventScroll: true }));
    await pagina.keyboard.press('End');
    c = await ate(lida, (v) => v.diaria === reais(faixa.max), 7000);
    R.conferir(c.chegou && c.visto.valor === String(faixa.max), `pelo teclado, a tecla End leva a diária a "${reais(faixa.max)}"`, c.visto);
    await pagina.keyboard.press('Home');
    c = await ate(lida, (v) => v.diaria === reais(faixa.min) && v.voce === reais(faixa.min - agencia) && v.ota === reais(agencia), 7000);
    R.conferir(c.chegou, `a tecla Home leva a "${reais(faixa.min)}", com ${reais(faixa.min - agencia)} para o dono e ${reais(agencia)} para a agência`, c.visto);

    // Arrastando o botão do controle, do começo até uns 60% do trilho
    const trilho = await pagina.evaluate(() => {
      const r = document.getElementById('conta-diaria').getBoundingClientRect();
      return { x: r.left, y: r.top + r.height / 2, w: r.width };
    });
    await medirDurante('conta da comissão, arrastando o controle', 1500, () => arrastar(trilho.x + 13, trilho.y, trilho.x + trilho.w * 0.6, trilho.y, 500));
    await esperar(900);
    c = await lida();
    // Solto a 60% do trilho, o botão para entre 30% e 84% do curso (de 700 a 1700, quando o controle vai de 150 a 2000)
    R.conferir(Number(c.valor) > faixa.min + curso * 0.3 && Number(c.valor) < faixa.min + curso * 0.84, `arrastar o botão do controle (${comoArrasta}) muda a diária`, c);
    // A foto espera os três valores pararem no que o controle diz: tirada com a contagem ainda
    // correndo, mostra um número um passo antes do fim, e isso já foi lido como defeito
    const soltou = Number(c.valor);
    const parada = await ate(lida, (v) => v.diaria === reais(soltou) && v.ota === reais(Math.round(soltou * 0.15)) && v.voce === reais(soltou - Math.round(soltou * 0.15)), 4000);
    if (!parada.chegou) R.nota('4 s depois de soltar o controle, os valores da conta ainda não tinham parado no que ele diz', parada.visto);
    await foto('conta', 'conta da comissão, depois de arrastar');
  });

  await passo('Dúvidas', async () => {
    const fechada = await pagina.evaluate(() => {
      const d = [...document.querySelectorAll('#duvidas .pergunta')].find((p) => !p.open);
      if (!d) return null;
      d.setAttribute('data-medida', 'duvida');
      d.scrollIntoView({ block: 'center', behavior: 'instant' });
      return { caixa: Math.round(d.getBoundingClientRect().height), total: document.querySelectorAll('#duvidas .pergunta').length };
    });
    if (!fechada) { R.nota('não há dúvida fechada para abrir nesta página'); return; }
    await esperar(1000);
    // Espera a caixa chegar ao fim do movimento (a mola solta a altura), quadro a quadro
    const vigiar = (querAberta) => pagina.evaluate(async (querAberta) => {
      const d = document.querySelector('[data-medida="duvida"]');
      const r0 = Date.now();
      let n = 0;
      let comecou = 0;
      for (;;) {
        await window.__m.quadro();
        n++;
        const mexendo = d.style.height !== '' || d.classList.contains('fechando');
        if (!comecou && (mexendo || d.open === querAberta)) comecou = Date.now();
        const assentou = comecou && !mexendo && d.open === querAberta;
        if (assentou || Date.now() - r0 > 7000) {
          const resposta = d.querySelector('.pergunta__resposta');
          return { chegou: !!assentou, levou: Date.now() - (comecou || r0), ms: Date.now() - r0, quadros: n, aberta: d.open, caixa: Math.round(d.getBoundingClientRect().height), resposta: resposta ? Math.round(resposta.getBoundingClientRect().height) : 0 };
        }
      }
    }, querAberta);
    const mexer = async (nome, querAberta) => {
      let visto = null;
      await medir(nome, async () => {
        const vigiando = vigiar(querAberta);
        vigiando.catch(() => {});
        await esperar(150);
        await acionar('[data-medida="duvida"] > summary');
        visto = await vigiando;
        return { qps: (1000 * visto.quadros) / Math.max(1, visto.ms), lentos: null, pior: null, maior: null, grosso: base.grosso };
      });
      return visto;
    };
    const abriu = await mexer('dúvida abrindo', true);
    R.conferir(abriu.chegou && abriu.aberta && abriu.resposta > 0 && abriu.caixa >= fechada.caixa + abriu.resposta - 2, `dúvidas (${fechada.total}): a pergunta abre, e a resposta ganha altura`, { antes: fechada.caixa, depois: abriu.caixa, resposta: abriu.resposta, levou: `${abriu.levou} ms` });
    await foto('duvida', 'uma dúvida aberta');
    await esperar(500);
    const fechou = await mexer('dúvida fechando', false);
    R.conferir(fechou.chegou && !fechou.aberta && Math.abs(fechou.caixa - fechada.caixa) <= 1, 'a pergunta fecha, na altura de antes', { antes: fechada.caixa, depois: fechou.caixa, levou: `${fechou.levou} ms` });
  });

  await passo('Carrossel das ferramentas', async () => {
    const tem = await pagina.evaluate(() => {
      const v = document.querySelector('#resultados .vitrine');
      if (!v || !document.querySelector('#resultados .ficha')) return null;
      v.scrollIntoView({ block: 'center', behavior: 'instant' });
      const r = v.getBoundingClientRect();
      return { cima: r.top, baixo: r.bottom };
    });
    if (!tem) { R.nota('o carrossel não existe nesta página'); return; }
    // O mouse sai de cima: com ele em cima a fileira para
    await tirarMouse();
    await esperar(2200);
    const a = await pagina.evaluate(() => window.__m.fichas());
    const andando = await medir('carrossel, andando sozinho', () => pagina.evaluate(() => window.__m.medir(3000)), { anim: true });
    const b = await pagina.evaluate(() => ({ fichas: window.__m.fichas(), passo: window.__m.passo() }));
    const sozinho = await pagina.evaluate((p) => window.__m.andou(p.a, p.b), { a, b: b.fichas });
    // Em 3 s a fileira anda mais de 20 px. Só que ela ganha velocidade quadro a quadro, e cada
    // quadro conta no máximo 0,05 s (interface/vitrine.js, para não dar salto depois de uma pausa):
    // navegador que desenha menos de 20 quadros por segundo a vê andar mais devagar que o relógio,
    // de propósito. O piso desce junto, e nunca a zero: fileira parada continua sendo falha
    const lento = andando.qps < 20;
    const piso = lento ? Math.max(4, andando.qps) : 20;
    if (!base.reduzir) R.conferir(sozinho > piso, 'o carrossel anda sozinho', `${Math.round(sozinho)} px em 3 s (uma ficha tem ${b.passo} px)${lento ? `. A ${Math.round(andando.qps)} quadros por segundo o piso é de ${Math.round(piso)} px, e não de 20: a fileira conta no máximo 0,05 s por quadro` : ''}`);

    const setas = await pagina.evaluate(() => [...document.querySelectorAll('#resultados [data-passar]')].map((s) => {
      const c = s.getBoundingClientRect();
      return { sentido: s.dataset.passar, largura: Math.round(c.width), altura: Math.round(c.height), aVista: getComputedStyle(s).display !== 'none' && getComputedStyle(s).visibility !== 'hidden' && c.width > 0 };
    }));
    R.conferir(setas.length === 2 && setas.every((s) => s.aVista), 'o carrossel tem as duas setas, à vista', setas);
    if (setas.length === 2 && setas.every((s) => s.aVista)) {
      const avanca = '#resultados [data-passar="1"]';
      // Com mouse: ele vai para cima da seta e a fileira para. Com o dedo: toca-se direto
      if (!aparelho.toque) { await pagina.hover(avanca); await pagina.evaluate(() => window.__m.fileiraParar(4000)); }
      const antes = await pagina.evaluate(() => window.__m.fichas());
      let depois = null;
      await medir('carrossel, passando uma ficha pela seta', async () => {
        await acionar(avanca);
        depois = await pagina.evaluate(() => window.__m.fileiraParar(6000));
        return { qps: (1000 * depois.quadros) / Math.max(1, depois.ms), lentos: null, pior: null, maior: null, grosso: base.grosso };
      });
      const comSeta = await pagina.evaluate((p) => window.__m.andou(p.a, p.b), { a: antes, b: depois.fichas });
      R.conferir(depois.parou && comSeta > 40 && comSeta < b.passo * 2.2, 'a seta passa uma ficha, e a fileira para', `andou ${Math.round(comSeta)} px (uma ficha tem ${b.passo} px), ${depois.parou ? 'parou' : 'NÃO parou'}`);
      await foto('carrossel', 'carrossel, depois da seta');
    }

    // Arrastar a fileira para a esquerda
    await tirarMouse();
    const janela = await pagina.evaluate(() => {
      const r = document.querySelector('#resultados .fichas-janela').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, y0: Math.round(window.scrollY) };
    });
    const mao = Math.round(Math.min(170, janela.w * 0.36));
    const a2 = await pagina.evaluate(() => window.__m.fichas());
    await medirDurante('carrossel, arrastando a fileira', 1500, () => arrastar(janela.x + mao, janela.y, janela.x - mao, janela.y, 320));
    const b2 = await pagina.evaluate(() => ({ fichas: window.__m.fichas(), y: Math.round(window.scrollY) }));
    const arrastado = await pagina.evaluate((p) => window.__m.andou(p.a, p.b), { a: a2, b: b2.fichas });
    R.conferir(arrastado > mao, `arrastar a fileira (${comoArrasta}) a leva junto`, `mão andou ${mao * 2} px, fileira andou ${Math.round(arrastado)} px`);
    R.conferir(Math.abs(b2.y - janela.y0) <= 2, 'arrastar a fileira de lado não rola a página', `rolagem foi de ${janela.y0} a ${b2.y} px`);
    await tirarMouse();
    const semDesenho = await pagina.evaluate(() => {
      const j = document.querySelector('#resultados .fichas-janela').getBoundingClientRect();
      return [...document.querySelectorAll('#resultados .ficha')].filter((f) => { const r = f.getBoundingClientRect(); return r.right > j.left + 8 && r.left < j.right - 8 && !f.classList.contains('vista'); }).length;
    });
    R.conferir(semDesenho === 0, 'as fichas à vista estão com o desenho montado', semDesenho ? `${semDesenho} sem montar` : undefined);
  });

  await passo('Menu', async () => {
    await noTopo();
    const gaveta = await pagina.evaluate(() => {
      const b = document.querySelector('.cabecalho__abrir');
      return !!b && getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().width > 0;
    });
    if (gaveta) {
      await medirDurante('menu do celular abrindo', 1100, () => acionar('.cabecalho__abrir'));
      const aberto = await pagina.evaluate(() => {
        const g = document.getElementById('cabecalho-gaveta');
        return { aVista: !!g && !g.hidden, expandido: document.querySelector('.cabecalho__abrir').getAttribute('aria-expanded') };
      });
      R.conferir(aberto.aVista && aberto.expandido === 'true', 'o menu do celular abre', aberto);
      await esperar(700); // o painel termina de entrar, e o primeiro meio segundo dele não aceita toque
      await foto('menu', 'menu do celular aberto');
      await acionar('.gaveta__fechar');
      const fechou = await ate(() => pagina.evaluate(() => document.getElementById('cabecalho-gaveta').hidden), (v) => v === true, 4000);
      R.conferir(fechou.chegou, 'o menu do celular fecha', `levou ${fechou.ms} ms`);
    } else if (base.comMouse) {
      const tem = await pagina.evaluate(() => !!document.querySelector('.cabecalho__produto'));
      if (!tem) return;
      await pagina.hover('.cabecalho__produto');
      const abriu = await ate(() => pagina.evaluate(() => document.querySelector('.cabecalho__produto').classList.contains('aberto')), (v) => v === true, 2500);
      R.conferir(abriu.chegou, 'com o mouse em "Produto", o submenu do cabeçalho abre', `levou ${abriu.ms} ms`);
      await esperar(450); // o painel leva 0,2 s para aparecer e a seta, 0,3 s: a foto é do submenu já aberto, e não no meio do caminho
      await foto('submenu', 'submenu do cabeçalho');
      await pagina.mouse.move(Math.round(aparelho.largura / 2), Math.round(aparelho.altura * 0.8));
      const fechou = await ate(() => pagina.evaluate(() => document.querySelector('.cabecalho__produto').classList.contains('aberto')), (v) => v === false, 2500);
      R.conferir(fechou.chegou, 'tirando o mouse, o submenu fecha', `levou ${fechou.ms} ms`);
    }
  });

  await passo('Números, planos e saídas', async () => {
    const v = await pagina.evaluate(() => ({
      numeros: [...document.querySelectorAll('[data-contar]')].map((n) => ({ texto: n.textContent.trim(), contado: n.dataset.contado === '1', pedacos: n.children.length })),
      planos: [...document.querySelectorAll('#planos .plano')].map((p) => { const c = p.getBoundingClientRect(); return { topo: Math.round(c.top + window.scrollY), esquerda: Math.round(c.left), largura: Math.round(c.width) }; }),
      botoes: [...document.querySelectorAll('#planos .plano__botao')].map((b) => b.href),
      agenda: [...document.querySelectorAll('#agendar a')].map((a) => a.href),
      perfis: document.querySelectorAll('#para-quem .perfil').length,
    }));
    if (v.numeros.length) R.conferir(v.numeros.every((n) => n.contado && n.pedacos === 0), `os ${v.numeros.length} números que contam chegaram ao valor final`, v.numeros.map((n) => n.texto));
    const tres = v.planos.length === 3;
    const lado = tres && v.planos.every((c) => Math.abs(c.topo - v.planos[0].topo) <= 2) && v.planos[0].esquerda < v.planos[1].esquerda && v.planos[1].esquerda < v.planos[2].esquerda;
    const pilha = tres && v.planos[0].topo < v.planos[1].topo && v.planos[1].topo < v.planos[2].topo;
    if (aparelho.largura >= 1200) R.conferir(lado, 'os três planos ficam lado a lado', v.planos);
    else R.conferir(tres && (lado || pilha) && v.planos.every((c) => c.largura <= base.largura), `os três planos cabem na tela (${lado ? 'lado a lado' : 'um embaixo do outro'})`, v.planos);
    R.conferir(v.botoes.length === 3 && ['start', 'core', 'max'].every((p, i) => v.botoes[i] === CHECKOUT + p), 'os três botões dos planos levam ao checkout do Aura', v.botoes);
    // No celular em pé a fileira dos planos tem a altura do plano da vez (celular/celular.css
    // e interface/celular.js): em cada parada o cartão não pode cortar o próprio pé nem ficar
    // com pé vazio. Vale medir em cada navegador: a conta usa max-height com variável,
    // overflow: clip e o lugar dos filhos no layout
    const pes = await pagina.evaluate(async () => {
      const lista = document.querySelector('#planos .planos__lista');
      if (!lista || getComputedStyle(lista).getPropertyValue('--altura').trim() !== 'da-vez') return null;
      const px = (valor) => parseFloat(valor) || 0;
      const de = lista.scrollLeft;
      const medidos = [];
      for (const cartao of [...lista.children]) {
        lista.scrollTo({ left: cartao.offsetLeft - lista.children[0].offsetLeft, behavior: 'instant' });
        await new Promise((ok) => setTimeout(ok, 500));
        const caixa = cartao.getBoundingClientRect();
        const ultimo = [...cartao.children].reverse().find((f) => !/absolute|fixed/.test(getComputedStyle(f).position));
        const cs = getComputedStyle(cartao);
        const fim = ultimo ? ultimo.getBoundingClientRect().bottom + px(getComputedStyle(ultimo).marginBottom) + px(cs.paddingBottom) + px(cs.borderBottomWidth) : caixa.bottom;
        // pe: quanto a caixa passa do fim do conteúdo (negativo: o conteúdo passa da caixa)
        medidos.push({ altura: Math.round(caixa.height), pe: Math.round(caixa.bottom - fim) });
      }
      lista.scrollTo({ left: de, behavior: 'instant' });
      await new Promise((ok) => setTimeout(ok, 300));
      return medidos;
    });
    if (pes) R.conferir(pes.length === 3 && pes.every((p) => p.pe >= -2 && p.pe <= 3), 'no celular, a fileira dos planos tem a altura do plano da vez: nenhum cartão com o pé cortado nem vazio', pes);
    R.conferir(v.agenda.some((h) => /homio\.com\.br\/agendar-demo/.test(h)) && v.agenda.some((h) => /^https:\/\/wa\.me\//.test(h)), 'o cartão de agendar tem a agenda da Homio e o WhatsApp', v.agenda);

    // Com mouse, o cartão de perfil sobe um pouco quando o ponteiro passa por cima
    if (base.comMouse && v.perfis) {
      await pagina.evaluate(() => document.querySelector('#para-quem .perfil').scrollIntoView({ block: 'center', behavior: 'instant' }));
      await esperar(1600);
      const altura = () => pagina.evaluate(() => Math.round(document.querySelector('#para-quem .perfil').getBoundingClientRect().top * 10) / 10);
      const antes = await altura();
      await pagina.hover('#para-quem .perfil');
      await esperar(500);
      const { visto: depois } = await ate(altura, (v) => v < antes - 1, 3000);
      R.conferir(depois < antes - 1, 'com o mouse em cima, o cartão de perfil sobe', `de ${antes} para ${depois} px`);
      await pagina.mouse.move(Math.round(aparelho.largura / 2), 12);
    }
  });

  if (fotografar) {
    await passo('Fotos de cada seção', async () => {
      const comMarcador = sessao.marcador ? await sessao.marcador(true) : false;
      R.nota('marcador de quadros do navegador nas fotos', comMarcador ? 'ligado' : 'este navegador não oferece por automação');
      for (const id of SECOES) {
        const existe = await pagina.evaluate((id) => window.__m.irPara(id), id);
        if (!existe) continue;
        await esperar(1400);
        await foto(`secao-${id}`, `#${id}`);
      }
      if (sessao.marcador) await sessao.marcador(false);
    });
  }

  // Por último: trocar de idioma abre outra página
  await passo('Botão de idioma', async () => {
    const onde = () => pagina.evaluate(() => {
      let secao = '';
      document.querySelectorAll('main section[id]').forEach((s) => { const c = s.getBoundingClientRect(); if (c.top <= 1 && c.height > 0) secao = s.id; });
      return { lang: document.documentElement.lang, caminho: window.location.pathname, pronto: document.readyState === 'complete' && window.homioPronto === true, secao };
    });
    // Clica no botão e espera a outra página. Se ela não vier, clica mais uma vez:
    // uma falha de rede do navegador numa única navegação não é defeito do botão
    // (a falha fica na lista de erros da rodada, e o número de cliques é dito)
    const trocar = async () => {
      const antes = await onde();
      let chegou = { chegou: false, visto: antes };
      let cliques = 0;
      while (cliques < 2 && !chegou.chegou) {
        cliques++;
        const gaveta = await pagina.evaluate(() => {
          const b = document.querySelector('.cabecalho__abrir');
          const aVista = !!b && getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().width > 0;
          return { aVista, aberta: aVista && b.getAttribute('aria-expanded') === 'true' };
        });
        if (gaveta.aVista) {
          if (!gaveta.aberta) { await acionar('.cabecalho__abrir'); await esperar(1300); }
          await acionar('.gaveta__idioma');
        } else {
          await acionar('.cabecalho__idioma');
        }
        chegou = await ate(onde, (v) => !!v && v.pronto && v.lang !== antes.lang, 25000);
      }
      await esperar(1300); // a letra chega e o lugar é reposto
      return { antes, depois: chegou.chegou ? await onde() : chegou.visto, chegou: chegou.chegou, cliques };
    };
    // No meio dos planos, para ver se a outra página abre na mesma seção
    await pagina.evaluate(() => { window.__m.irPara('planos'); window.scrollBy({ top: 160, left: 0, behavior: 'instant' }); });
    await esperar(600);
    const ida = await trocar();
    R.conferir(ida.chegou && /^en/i.test(ida.depois.lang) && /\/en\/(index\.html)?$/.test(ida.depois.caminho), 'o botão de idioma leva à página em inglês', ida.depois);
    if (ida.cliques > 1) R.nota(ida.chegou ? 'a página em inglês só abriu no segundo clique: no primeiro, o navegador não carregou a outra página' : 'a página em inglês não abriu em dois cliques', R.erros.filter((e) => /não carregou/.test(e)).slice(-2));
    if (!ida.chegou) return;
    R.conferir(ida.depois.secao === 'planos', 'a página em inglês abre na mesma seção em que a leitura estava (planos)', ida.depois.secao);
    await instalar(pagina);
    await foto('ingles', 'página em inglês, nos planos');
    const volta = await trocar();
    R.conferir(volta.chegou && /^pt/i.test(volta.depois.lang) && !/\/en\//.test(volta.depois.caminho), 'clicar de novo volta ao português', volta.depois);
    if (volta.cliques > 1) R.nota(volta.chegou ? 'a volta ao português só aconteceu no segundo clique: no primeiro, o navegador não carregou a outra página' : 'a volta ao português não aconteceu em dois cliques', R.erros.filter((e) => /não carregou/.test(e)).slice(-2));
  });

  separarErros(R, sessao);
  R.conferir(R.erros.length === 0, 'nenhum erro de JavaScript e nenhum arquivo que não carregou, do começo ao fim', R.erros.length ? R.erros.slice(0, 8) : undefined);
  conferirAnimacoes(R, 'nenhuma animação rodando fora da tela');
  return R;
}

/* ── A página inteira, tela por tela ─────────────────────────────── */

// A rodada completa fotografa cada passo e a primeira tela de cada seção. Num
// celular a página passa de 15.000 px, e mais da metade dela fica sem foto: os
// depoimentos, o segundo e o terceiro plano, os cartões de baixo, o rodapé. Esta
// rodada desce do topo ao rodapé parando de tela em tela. Em cada parada conta os
// quadros na chegada, espera o que está à vista terminar de entrar, conta os
// quadros com a tela parada e fotografa. Não usa nada da página: só rola.
async function rodarTelas(sessao, { url, aparelho, pastaDasFotos = '', dizer = console.log }) {
  const { pagina } = sessao;
  const R = caderno(dizer);
  R.erros = escutarErros(pagina);
  const medir = medidor(sessao, R, dizer);
  const foto = fotografo(pagina, R, pastaDasFotos);
  try {
    await pagina.goto('about:blank').catch(() => {});
    R.regua = Math.round(await pagina.evaluate(REGUA));
    dizer(`  régua: numa página em branco, ${R.regua} quadros por segundo`);

    dizer('  Abertura');
    const resposta = await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    R.estado = resposta ? resposta.status() : 0;
    await instalar(pagina);
    await ate(() => pagina.evaluate(() => document.readyState === 'complete' && window.homioPronto === true && document.documentElement.classList.contains('pronto')), (v) => v === true, 20000);
    await pagina.evaluate(() => Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 12000))]).then(() => true));
    await esperar(600);
    await ate(() => pagina.evaluate(() => { const t = document.querySelector('.hero h1'); return t ? parseFloat(getComputedStyle(t).opacity) : 1; }), (v) => v > 0.99, 8000);
    const base = await pagina.evaluate(() => {
      const raiz = document.documentElement;
      return {
        pronto: window.homioPronto === true, js: raiz.classList.contains('js'), classePronto: raiz.classList.contains('pronto'),
        lang: raiz.lang, janela: `${window.innerWidth} x ${window.innerHeight}`, larguraJanela: window.innerWidth, alturaJanela: window.innerHeight,
        largura: raiz.clientWidth, rolavel: raiz.scrollWidth, altura: raiz.scrollHeight, fixo: window.__m.fixo(),
        densidade: window.devicePixelRatio, relogio: window.__m.relogio, grosso: window.__m.grosso,
        reduzir: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        entradas: document.querySelectorAll('[data-revelar]').length,
      };
    });
    R.base = base;
    R.conferir(R.estado === 200, 'a página respondeu 200', R.estado);
    R.conferir(base.pronto && base.js && base.classePronto, 'o sistema de interface ligou (homioPronto, classes "js" e "pronto")', { homioPronto: base.pronto, js: base.js, pronto: base.classePronto });
    R.conferir(base.larguraJanela === aparelho.largura, `a página tem a largura do aparelho (${aparelho.largura} px)`, base.janela);
    if (base.grosso) R.nota('o relógio que a página enxerga anda aos saltos', `de ${Math.round(base.relogio * 10) / 10} em ${Math.round(base.relogio * 10) / 10} ms: os quadros foram contados pela quantidade no intervalo`);

    // De uma parada para a seguinte anda-se nove décimos do que a tela mostra abaixo do cabeçalho:
    // o fim de uma foto aparece de novo no começo da outra, e nada fica sem foto
    const avanco = Math.max(200, Math.round((base.alturaJanela - base.fixo) * 0.9));
    R.nota('como a página é percorrida', `página de ${base.altura} px, tela de ${base.alturaJanela} px, cabeçalho de ${Math.round(base.fixo)} px: uma parada a cada ${avanco} px`);

    dizer('  Do topo ao rodapé');
    const atrasadas = [];
    const largas = [];
    const desvios = [];
    let y = 0;
    let n = 0;
    for (;;) {
      n++;
      // Onde esta parada cai: a seção que vai ficar no meio da tela. O fundo da página é lido de
      // novo a cada volta, porque a altura dela muda um pouco quando um bloco entra
      const onde = await pagina.evaluate((y) => {
        const fundo = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const alvo = Math.min(y, fundo);
        const meio = alvo + window.innerHeight / 2;
        let secao = '';
        document.querySelectorAll('main section[id], footer').forEach((s) => {
          const c = s.getBoundingClientRect();
          const alto = c.top + window.scrollY;
          if (c.height > 0 && alto <= meio && alto + c.height > meio) secao = s.id || 'rodape';
        });
        return { y: Math.round(alvo), fundo: Math.round(fundo), secao: secao || 'entre-secoes' };
      }, y);
      const nome = `tela ${String(n).padStart(2, '0')}, ${onde.secao}`;
      await medir(`${nome}, chegando`, () => pagina.evaluate((y) => { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); return window.__m.medir(1200); }, onde.y));
      const e = await ate(() => pagina.evaluate(() => window.__m.entradas()), (v) => v.quantas === 0, 6000);
      if (!e.chegou) atrasadas.push(`${nome}: ${e.visto ? e.visto.faltam.join('; ') : 'a página não respondeu'}`);
      await esperar(300);
      await medir(`${nome}, parada`, () => pagina.evaluate(() => window.__m.medir(1200)), { anim: true });
      // A largura e a rolagem, lidas logo antes da foto. A ferramenta rolou até onde.y e não mexeu
      // mais: se a página está em outro ponto, quem moveu foi o navegador ou a página, e a foto desta
      // parada mostra outro trecho. Visto no WebKit, que recua a rolagem quando um bloco entra na tela
      const agora = await pagina.evaluate(() => ({ sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth, y: Math.round(window.scrollY) }));
      if (agora.sobra > 0) largas.push(`${nome}: ${agora.sobra} px`);
      if (Math.abs(agora.y - onde.y) > 2) desvios.push(`${nome}: pedida a ${onde.y} px do alto, estava a ${agora.y} px na hora da foto (${agora.y < onde.y ? `${onde.y - agora.y} px acima` : `${agora.y - onde.y} px abaixo`})`);
      await foto(onde.secao, `${nome}, a ${onde.y} px do alto`);
      if (onde.y >= onde.fundo - 2 || n >= 90) break;
      y = Math.min(onde.fundo, onde.y + avanco);
    }
    R.paradas = n;
    R.avanco = avanco;

    // Não entra nas conferências: é do encontro do navegador com a página, e não da rodada. Fica em
    // nota, para quem compara as fotos, e vai para o resumo. O roda.cjs conta esses recuos com a roda
    R.desvios = desvios;
    if (desvios.length) R.nota('a página não ficou onde a rolagem foi pedida, e a foto dessas paradas mostra outro trecho. A ferramenta rola e não mexe mais: quem moveu foi o navegador ou a página. Para contar os recuos com a roda do mouse: node scripts/navegadores/roda.cjs', desvios.slice(0, 8));

    R.conferir(atrasadas.length === 0, `nas ${n} paradas, o que estava à vista terminou de entrar`, atrasadas.length ? atrasadas.slice(0, 6) : undefined);
    R.conferir(largas.length === 0, `em nenhuma das ${n} paradas a página passa da largura da tela`, largas.length ? largas.slice(0, 6) : undefined);
    // As fotos já foram tiradas. O que espera o gesto numa fileira que desliza de lado é
    // buscado agora, antes da conta (m.deslizarFileiras)
    const fim = await pagina.evaluate(async () => {
      const buscados = await window.__m.deslizarFileiras();
      const semEntrar = [...document.querySelectorAll('[data-revelar]:not(.visivel)')].map((el) => window.__m.nome(el));
      return { total: document.querySelectorAll('[data-revelar]').length, semEntrar: semEntrar.slice(0, 8), quantas: semEntrar.length, buscados };
    });
    R.conferir(fim.quantas === 0, `vista tela por tela, a página fez as ${fim.total} entradas dela`, fim.quantas
      ? fim.semEntrar
      : (fim.buscados ? `${fim.buscados} esperavam o gesto numa fileira que desliza de lado; a ferramenta deslizou a fileira até cada um, e todos entraram` : undefined));
    separarErros(R, sessao);
    R.conferir(R.erros.length === 0, 'nenhum erro de JavaScript e nenhum arquivo que não carregou, da primeira à última tela', R.erros.length ? R.erros.slice(0, 8) : undefined);
    conferirAnimacoes(R, 'nenhuma animação rodando fora da tela, em nenhuma parada', 8);
  } catch (e) {
    R.conferir(false, 'a rodada tela por tela chegou ao fim', String(e && e.message ? e.message : e).split('\n')[0]);
  }
  return R;
}

/* ── Com "reduzir movimento" ligado ──────────────────────────────── */

async function rodarReduzido(sessao, { url, dizer = console.log }) {
  const { pagina } = sessao;
  const R = caderno(dizer);
  R.erros = escutarErros(pagina);
  try {
    await pagina.goto(url, { waitUntil: 'load', timeout: 90000 });
    await instalar(pagina);
    await ate(() => pagina.evaluate(() => window.homioPronto === true && document.documentElement.classList.contains('pronto')), (v) => v === true, 20000);
    await esperar(1500);
    const v = await pagina.evaluate(async () => {
      const m = window.__m;
      const a = m.fichas();
      await m.pausa(1500);
      const b = m.fichas();
      const semEntrar = [...document.querySelectorAll('[data-revelar]:not(.visivel)')].map((el) => m.nome(el));
      const rodando = document.getAnimations ? document.getAnimations().filter((x) => x.playState === 'running' && x.effect && x.effect.target).map((x) => `${x.animationName || x.transitionProperty || 'sem nome'} em ${m.nome(x.effect.target)}`) : [];
      return {
        reduzir: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        total: document.querySelectorAll('[data-revelar]').length, semEntrar: semEntrar.slice(0, 6), quantas: semEntrar.length,
        rodando: [...new Set(rodando)].slice(0, 8), quantasRodando: rodando.length,
        carrossel: Math.round(m.andou(a, b) * 10) / 10,
        sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    if (!v.reduzir && sessao.escondeReduzir) {
      // Navegador que esconde esse pedido da página de propósito (a receita dele diz qual e por quê):
      // não há o que conferir, e não conta como falha. Fica dito, para quem lê o resumo
      R.naoRepassa = true;
      R.nota(`este navegador não repassa à página o pedido de "reduzir movimento": ${sessao.escondeReduzir}`);
      return R;
    }
    R.conferir(v.reduzir, 'o navegador diz à página que o visitante pediu "reduzir movimento"', v.reduzir);
    if (!v.reduzir) {
      // Sem a preferência chegar à página, ela se comporta como na rodada normal: o resto desta rodada não diria nada
      R.nota('a página não ficou sabendo do pedido de reduzir movimento, e por isso o resto desta rodada não foi conferido neste navegador');
      return R;
    }
    R.conferir(v.quantas === 0, `com reduzir movimento, as ${v.total} entradas já estão à vista, sem rolar`, v.quantas ? v.semEntrar : undefined);
    R.conferir(v.carrossel < 1, 'com reduzir movimento, o carrossel não anda sozinho', `${v.carrossel} px em 1,5 s`);
    R.conferir(v.quantasRodando === 0, 'com reduzir movimento, nenhuma animação fica rodando', v.quantasRodando ? v.rodando : undefined);
    R.conferir(v.sobra <= 0, 'com reduzir movimento, a página não passa da largura da tela', `${v.sobra} px`);
    // A dúvida abre direto, sem mola
    const abriu = await pagina.evaluate(async () => {
      const d = [...document.querySelectorAll('#duvidas .pergunta')].find((p) => !p.open);
      if (!d) return null;
      d.scrollIntoView({ block: 'center', behavior: 'instant' });
      await window.__m.pausa(300);
      d.querySelector('summary').click();
      await window.__m.quadro(); await window.__m.quadro(); await window.__m.quadro();
      return { aberta: d.open, mexendo: d.style.height !== '' };
    });
    if (abriu) R.conferir(abriu.aberta && !abriu.mexendo, 'com reduzir movimento, a dúvida abre de uma vez', abriu);
    separarErros(R, sessao);
    R.conferir(R.erros.length === 0, 'com reduzir movimento, nenhum erro de JavaScript e nenhum arquivo que não carregou', R.erros.length ? R.erros.slice(0, 6) : undefined);
  } catch (e) {
    R.conferir(false, 'a rodada com reduzir movimento chegou ao fim', String(e && e.message ? e.message : e).split('\n')[0]);
  }
  return R;
}

module.exports = { SECOES, cpu, ocupacao, rodar, rodarReduzido, rodarTelas };
