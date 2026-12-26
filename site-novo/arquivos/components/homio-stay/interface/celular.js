// Gerado de interface/celular.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: celular
//
// O que só existe na arte do celular (estilo.css, até 640 px de tela):
//
//   - As fileiras. No celular quatro listas deslizam de lado, um cartão por vez:
//     as frentes da Plataforma, as situações do problema, os depoimentos e os
//     planos. Quem diz que uma lista é fileira é o CSS, pela variável --desliza
//     dela, e daqui sai o que mostra onde se está:
//       abas     um botão por cartão, com o nome dele, numa linha que rola de lado
//       partes   os mesmos botões com a mesma largura, lado a lado (os planos,
//                com o preço embaixo do nome)
//       pontos   um ponto por cartão, só para mostrar; a lista ganha foco pelo
//                teclado, e as setas a deslizam
//     O botão leva a lista até o cartão dele. Deslizando com o dedo, o botão ou o
//     ponto da vez acompanha. A lista dos planos abre no plano em destaque.
//     A lista que pede --altura: da-vez (a dos planos) fica com a altura do
//     cartão da vez, escrita daqui em --altura-da-vez: os planos não trazem o
//     mesmo número de itens, e com todos da altura do maior o menor ficava com
//     um pé vazio. Entre um cartão e o vizinho a altura vai de uma à outra.
//   - O atalho. Um link "Agendar demonstração" que flutua no pé da tela, depois
//     do topo e até o cartão de agendar chegar. No celular o botão do cabeçalho
//     fica dentro do menu; este é o mesmo caminho, ao alcance do polegar. Ele
//     leva ao cartão de agendar, e a rolagem até lá é a do rolagem.js. Quem o
//     pede é a variável --atalho (sim) no botão de voltar ao topo. Ele sai de
//     cena enquanto os cartões dos planos estão na tela: ali cada cartão tem o
//     seu botão, e dois chamados juntos disputariam o mesmo toque.
//
// Sem a variável (computador, tablet, celular deitado, impressão) nada é criado,
// e o que foi criado sai da página: girar o celular ou alargar a janela desfaz
// tudo. Os nomes dos botões e o texto do atalho são copiados da própria página:
// não há texto novo aqui, e a página em inglês sai com os nomes em inglês.
//
// Este arquivo carrega antes do adaptacao.js, que repõe a leitura no lugar
// quando a janela muda de tamanho: assim, no mesmo aviso de mudança, as abas e
// os pontos são criados (ou tirados) primeiro, e a leitura é reposta com a
// página já na forma final.

