// Gerado de interface/cena.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o botão de voltar ao topo aparece depois do topo, com um anel em volta
//     que mostra quanto da página já foi lido (--lido, de 0 a 1). Descendo, ele
//     ganha a classe "descendo", que o tira de cima do texto quando não há margem,
//     até faltarem 60 px para o fim (ali o rodapé já abriu lugar para ele, e ele
//     não cobre a dúvida do cartão de agendar; com 97% lidos, como era até
//     22/12/2026, a página mais curta do celular o punha em cima dela);
//   - as manchas de luz do fundo sobem devagar;
//   - no topo, o mapa de reservas sobe um pouco mais depressa que a página
//     (--hero-rolagem, de 0 a 1, usado no CSS).

export default function cena(H) {
  const pagina = document.documentElement;
  const hero = H.achar('.hero');
  const brilho = H.achar('.fundo-brilho');
  const botaoTopo = H.achar('.topo');
  const mapa = H.achar('.mapa');

  // Escreve uma variável só quando ela muda. As casas decimais são as que se
  // enxergam: um passo a menos que isso não move nada na tela e custaria um
  // redesenho por quadro de rolagem
  const escritas = {};
  function variavel(el, nome, valor, casas) {
    const texto = valor.toFixed(casas);
    if (!el || escritas[nome] === texto) return;
    escritas[nome] = texto;
    el.style.setProperty(nome, texto);
  }

  /* ── A cada quadro de rolagem ── */

  // Para que lado se rola. Um tremor de até 4 px do dedo não troca o lado
  let yAntes = window.scrollY;
  let descendo = false;

  function ler() {
    const y = window.scrollY;
    const alturaTela = window.innerHeight;
    return {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, pagina.scrollHeight - alturaTela), 0, 1),
      falta: pagina.scrollHeight - alturaTela - y, // quanto ainda dá para descer, em px
      alturaHero: hero ? hero.offsetHeight : 1,
    };
  }

  function escrever(m) {
    variavel(brilho, '--rolagem', m.lido, 2);
    if (botaoTopo) {
      if (Math.abs(m.y - yAntes) > 4) { descendo = m.y > yAntes; yAntes = m.y; }
      botaoTopo.classList.toggle('mostrar', m.y > m.alturaTela * 0.9);
      botaoTopo.classList.toggle('descendo', descendo && m.falta > 60);
      variavel(botaoTopo, '--lido', m.lido, 3);
    }

    // Topo: quanto dele já saiu da tela. O mapa usa no CSS para andar numa
    // velocidade diferente da página (paralaxe).
    if (hero && !H.midia.reduzir.matches) {
      variavel(mapa, '--hero-rolagem', H.limitar(m.y / Math.max(1, m.alturaHero), 0, 1), 4);
    }
  }

  H.quadro.registrar({ ler, escrever });

  if (botaoTopo && hero) H.escutar(botaoTopo, 'click', () => H.irPara(hero));
}
