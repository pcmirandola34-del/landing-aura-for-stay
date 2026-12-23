// Homio Stay: casos da varredura (scripts/varrer/casos.cjs)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript e expõe window.__casos: cada função é uma situação de uso que a
// conferência e a varredura por largura não cobrem, e devolve
// { defeito, detalhe }, com o que mediu. O casos.cjs chama uma por uma e faz o
// que só o navegador de fora consegue: apertar tecla de verdade, deitar a tela,
// imitar a impressão, voltar pelo histórico, frear o processador.
// Não se roda sozinho:  node scripts/varrer/casos.cjs
//
// São os casos da landing da Homio Stay (topo, plataforma, reservas diretas,
// depoimento, para quem, ferramentas, planos, dúvidas e agendar), com a prévia do
// cabeçalho da Homio, que é o único menu.
(() => {
  'use strict';

  const erros = [];
  addEventListener('error', (e) => erros.push(String(e.message || e)));
  addEventListener('unhandledrejection', (e) => erros.push('promessa: ' + String(e.reason)));
  const erroOriginal = console.error;
  console.error = function (...a) {
    erros.push(a.map(String).join(' '));
    return erroOriginal.apply(this, a);
  };

  // Como a página chegou: aberta de novo, ou devolvida pelo navegador como estava
  let chegada = null;
  addEventListener('pageshow', (e) => { chegada = e.persisted ? 'guardada' : 'nova'; });

  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const quadro = () => new Promise((ok) => requestAnimationFrame(() => ok()));
  // Um quadro desenhado, sem ficar preso se o quadro não vier (computador ocupado)
  const quadroOuQuase = () => Promise.race([quadro(), esperar(250)]);
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const r = (defeito, detalhe) => ({ defeito: !!defeito, detalhe });
  // Topo na página pelo layout (sem as animações)
  const topo = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const opacidade = (el) => parseFloat(getComputedStyle(el).opacity);
  const exibido = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  // O fundo atrás deste texto vai para o papel? Sobe até o primeiro elemento com
  // fundo pintado e vê se ele pede "print-color-adjust: exact" (sem isso, quem
  // imprime sem mexer em nada imprime sem os fundos)
  const fundoVaiJunto = (el) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const e = getComputedStyle(n);
      const fundo = (e.backgroundColor.match(/[\d.]+/g) || []).map(Number);
      const pintado = (fundo.length === 3 || fundo[3] > 0) && e.backgroundColor !== 'transparent' || e.backgroundImage !== 'none';
      if (pintado) return (e.getPropertyValue('print-color-adjust') || e.getPropertyValue('-webkit-print-color-adjust')) === 'exact';
    }
    return false;
  };
  // A regra de foco que põe contorno ou sombra na bolinha de um controle de arrastar
  // (input range). Lê o texto da regra: com var() no meio, as propriedades soltas vêm vazias
  const marcaNaBolinha = (el) => {
    const regras = [];
    const juntar = (lista) => {
      for (const regra of lista) {
        if (regra.selectorText) regras.push(regra);
        else if (regra.cssRules && (!regra.media || matchMedia(regra.media.mediaText).matches)) juntar(regra.cssRules);
      }
    };
    for (const folha of document.styleSheets) { try { juntar(folha.cssRules); } catch (erro) { /* folha de outro endereço: não se lê */ } }
    return regras.some((regra) => regra.selectorText.split(',').some((seletor) => {
      const m = seletor.trim().match(/^(.*?):focus(?:-visible)?::-(?:webkit-slider|moz-range)-thumb$/);
      if (!m) return false;
      let vale = false;
      try { vale = el.matches(m[1] || '*'); } catch (erro) { vale = false; }
      const texto = regra.style.cssText;
      return vale && (/(^|;)\s*outline(-width|-style)?\s*:\s*(?!none|0(px)?\s*(;|$))/.test(texto) || /(^|;)\s*box-shadow\s*:\s*(?!none)/.test(texto));
    }));
  };
  // Quanto do fio já se desenhou: a propriedade scale de um ::before ("none" é inteiro)
  const escala = (el, pseudo) => { const s = getComputedStyle(el, pseudo).scale; return s === 'none' ? 1 : parseFloat(s); };
  // Uma dúvida: quanto da resposta está aberto, em px (a altura dela menos a da pergunta)
  const respostaAVista = (pergunta) => Math.round(pergunta.offsetHeight - pergunta.querySelector('summary').offsetHeight);

  // Nome curto para achar o elemento no HTML
  function nome(el) {
    if (!el || el === document.body) return 'a página (nenhum elemento)';
    let n = el.tagName.toLowerCase();
    if (el.id) n += '#' + el.id;
    else if (typeof el.className === 'string' && el.className.trim()) n += '.' + el.className.trim().split(/\s+/)[0];
    const texto = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    return texto ? `${n} "${texto}"` : n;
  }

  async function pronto() {
    const t0 = performance.now();
    while (!(window.homioPronto && document.documentElement.classList.contains('pronto')) && performance.now() - t0 < 8000) {
      await esperar(50);
    }
    await esperar(400);
  }

  // Rola como uma pessoa: em passos, para as molas e a cena receberem o movimento,
  // e espera o quadro de cada passo ser desenhado (só o relógio não basta)
  async function rolarAte(y, passos = 14, intervalo = 30) {
    y = Math.max(0, Math.min(y, maxRolagem()));
    const de = scrollY;
    for (let i = 1; i <= passos; i++) {
      scrollTo({ top: de + (y - de) * i / passos, behavior: 'instant' });
      await esperar(intervalo);
      await quadroOuQuase();
    }
  }

  /* ── Cores ── */
  function cor(texto) {
    const n = (texto.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
    if (/^color\(srgb/.test(texto)) return [n[0] * 255, n[1] * 255, n[2] * 255, n[3] === undefined ? 1 : n[3]];
    return [n[0] || 0, n[1] || 0, n[2] || 0, n[3] === undefined ? 1 : n[3]];
  }
  const sobre = (cima, baixo) => {
    const a = cima[3];
    return [0, 1, 2].map((i) => cima[i] * a + baixo[i] * (1 - a)).concat(1);
  };
  const luminancia = (c) => {
    const [vr, vg, vb] = c.slice(0, 3).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * vr + 0.7152 * vg + 0.0722 * vb;
  };
  const contraste = (a, b) => {
    const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
  };
  const BRANCO = [255, 255, 255, 1];

  // Os números que contam, como estão à vista e como ficam no fim da contagem
  // (enquanto conta, o interface/revelar.js põe o número que anda num <span
  // aria-hidden> e o valor final num <span> só para leitor de tela; no papel,
  // é este que aparece). Número que não aparece não entra: o "+40" e o "48 h"
  // da faixa de reservas são desenho e podem ficar fora do papel, porque o título
  // de cada cartão já os diz
  function numerosQueContam() {
    return $$('[data-contar]').filter(exibido).map((n) => {
      const andando = n.querySelector('[aria-hidden="true"]');
      const final = n.querySelector('.visualmente-oculto');
      const aVista = [andando, final].filter((s) => s && exibido(s) && s.offsetWidth > 1).map((s) => s.textContent.trim()).join(' ');
      return { visivel: andando ? aVista : n.textContent.trim(), final: (final || n).textContent.trim() };
    });
  }

  // Os elementos que seguram texto à vista (fora o que é só para leitor de tela)
  function comTexto() {
    const vistos = new Set();
    const andador = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let no = andador.nextNode(); no; no = andador.nextNode()) {
      const el = no.parentElement;
      if (!no.nodeValue.trim() || vistos.has(el) || !el.getClientRects().length) continue;
      if (el.closest('script, style, .visualmente-oculto')) continue;
      vistos.add(el);
    }
    return [...vistos];
  }

  window.__casos = {
    async pronto() { await pronto(); return true; },
    erros: () => erros.slice(0, 5),
    chegada: () => chegada,
    // Antes de sair da página: a próxima chegada (nova ou guardada) conta do zero
    sair() { chegada = null; return true; },

    async irPara(y) {
      await pronto();
      await rolarAte(y === 'fim' ? maxRolagem() : y);
      await esperar(700);
      return Math.round(scrollY);
    },

    // Direto ao número que conta, sem rolar: ele começa na hora
    irAoNumero() {
      $('[data-contar]').scrollIntoView({ block: 'center', behavior: 'instant' });
      return true;
    },

    // Onde fica o meio de um elemento na tela (para o mouse de verdade)
    meio(seletor) {
      const c = $(seletor).getBoundingClientRect();
      return { x: Math.round(c.left + c.width / 2), y: Math.round(c.top + c.height / 2) };
    },

    /* ── Menu do cabeçalho da Homio pelo teclado, em tela estreita ──
       O casos.cjs põe o foco no botão do menu, aperta Enter e depois Tab. O painel
       cobre a tela e o resto da página para: o foco não pode sair dele por trás. */
    async focarMenu() {
      await pronto();
      const botao = $('.cabecalho__abrir');
      botao.focus();
      return document.activeElement === botao;
    },
    menuTeclado() {
      const painel = $('.gaveta');
      const el = document.activeElement;
      const dentro = painel.contains(el);
      return r(painel.hidden || !dentro,
        `Enter no botão ${painel.hidden ? 'NÃO abriu o menu' : 'abriu o menu'}; o Tab seguinte foi para ${nome(el)}, ` +
        `${dentro ? 'dentro do menu' : 'fora do menu'}`);
    },
    // Depois de várias voltas do Tab: o foco está no painel (ou na barra do navegador), nunca na página parada
    menuDepoisDosTabs(vezes) {
      const el = document.activeElement;
      const naPagina = el && el !== document.body && !$('.gaveta').contains(el);
      return r($('.gaveta').hidden || naPagina,
        `mais ${vezes} Tab: o foco ${naPagina ? 'FOI PARAR ATRÁS DO PAINEL, em ' + nome(el) : 'continua no painel, em ' + nome(el)}`);
    },
    menuDepoisDoEsc() {
      const el = document.activeElement;
      const fechado = $('.gaveta').hidden;
      const solta = !$('main').inert;
      return r(!fechado || !solta || el !== $('.cabecalho__abrir'),
        `Esc ${fechado ? 'fechou o menu' : 'NÃO fechou o menu'}, a página ${solta ? 'voltou a responder' : 'CONTINUA PARADA'} e o foco foi para ${nome(el)}`);
    },

    /* ── Menu com a tela baixa (celular deitado): todos os itens ao alcance? ── */
    async menuDeitado() {
      await pronto();
      const painel = $('.gaveta');
      $('.cabecalho__abrir').click();
      await esperar(900);
      const itens = [...painel.querySelectorAll('a, button')].filter(exibido);
      const fora = itens.filter((a) => a.getBoundingClientRect().bottom > innerHeight + 1).map((a) => (a.getAttribute('aria-label') || a.textContent).trim());
      // O que passa da tela se alcança rolando o painel por dentro?
      const semAlcance = itens.filter((a) => { a.scrollIntoView({ block: 'nearest' }); const c = a.getBoundingClientRect(); return c.bottom > innerHeight + 1 || c.top < -1; }).map((a) => (a.getAttribute('aria-label') || a.textContent).trim());
      const parada = scrollY;
      $('.gaveta__fechar').click();
      await esperar(500);
      return r(semAlcance.length || parada !== 0,
        `tela de ${innerWidth} × ${innerHeight} px: ${itens.length} itens no painel, ${fora.length ? fora.length + ' abaixo da tela ao abrir (' + fora.join(', ') + ')' : 'todos na tela ao abrir'}; ` +
        (semAlcance.length ? `NÃO há como chegar em: ${semAlcance.join(', ')}` : 'rolando o painel, todos ao alcance') + (parada ? '; a página atrás rolou junto' : ''));
    },

    /* ── Dúvidas pelo teclado ──
       O casos.cjs põe o foco na primeira pergunta, anda com o Tab e aperta
       Enter e Espaço de verdade. */
    async focarDuvida(indice) {
      await pronto();
      const pergunta = $$('.pergunta summary')[indice];
      await rolarAte(topo(pergunta) - innerHeight * 0.4);
      await esperar(900);
      pergunta.focus({ preventScroll: true });
      return document.activeElement === pergunta;
    },
    // Como está a dúvida de número "indice" e onde está o foco
    duvida(indice) {
      const pergunta = $$('.pergunta')[indice];
      const titulo = pergunta.querySelector('summary');
      return {
        aberta: pergunta.open,
        resposta: respostaAVista(pergunta),
        focoNela: document.activeElement === titulo,
        marca: getComputedStyle(titulo).outlineStyle !== 'none' && parseFloat(getComputedStyle(titulo).outlineWidth) > 0,
        foco: nome(document.activeElement),
        abertas: $$('.pergunta[open]').length,
      };
    },

    /* ── A conta da comissão pelo teclado ──
       O casos.cjs põe o foco no controle da diária e aperta as setas, Home e End
       de verdade; aqui se lê o que a conta mostra. */
    async focarConta() {
      await pronto();
      const faixa = $('#conta-diaria');
      const caixa = $('.conta');
      if (!faixa || !caixa || !exibido(faixa)) return false;
      await rolarAte(topo(caixa) - innerHeight * 0.25);
      await esperar(1800);
      faixa.focus({ preventScroll: true });
      return document.activeElement === faixa;
    },
    conta() {
      const faixa = $('#conta-diaria');
      const numero = (s) => { const el = $(s); return el ? Number(el.textContent.replace(/\D/g, '')) : NaN; };
      const e = getComputedStyle(faixa);
      return {
        valor: Number(faixa.value),
        diaria: numero('.conta__diaria'), voce: numero('.conta__voce'), ota: numero('.conta__ota'), direta: numero('.conta__direta'),
        dito: faixa.getAttribute('aria-valuetext') || '',
        foco: document.activeElement === faixa,
        marca: (e.outlineStyle !== 'none' && parseFloat(e.outlineWidth) > 0) || (e.boxShadow !== 'none' && e.boxShadow !== ''),
        // A marca do foco costuma ficar na bolinha do controle, uma parte interna dele
        // cujo estilo calculado o navegador não deixa ler: procura a regra nas folhas
        bolinha: marcaNaBolinha(faixa),
      };
    },

    /* ── O "+40" da faixa de reservas no celular ──
       Com só o alto da faixa na tela, ele não devia ter contado. */
    async numeroNoCelular() {
      await pronto();
      const numero = $('[data-contar]');
      const faixa = numero.closest('section');
      const cartao = numero.closest('[data-revelar]');
      // Um quarto da faixa à vista, ou meia tela; o resto abaixo dela
      const aVista = Math.min(faixa.offsetHeight * 0.25, innerHeight * 0.5);
      await rolarAte(topo(faixa) - innerHeight + aVista);
      await esperar(2800);
      const c = numero.getBoundingClientRect();
      const fora = c.top >= innerHeight;
      const contou = numero.dataset.contado === '1';
      const texto = numero.textContent.trim();
      // Descendo até ele: aí sim conta, e termina no valor do texto
      await rolarAte(topo(numero) - innerHeight * 0.5);
      await esperar(2800);
      const contouDepois = numero.dataset.contado === '1' && numero.textContent.trim() === texto && cartao.classList.contains('visivel');
      return r((contou && fora) || !contouDepois,
        `faixa de ${faixa.offsetHeight} px de altura numa tela de ${innerHeight} px; com ${Math.round(aVista)} px dela à vista, ` +
        `o número ("${texto}") ${contou ? 'já contou' : 'ainda não contou'}, ` +
        `${fora ? Math.round(c.top - innerHeight) + ' px abaixo da tela' : 'já na tela'}; ` +
        `descendo até ele, ${contouDepois ? 'contou e parou em "' + numero.textContent.trim() + '"' : 'NÃO contou'}`);
    },

    // Anota em quem cada clique de verdade caiu (o casos.cjs clica com o mouse)
    anotarCliques() {
      window.__cliques = [];
      addEventListener('click', (e) => window.__cliques.push(nome(e.target)), true);
      return true;
    },
    cliques: () => window.__cliques || [],

    /* ── Contraste de um elemento como está agora (o casos.cjs põe o mouse em cima) ── */
    contrasteDe(seletor) {
      const el = $(seletor);
      const e = getComputedStyle(el);
      const taxa = contraste(cor(e.color), cor(e.backgroundColor));
      const tamanho = parseFloat(e.fontSize);
      const grande = tamanho >= 24 || (tamanho >= 18.66 && parseInt(e.fontWeight, 10) >= 700);
      const minimo = grande ? 3 : 4.5;
      return { taxa, minimo, texto: e.color, fundo: e.backgroundColor, tamanho: Math.round(tamanho), nome: nome(el) };
    },

    /* ── Alto contraste do Windows (cores forçadas) ──
       O sistema troca os fundos: o que é desenhado só com cor de fundo some, e
       o texto pintado com degradê também (a letra é transparente). */
    async altoContraste() {
      await pronto();
      await rolarAte(maxRolagem(), 30, 40);
      await esperar(1200);
      const pagina = getComputedStyle(document.body).backgroundColor;
      // Some quem não tem imagem nem borda e ficou sem fundo, ou com o fundo da página
      const some = (seletor, pseudo) => {
        const el = $(seletor);
        if (!el) return null; // a peça não existe (ainda): não é defeito do alto contraste
        const e = getComputedStyle(el, pseudo);
        const temImagem = e.backgroundImage !== 'none' && e.color !== pagina;
        const temBorda = parseFloat(e.borderTopWidth) > 0 && e.borderTopStyle !== 'none' && e.borderTopColor !== pagina;
        return !temImagem && !temBorda && (cor(e.backgroundColor)[3] === 0 || e.backgroundColor === pagina);
      };
      // O que na página é desenhado só com cor de fundo e carrega sentido
      const lista = [
        ['o losango das tarjas', '.tarja', '::before'],
        ['o "+" das dúvidas', '.pergunta summary', '::after'],
        ['as barras da conta da comissão', '.conta__parte'],
        ['a moldura do plano em destaque', '.plano--destaque'],
        ['a moldura do cartão de agendar', '.agende__cartao'],
      ];
      const lidas = lista.map(([oQue, seletor, pseudo]) => [oQue, some(seletor, pseudo)]);
      const sumiram = lidas.filter(([, s]) => s === true).map(([oQue]) => oQue);
      const faltam = lidas.filter(([, s]) => s === null).map(([oQue]) => oQue);
      const transparentes = comTexto().filter((el) => !el.closest('[aria-hidden="true"]') &&
        getComputedStyle(el).webkitTextFillColor === 'rgba(0, 0, 0, 0)').map(nome);
      if (transparentes.length) sumiram.push('texto em degradê com a letra transparente: ' + transparentes.slice(0, 3).join(', '));
      const ativo = matchMedia('(forced-colors: active)').matches;
      return r(!ativo || sumiram.length,
        `cores forçadas ${ativo ? 'ligadas' : 'NÃO ligaram (o navegador não imitou)'}; fundo da página ${pagina}; ` +
        `${sumiram.length ? 'ficam sem desenho: ' + sumiram.join('; ') : (lista.length - faltam.length) + ' desenhos feitos de fundo continuam à vista e nenhum texto em degradê some'}` +
        (faltam.length ? `; não achei na página: ${faltam.join(', ')}` : ''));
    },

    /* ── Letra da página: carregou nos pesos que o texto à vista usa? ──
       O navegador só baixa o arquivo de um peso quando algum texto pede esse
       peso: perguntar por um peso que a página não usa (o 600, por exemplo)
       dá "não carregou" sem ser defeito. E os arquivos do Google Fonts não
       aparecem na lista de recursos da página: conta-se a letra carregada. */
    async letra() {
      await pronto();
      await document.fonts.ready;
      await esperar(800);
      const pesos = [...new Set(comTexto().map((el) => getComputedStyle(el).fontWeight))].sort();
      const faltam = pesos.filter((p) => !document.fonts.check(`${p} 1em Montserrat`));
      const usada = /Montserrat/.test(getComputedStyle(document.body).fontFamily);
      const carregadas = [...document.fonts].filter((f) => /Montserrat/.test(f.family) && f.status === 'loaded');
      const pesosCarregados = [...new Set(carregadas.map((f) => f.weight))].sort();
      // A letra do grifo dos títulos (Cormorant Garamond itálica) vem da própria página, de assets/fontes/
      const grifos = $$('.grifo').filter(exibido);
      const grifo = [...document.fonts].some((f) => /Cormorant/.test(f.family) && f.status === 'loaded');
      const grifoPedido = grifos.length > 0 && /Cormorant/.test(getComputedStyle(grifos[0]).fontFamily);
      return r(faltam.length || !usada || !carregadas.length || (grifos.length && (!grifo || !grifoPedido)),
        `texto à vista nos pesos ${pesos.join(', ')}; ` +
        (faltam.length ? `Montserrat NÃO carregou nos pesos ${faltam.join(', ')}` : 'Montserrat carregada em todos eles') +
        `; ${carregadas.length} arquivo(s) de letra carregado(s)${pesosCarregados.length ? ' (pesos ' + pesosCarregados.join(', ') + ')' : ''}` +
        (usada ? '' : '; o corpo da página NÃO pede a Montserrat') +
        `; ${grifos.length} grifo(s) de título: a Cormorant Garamond ${grifo && grifoPedido ? 'carregou' : grifoPedido ? 'NÃO carregou' : 'NÃO é a letra pedida'}`);
    },

    /* ── Peso da página (nota, não defeito) ── */
    async peso() {
      await pronto();
      await document.fonts.ready;
      await esperar(1500);
      const nav = performance.getEntriesByType('navigation')[0];
      const itens = performance.getEntriesByType('resource');
      const tamanho = (e) => e.transferSize || e.encodedBodySize || 0;
      const total = tamanho(nav) + itens.reduce((s, e) => s + tamanho(e), 0);
      const maiores = itens.slice().sort((a, b) => tamanho(b) - tamanho(a)).slice(0, 4)
        .map((e) => `${e.name.split('/').pop().split('?')[0].slice(0, 28)} ${Math.round(tamanho(e) / 1024)} KB`);
      const deFora = itens.filter((e) => new URL(e.name).origin !== location.origin).length;
      return r(false,
        `${itens.length + 1} arquivos, ${Math.round(total / 1024)} KB pela rede (${deFora} de outro endereço); ` +
        `maiores: ${maiores.join(', ')}; página pronta em ${Math.round(nav.domContentLoadedEventEnd)} ms`);
    },

    /* ── Impressão (o casos.cjs liga a mídia "print" antes) ──
       O papel sai sem os fundos: texto claro e texto pintado com degradê somem.
       E o papel não rola: tudo tem de estar à vista, desenhado e aberto. */
    impressao() {
      const raiz = document.documentElement;
      const textos = comTexto().filter((el) => !el.closest('[aria-hidden="true"]'));
      // Fora o que leva o fundo junto para o papel (print-color-adjust: exact), como o
      // botão roxo e o selo do plano: ali a letra clara continua sobre a cor dela
      const claros = textos.filter((el) => !fundoVaiJunto(el) &&
        luminancia(sobre(cor(getComputedStyle(el).color), BRANCO)) > 0.6).map(nome);
      const pintados = textos.filter((el) => getComputedStyle(el).webkitTextFillColor === 'rgba(0, 0, 0, 0)').map(nome);
      const doTopo = $$('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova').filter((el) => opacidade(el) < 0.99).length;
      const escondidos = $$('[data-revelar]').filter((el) => opacidade(el) < 0.99).length;
      const fios = $$('.tarja').filter((el) => escala(el, '::before') < 0.99).length;
      // O que só serve na tela: os menus, o botão de voltar ao topo, o mapa do topo (enfeite),
      // o controle da conta e as setas do carrossel
      const controles = ['.cabecalho__menu', '.cabecalho__acoes', '.cabecalho__abrir', '.topo', '.mapa', '.conta__controle', '.setas'].filter((s) => exibido($(s)));
      const cabecalho = getComputedStyle($('.cabecalho')).position;
      const cenas = ['.hero', '#reservas', '.agende__cartao'].filter((s) => $(s) && cor(getComputedStyle($(s)).backgroundColor)[3] > 0);
      const fechadas = $$('.pergunta').filter((p) => respostaAVista(p) < 20).length;
      const lidos = numerosQueContam();
      const numeros = lidos.length ? 'números ' + lidos.map((l) => l.visivel).join(', ') : 'os números que contam, que são desenho, ficam de fora';
      const contando = lidos.filter((l) => l.visivel !== l.final);
      const partes = [];
      if (claros.length) partes.push(`${claros.length} texto(s) claro(s), feitos para fundo escuro: ${claros.slice(0, 3).join(', ')}`);
      if (pintados.length) partes.push(`${pintados.length} texto(s) em degradê, que somem sem os fundos: ${pintados.slice(0, 3).join(', ')}`);
      if (doTopo) partes.push(`${doTopo} blocos do topo apagados`);
      if (escondidos) partes.push(`${escondidos} blocos invisíveis`);
      if (fios) partes.push(`${fios} fios e losangos por desenhar`);
      if (controles.length) partes.push(`controles e enfeites de tela no papel: ${controles.join(', ')}`);
      if (cabecalho !== 'static') partes.push(`o cabeçalho continua preso ("${cabecalho}")`);
      if (cenas.length) partes.push(`cena com fundo escuro no papel: ${cenas.join(', ')}`);
      if (fechadas) partes.push(`${fechadas} dúvidas saem sem a resposta`);
      if (contando.length) partes.push(`número no meio da contagem: ${contando.map((l) => `${l.visivel} em vez de ${l.final}`).join(', ')}`);
      return r(partes.length,
        `tema ${raiz.dataset.tema}, rolagem em ${Math.round(scrollY)} px: ` +
        (partes.length ? partes.join('; ') : `${textos.length} textos, todos escuros e sem degradê; nada escondido; as ${$$('.pergunta').length} dúvidas com a resposta à vista; ${numeros}; só o logo no cabeçalho`));
    },

    /* ── Impressão no meio da contagem (o casos.cjs espera a contagem começar
       e liga a mídia "print"): o papel não espera, sai o número que estiver na tela ── */
    numerosNoPapel() {
      const lidos = numerosQueContam();
      const errados = lidos.filter((l) => l.visivel !== l.final);
      return r(errados.length, errados.length
        ? `o papel sai com o número pela metade: ${errados.map((l) => `${l.visivel} em vez de ${l.final}`).join(', ')}`
        : lidos.length ? `os números saem no valor final (${lidos.map((l) => l.visivel).join(', ')})`
          : `o número que conta é desenho e não vai para o papel; o título do cartão o diz: "${$('[data-contar]').closest('.dif').querySelector('h3').textContent}"`);
    },

    /* ── A imagem do link compartilhado (og:image) ──
       Sem a linha no <head>, é pendência combinada, e não defeito: a imagem pede
       endereço inteiro (https://...), e a página ainda não tem endereço público.
       Com a linha, confere sozinho: endereço inteiro, arquivo que abre, 1200 × 630 px. */
    async previaDoLink() {
      const meta = $('meta[property="og:image"]');
      if (!meta) {
        return { nota: true, defeito: false,
          detalhe: 'sem og:image no <head>: pendente até a página ter endereço (ver TAREFAS.md). Quando a linha entrar, este caso confere sozinho o endereço, o arquivo e o tamanho (1200 × 630 px)' };
      }
      const endereco = (meta.getAttribute('content') || '').trim();
      const falhas = [];
      if (!/^https?:\/\/[^/]+\/./.test(endereco)) falhas.push(`o endereço não é inteiro ("${endereco}"): quem monta a prévia do link precisa de https:// e do domínio`);
      // O arquivo é lido daqui, pelo mesmo caminho: a página pode ainda não estar no ar no endereço que a linha diz
      let caminho = '';
      try { caminho = new URL(endereco, location.href).pathname; } catch (e) { return r(true, `og:image com endereço inválido: "${endereco}"`); }
      const img = new Image();
      const abriu = await new Promise((ok) => { img.onload = () => ok(true); img.onerror = () => ok(false); img.src = location.origin + caminho + '?previa=' + Date.now(); });
      if (!abriu) falhas.push(`o arquivo ${caminho} não existe ou não abre como imagem (gerar com node scripts/marca/previa-do-link.cjs)`);
      else if (img.naturalWidth !== 1200 || img.naturalHeight !== 630) falhas.push(`a imagem tem ${img.naturalWidth} × ${img.naturalHeight} px (o certo é 1200 × 630)`);
      // Largura e altura declaradas, quando existem, têm de ser as da imagem
      for (const [nome, certo] of [['og:image:width', '1200'], ['og:image:height', '630']]) {
        const m = $(`meta[property="${nome}"]`);
        if (m && m.getAttribute('content') !== certo) falhas.push(`${nome} diz ${m.getAttribute('content')} (o certo é ${certo})`);
      }
      return r(falhas.length, falhas.length ? 'FALHAS: ' + falhas.join('; ')
        : `og:image aponta para ${endereco}; o arquivo ${caminho} abre e tem ${img.naturalWidth} × ${img.naturalHeight} px`);
    },

    /* ── Custo da rolagem: quadros longos enquanto a página desce ── */
    async rolarMedindo(ms) {
      await pronto();
      scrollTo(0, 0);
      await esperar(300);
      const fim = maxRolagem();
      const intervalos = [];
      let ultimo = performance.now();
      const t0 = ultimo;
      while (performance.now() - t0 < ms) {
        await quadro();
        const agora = performance.now();
        intervalos.push(agora - ultimo);
        ultimo = agora;
        scrollTo(0, fim * Math.min(1, (agora - t0) / ms));
      }
      const longos = intervalos.filter((v) => v > 50).length;
      const ordenados = intervalos.slice().sort((a, b) => a - b);
      return {
        quadros: intervalos.length,
        media: intervalos.reduce((s, v) => s + v, 0) / intervalos.length,
        p95: ordenados[Math.floor(ordenados.length * 0.95)],
        pior: ordenados[ordenados.length - 1],
        longos,
      };
    },
  };
})();
