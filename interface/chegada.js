// Homio Stay, sistema de interface: chegada
//
// Só desta página avulsa, e sempre o último arquivo do sistema. No site da Homio
// quem cuida do começo da página e do endereço é o próprio site, e a letra já
// está carregada: este arquivo não vai no pacote (site-novo/).
//
//   - Recarregar a página sempre começa do topo (o <head> desliga a volta
//     automática do navegador; aqui garante).
//   - Voltar pelo navegador ("Voltar" ou "Avançar") continua de onde a leitura
//     estava. Como a volta automática está desligada, quem guarda o lugar é
//     este arquivo: ao sair, a rolagem vai para a memória da aba, com a chave
//     da entrada do histórico.
//   - Quem chega por um link com #seção é levado até ela, com animação.
//   - Trocar de idioma (o botão do cabeçalho, que leva à outra página, a de
//     en/index.html ou de volta) abre a outra no mesmo ponto da leitura, sem
//     animação: guarda a seção e quanto dela já tinha passado, e não a rolagem
//     em pixels, porque o texto em inglês tem outra altura.
//   - Entrada da página: o topo (título, subtítulo, mapa de reservas) entra só depois que
//     a letra carregou (classe "pronto"), para ela não trocar no meio da
//     animação. Espera no máximo 1 s.
//
// Ao terminar, avisa o <head> que deu tudo certo. Se algo falhar antes disso, a
// página mostra tudo parado e visível.

(() => {
  'use strict';

  const H = window.Homio;

  /* ── Do topo, ou de onde a leitura estava ────────────────────────── */

  const navegacao = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  const GUARDADO = 'homio-stay:rolagem:';

  // Cada entrada do histórico ganha uma chave, para o lugar de uma não valer para outra
  let entrada = null;
  try {
    entrada = history.state && history.state.homioEntrada;
    if (!entrada) {
      entrada = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      history.replaceState(Object.assign({}, history.state, { homioEntrada: entrada }), '');
    }
  } catch (e) {
    entrada = null;
  }
  H.escutar(window, 'pagehide', () => {
    if (!entrada) return;
    try { sessionStorage.setItem(GUARDADO + entrada, String(Math.round(window.scrollY))); } catch (e) { /* sem memória da aba: a volta começa do topo */ }
  });

  // Trocar de idioma: o link com hreflang leva à mesma página no outro idioma.
  // Ao sair por ele, guarda a seção que está no alto da tela e a parte dela que
  // já passou (0 no começo, 1 no fim)
  const IDIOMA = 'homio-stay:idioma';
  const secoes = () => [...document.querySelectorAll('main section[id]')];
  document.querySelectorAll('a[hreflang]').forEach((link) => H.escutar(link, 'click', () => {
    let lugar = null;
    secoes().forEach((secao) => {
      const caixa = secao.getBoundingClientRect();
      if (caixa.top <= 1 && caixa.height > 0) lugar = { secao: secao.id, parte: -caixa.top / caixa.height, em: Date.now() };
    });
    try {
      if (lugar && window.scrollY > 1) sessionStorage.setItem(IDIOMA, JSON.stringify(lugar));
      else sessionStorage.removeItem(IDIOMA);
    } catch (e) { /* sem memória da aba: a outra página abre do topo */ }
  }));

  // "Voltar" e "Avançar" retomam a leitura, e quem acabou de trocar de idioma
  // continua na mesma seção; chegar de novo e recarregar começam do topo
  let retomar = null; // quando há lugar a retomar: a função que diz a rolagem dele
  if (entrada && navegacao.type === 'back_forward') {
    let guardado = 0;
    try { guardado = parseFloat(sessionStorage.getItem(GUARDADO + entrada)) || 0; } catch (e) { guardado = 0; }
    if (guardado > 0) retomar = () => guardado;
  }
  let troca = null;
  try {
    troca = JSON.parse(sessionStorage.getItem(IDIOMA));
    sessionStorage.removeItem(IDIOMA); // vale para uma chegada só
  } catch (e) {
    troca = null;
  }
  // Só vale para a página aberta pelo clique: 30 s depois, ou num recarregar, não
  if (!retomar && troca && navegacao.type === 'navigate' && Date.now() - troca.em < 30000) {
    const secao = secoes().find((s) => s.id === troca.secao);
    const parte = Number(troca.parte);
    if (secao && parte >= 0) {
      retomar = () => {
        const caixa = secao.getBoundingClientRect();
        return Math.round(caixa.top + window.scrollY + parte * caixa.height);
      };
    }
  }
  if (retomar) {
    // As alturas ainda mudam um pouco até as fontes chegarem: repõe o lugar a
    // cada etapa, a não ser que o visitante já tenha mexido na página
    let mexeu = false;
    const largar = () => { mexeu = true; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((tipo) =>
      H.escutar(window, tipo, largar, { passive: true, once: true }));
    const repor = () => {
      if (!mexeu && Math.abs(window.scrollY - retomar()) > 1) H.rolarPara(retomar());
    };
    repor();
    H.escutar(window, 'load', repor, { once: true });
    H.comFontes(repor);
  } else if (window.scrollY !== 0) {
    H.rolarPara(0);
  }

  // Chegou por um link com #seção (não um recarregar, nem uma volta que retoma
  // a leitura): rola até lá depois da entrada
  const ancora = H.porId(window.homioAncora);
  if (ancora && navegacao.type !== 'reload' && !retomar) {
    H.depois(() => H.irPara(ancora), H.midia.reduzir.matches ? 0 : 900);
  }

  /* ── A entrada ───────────────────────────────────────────────────── */

  const liberar = () => H.noQuadro(() => H.raiz.classList.add('pronto'));
  if (document.fonts && document.fonts.load) {
    Promise.race([
      Promise.all([
        document.fonts.load('800 1em Montserrat'), // título
        document.fonts.load('500 1em Montserrat'), // subtítulo
        document.fonts.load('700 1em Montserrat'), // tarja e botões
        document.fonts.load('italic 600 1em "Cormorant Garamond"'), // o grifo do título
        document.fonts.load('300 1em "Cormorant Garamond"', 'STAY'), // o "Stay" da marca
      ]),
      new Promise((ok) => H.depois(ok, 1000)),
    ]).then(liberar, liberar);
  } else {
    liberar();
  }

  window.homioPronto = true;
})();