export default function celular(H) {
  // lista: a lista que pode deslizar. linhas: de onde vem cada linha do texto
  // do botão, dentro do cartão. comeca: o cartão que abre à vista.
  const FILEIRAS = [
    { lista: '.frentes', linhas: [['.frente__n'], ['.tarja']] },
    { lista: '.pares' },
    { lista: '.depoimentos' },
    { lista: '.planos__lista', linhas: [['.plano__nome'], ['.plano__moeda', '.plano__valor']], comeca: '.plano--destaque' },
  ];
  const MODOS = ['abas', 'partes', 'pontos'];

  const criar = (tag, classe) => {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    return el;
  };
  const variavel = (el, nome) => getComputedStyle(el).getPropertyValue(nome).trim();
  const jeito = () => (H.midia.reduzir.matches ? 'instant' : 'smooth');

  /* ── As fileiras ─────────────────────────────────────────────────── */

  function fileira({ lista, linhas = [], comeca }) {
    const cartoes = [...lista.children];
    let modo = '';     // '' (a lista não desliza) ou um dos MODOS
    let barra = null;  // a linha das abas ou dos pontos
    let marcas = [];   // um botão ou um ponto por cartão
    let atual = -1;
    let pedido = 0;
    let cresce = false; // a lista tem a altura do cartão da vez
    let altura = '';    // a última altura escrita

    // Onde a lista para em cada cartão, em px de rolagem dela. Pelo lugar do
    // cartão no layout (offsetLeft), e não pela caixa dele na tela: quando a
    // janela muda de tamanho, o adaptacao.js leva os cartões ao lugar novo com
    // transform, e no meio do caminho a caixa na tela ainda não diz onde ele fica
    const paradas = () => cartoes.map((c) => c.offsetLeft - cartoes[0].offsetLeft);

    function marcar(i) {
      if (i === atual) return;
      atual = i;
      marcas.forEach((m, n) => {
        if (modo === 'pontos') m.classList.toggle('ativo', n === i);
        else if (n === i) m.setAttribute('aria-current', 'true');
        else m.removeAttribute('aria-current');
      });
      // A aba da vez vem para o meio da linha das abas, que rola de lado
      if (modo === 'abas' && marcas[i]) {
        const b = marcas[i].getBoundingClientRect();
        const q = barra.getBoundingClientRect();
        barra.scrollTo({ left: barra.scrollLeft + b.left + b.width / 2 - q.left - q.width / 2, behavior: jeito() });
      }
    }

    // A altura que o cartão teria sozinho: até o pé do último filho que ocupa
    // lugar, mais o respiro e a borda de baixo. A altura da caixa não serve:
    // na fileira ela é esticada, ou cortada, pela altura da vez. Também pelo
    // layout (offsetTop), pelo mesmo motivo das paradas
    function natural(cartao) {
      const ultimo = [...cartao.children].reverse().find((f) => !/absolute|fixed/.test(getComputedStyle(f).position));
      if (!ultimo) return 0;
      const estilo = getComputedStyle(cartao);
      const px = (valor) => parseFloat(valor) || 0;
      // O filho mede a partir do cartão, quando o cartão é a referência dele
      // (position: relative); se não, os dois medem a partir do mesmo lugar
      const topo = ultimo.offsetParent === cartao ? -cartao.clientTop : cartao.offsetTop;
      return ultimo.offsetTop + ultimo.offsetHeight - topo
        + px(getComputedStyle(ultimo).marginBottom) + px(estilo.paddingBottom) + px(estilo.borderBottomWidth);
    }

    // Entre um cartão e o vizinho, a altura vai de uma à outra junto com o dedo
    function crescer(x, fim, p) {
      const ate = p.map((parada) => Math.min(parada, fim)); // o último cartão para antes: a lista acaba
      let a = 0;
      while (a < ate.length - 2 && x >= ate[a + 1]) a += 1;
      const b = Math.min(a + 1, ate.length - 1);
      const quanto = ate[b] > ate[a] ? H.limitar((x - ate[a]) / (ate[b] - ate[a]), 0, 1) : 0;
      const de = natural(cartoes[a]);
      const nova = `${Math.ceil(de + (natural(cartoes[b]) - de) * quanto)}px`;
      if (nova === altura) return;
      altura = nova;
      lista.style.setProperty('--altura-da-vez', nova);
    }

    // O cartão da vez é o que está mais perto de onde a lista parou
    function medir() {
      pedido = 0;
      if (!modo) return;
      const x = lista.scrollLeft;
      const fim = lista.scrollWidth - lista.clientWidth;
      const p = paradas();
      let perto = 0;
      p.forEach((parada, n) => { if (Math.abs(parada - x) < Math.abs(p[perto] - x)) perto = n; });
      marcar(fim > 0 && x >= fim - 2 ? cartoes.length - 1 : perto);
      if (cresce) crescer(x, fim, p);
    }

    function irPara(i, comMovimento) {
      lista.scrollTo({ left: paradas()[i], behavior: comMovimento ? jeito() : 'instant' });
    }

    function montar(novo, comAltura) {
      modo = novo;
      cresce = comAltura;
      atual = -1;
      if (modo === 'pontos') {
        barra = criar('div', 'pontos');
        barra.setAttribute('aria-hidden', 'true');
        marcas = cartoes.map(() => barra.appendChild(criar('i')));
        lista.after(barra);
        lista.setAttribute('tabindex', '0');
      } else {
        barra = criar('div', modo === 'partes' ? 'abas abas--partes' : 'abas');
        marcas = cartoes.map((cartao) => {
          const botao = criar('button', 'aba');
          botao.type = 'button';
          linhas.forEach((seletores) => {
            const texto = seletores
              .map((s) => { const el = cartao.querySelector(s); return el ? el.textContent.trim() : ''; })
              .filter(Boolean)
              .join(' ');
            if (texto) botao.appendChild(criar('span')).textContent = texto;
          });
          return barra.appendChild(botao);
        });
        lista.before(barra);
      }
      // Girando o celular no meio de um cartão, a lista abre nesse cartão (o
      // adaptacao.js sabe o trecho que estava na altura dos olhos). Fora isso,
      // abre no cartão combinado, ou no primeiro
      const lendo = H.adaptacao ? H.adaptacao.ancora() : null;
      let primeiro = lendo && lendo.el ? cartoes.findIndex((c) => c.contains(lendo.el)) : -1;
      if (primeiro < 0) primeiro = comeca ? cartoes.findIndex((c) => c.matches(comeca)) : 0;
      if (primeiro > 0) irPara(primeiro, false);
      medir();
    }

    function desmontar() {
      if (!modo) return;
      if (modo === 'pontos') lista.removeAttribute('tabindex');
      if (cresce) lista.style.removeProperty('--altura-da-vez');
      barra.remove();
      barra = null;
      marcas = [];
      modo = '';
      cresce = false;
      altura = '';
    }

    H.escutar(lista, 'scroll', () => { if (!pedido) pedido = H.noQuadro(medir); }, { passive: true });
    H.aoSair(desmontar);

    return {
      // O CSS mudou de ideia (a tela girou, a janela alargou): monta ou desmonta
      conferir() {
        const pedida = variavel(lista, '--desliza');
        const novo = MODOS.includes(pedida) ? pedida : '';
        const comAltura = !!novo && variavel(lista, '--altura') === 'da-vez';
        if (novo === modo && comAltura === cresce) {
          // A largura da tela ou a letra mudou: a altura dos cartões pode ser outra
          if (cresce) medir();
          return;
        }
        desmontar();
        if (novo) montar(novo, comAltura);
      },
      // Um clique numa aba desta fileira leva a lista até o cartão dela
      clicar(botao) {
        const i = marcas.indexOf(botao);
        if (i < 0) return false;
        irPara(i, true);
        return true;
      },
    };
  }

  const fileiras = FILEIRAS
    .map((f) => ({ ...f, lista: H.achar(f.lista) }))
    .filter((f) => f.lista && f.lista.children.length > 1)
    .map(fileira);

  H.escutar(H.raiz, 'click', (e) => {
    const botao = e.target.closest('.aba');
    if (botao) fileiras.some((f) => f.clicar(botao));
  });

  /* ── O atalho de agendar ─────────────────────────────────────────── */

  const topo = H.achar('.hero');
  const agende = H.achar('.agende');
  const planos = H.achar('.planos__lista');
  const origem = H.achar('.agende__acao .btn--primary');
  const voltar = H.achar('.topo');
  let atalho = null;
  let passouDoTopo = false;
  let nosPlanos = false;
  let noFim = false;

  const mostrar = () => { if (atalho) atalho.classList.toggle('atalho--visivel', passouDoTopo && !nosPlanos && !noFim); };

  function conferirAtalho() {
    const pedido = !!(topo && agende && agende.id && origem && voltar) && variavel(voltar, '--atalho') === 'sim';
    if (pedido === !!atalho) return;
    if (!pedido) {
      atalho.remove();
      atalho = null;
      return;
    }
    atalho = criar('a', 'atalho');
    atalho.href = `#${agende.id}`;
    atalho.textContent = origem.textContent.trim();
    atalho.inert = voltar.inert;
    voltar.before(atalho);
    mostrar();
  }

  // Com o menu do celular aberto, a página avulsa deixa o resto sem foco e sem
  // toque (inert). O atalho nasce depois de a lista do menu ser feita: ele copia
  // o estado do vizinho, o botão de voltar ao topo
  if (voltar && 'MutationObserver' in window) {
    H.observar(new MutationObserver(() => { if (atalho) atalho.inert = voltar.inert; }))
      .observe(voltar, { attributes: true, attributeFilter: ['inert'] });
  }

  if (topo && agende && 'IntersectionObserver' in window) {
    const vigia = H.observar(new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.target === topo) passouDoTopo = !e.isIntersecting;
        else if (e.target === planos) nosPlanos = e.isIntersecting;
        // O cartão de agendar chegou, ou já ficou para cima: o atalho não faz falta
        else noFim = e.isIntersecting || e.boundingClientRect.top < 0;
      });
      mostrar();
    }));
    vigia.observe(topo);
    vigia.observe(agende);
    if (planos) vigia.observe(planos);
  }
  H.aoSair(() => { if (atalho) atalho.remove(); });

  /* ── Quando conferir ─────────────────────────────────────────────── */

  const conferir = () => {
    fileiras.forEach((f) => f.conferir());
    conferirAtalho();
  };

  // A janela mudou de tamanho (ou o celular girou): o CSS pode ter mudado de
  // ideia. Confere já neste aviso, antes de o adaptacao.js repor a leitura
  H.escutar(window, 'resize', conferir);
  // A impressão não muda o tamanho da janela: ela, e as condições da arte do
  // celular (as mesmas da folha de estilo), avisam por aqui
  ['(max-width: 640px)', '(orientation: portrait)', '(min-height: 501px)', 'print'].forEach((consulta) => {
    const midia = window.matchMedia(consulta);
    if (midia.addEventListener) H.escutar(midia, 'change', conferir);
  });

  conferir();
  // A letra da página chega depois: com ela as linhas quebram em outro lugar, e
  // a altura do cartão da vez é outra
  H.comFontes(conferir);
}
