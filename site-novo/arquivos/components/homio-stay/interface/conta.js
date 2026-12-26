// Gerado de interface/conta.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: conta
//
// A conta da comissão, na faixa das reservas diretas. O HTML traz a conta de uma
// diária de R$ 1.000 escrita por extenso (R$ 850 para o dono e R$ 150 para a OTA;
// pelo site próprio, os R$ 1.000): sem este arquivo ela se lê inteira, parada, e o
// controle fica escondido (estilo.css).
//
// Aqui o controle deslizante muda a diária, e os quatro valores e as duas barras
// vão atrás dele com uma mola (H.mola): os números rolam e as barras crescem ou
// encolhem com o impulso do gesto, e assentam. Se o alvo muda no meio do caminho,
// o movimento segue de onde está, sem recomeçar. Quem pede "reduzir movimento" vê
// os valores trocarem direto.
//
// O desenho é do CSS. Este arquivo só escreve os textos e três variáveis:
//   --tamanho     em .conta: a diária mostrada sobre a maior do controle (0 a 1)
//   --entrada     em .conta: 0 a 1, as barras crescendo do zero quando o cartão
//                 aparece pela primeira vez (os números já estão escritos e ficam)
//   --preenchido  no controle: quanto do trilho ficou para trás do botão (0 a 1)
//
// A OTA fica com 15% da diária, arredondados para o real; o dono, com o resto.
// Assim as duas partes somam sempre a diária (em R$ 150: R$ 23 e R$ 127).

export default function conta(H) {
  const conta = H.achar('.conta');
  const faixa = H.achar('.conta .conta__faixa');
  if (!conta || !faixa) return;

  const TAXA = 0.15; // a comissão média de uma OTA
  const minimo = Number(faixa.min) || 0;
  const maximo = Number(faixa.max) || 4000;
  const padrao = Number(faixa.getAttribute('value')) || 1000;

  // Em português, ponto separa o milhar ("R$ 1.275"); em inglês, vírgula
  const milhar = /^en/i.test(document.documentElement.lang) ? ',' : '.';

  // Cada campo guarda o texto de origem, para devolver na saída, e o que vem
  // antes do número ("R$ "), para escrever os outros valores do mesmo jeito
  const campo = (seletor, parte) => {
    const el = H.achar('.conta ' + seletor);
    if (!el) return null;
    const origem = el.textContent;
    return { el, origem, antes: (origem.match(/^\D*/) || [''])[0], parte, escrito: origem };
  };
  const campos = [
    campo('.conta__diaria', (diaria) => diaria),
    campo('.conta__voce', (diaria, ota) => diaria - ota),
    campo('.conta__ota', (diaria, ota) => ota),
    campo('.conta__direta', (diaria) => diaria),
  ].filter(Boolean);

  const reais = (antes, valor) => antes + String(valor).replace(/\B(?=(\d{3})+(?!\d))/g, milhar);

  // O que a mola manda mostrar: os textos (só os que mudaram) e o comprimento das barras
  function mostrar(valor) {
    const diaria = Math.max(0, Math.round(valor));
    const ota = Math.round(diaria * TAXA);
    campos.forEach((c) => {
      const texto = reais(c.antes, c.parte(diaria, ota));
      if (texto !== c.escrito) {
        c.el.textContent = texto;
        c.escrito = texto;
      }
    });
    conta.style.setProperty('--tamanho', H.limitar(valor / maximo, 0, 1).toFixed(4));
  }

  // A meio real do alvo ninguém vê diferença: a mola assenta ali, e não rola à toa
  const mola = H.mola({ valor: padrao, rigidez: 170, amortecimento: 26, precisao: 0.5, aoMudar: mostrar });

  // O controle responde na hora (o trilho e o que o leitor de tela ouve); os
  // valores e as barras é que vão atrás, com a mola
  function acompanhar() {
    const alvo = H.limitar(Number(faixa.value) || padrao, minimo, maximo);
    faixa.style.setProperty('--preenchido', ((alvo - minimo) / (maximo - minimo || 1)).toFixed(4));
    faixa.setAttribute('aria-valuetext', reais(campos.length ? campos[0].antes : '', alvo));
    return alvo;
  }

  // O botão desliza e volta para dizer que se mexe (estilo.css). Quem já o pegou, com
  // o dedo, o mouse ou o teclado, não precisa mais do convite
  const tocar = () => conta.classList.add('conta--tocada');
  H.escutar(faixa, 'pointerdown', tocar);
  H.escutar(faixa, 'focus', tocar);
  H.escutar(faixa, 'input', tocar);

  H.escutar(faixa, 'input', () => mola.ir(acompanhar()));
  H.escutar(faixa, 'change', () => mola.ir(acompanhar()));

  // O navegador pode devolver o controle onde o visitante o deixou (ao recarregar
  // ou ao voltar pelo histórico): a conta começa de lá, sem animar
  const saida = H.achar('.conta .conta__diaria');
  const aoVivo = saida ? saida.getAttribute('aria-live') : null;
  // Um <output> é lido em voz alta a cada mudança, e o número rolando seria lido
  // dezenas de vezes. Quem usa leitor de tela ouve o valor pelo próprio controle
  if (saida) saida.setAttribute('aria-live', 'off');
  mola.saltar(acompanhar());
  H.escutar(window, 'pageshow', (e) => { if (e.persisted) mola.saltar(acompanhar()); });

  /* ── A primeira vez na tela: as barras crescem do zero até a diária ──
     O interface/revelar.js põe "visivel" no cartão quando ele chega à vista. Se
     já chegou (no site da Homio o HTML vem pronto), nada se mexe. */
  const entrada = H.mola({
    valor: 1,
    rigidez: 60,
    amortecimento: 15,
    precisao: 0.002,
    aoMudar: (v) => conta.style.setProperty('--entrada', H.limitar(v, 0, 1.05).toFixed(4)),
  });
  if (!H.midia.reduzir.matches && !conta.classList.contains('visivel') && 'MutationObserver' in window) {
    entrada.saltar(0);
    const vigia = H.observar(new MutationObserver(() => {
      if (!conta.classList.contains('visivel')) return;
      vigia.disconnect();
      H.depois(() => entrada.ir(1), 350); // o cartão ainda está chegando: as barras esperam um pouco
    }));
    vigia.observe(conta, { attributes: true, attributeFilter: ['class'] });
  }

  // Na saída (o visitante foi para outra página do site), a conta volta a ser a
  // do HTML: os textos de origem, o controle no valor padrão e nenhuma variável
  H.aoSair(() => {
    mola.saltar(padrao);
    entrada.saltar(1);
    campos.forEach((c) => { c.el.textContent = c.origem; });
    conta.classList.remove('conta--tocada');
    conta.style.removeProperty('--tamanho');
    conta.style.removeProperty('--entrada');
    faixa.value = String(padrao);
    faixa.style.removeProperty('--preenchido');
    faixa.removeAttribute('aria-valuetext');
    if (saida) {
      if (aoVivo === null) saida.removeAttribute('aria-live');
      else saida.setAttribute('aria-live', aoVivo);
    }
  });
}
