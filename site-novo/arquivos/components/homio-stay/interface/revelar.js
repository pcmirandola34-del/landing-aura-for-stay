// Gerado de interface/revelar.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: revelar
//
//   - data-revelar: o elemento aparece ao entrar na tela. Valores: (vazio) sobe;
//     "esquerda" vem da esquerda; "zoom" cresce; "desfoque" sai do borrado.
//     Vizinhos que chegam juntos entram em sequência, de cima para baixo e da
//     esquerda para a direita. (Estilos em estilo.css.)
//
// A entrada do topo (título, subtítulo, mapa) é só CSS: ver estilo.css.

export default function revelar(H) {
  const reduzir = H.midia.reduzir;

  /* ── Aparecer ao entrar na tela ──────────────────────────────────── */

  // Quem já chegou à vista fica como está: no site da Homio o texto vem pronto do
  // servidor, e o que a pessoa já está lendo não some para entrar de novo
  const revelaveis = H.acharTodos('[data-revelar]').filter((el) => !el.classList.contains('visivel'));

  function revelar(el, atraso) {
    if (atraso) el.style.setProperty('--atraso', atraso + 'ms');
    el.classList.add('visivel');
    // Terminada a entrada, tira o atraso: os efeitos de hover respondem na hora
    H.depois(() => el.style.removeProperty('--atraso'), atraso + 1400);
  }

  if (reduzir.matches || !('IntersectionObserver' in window)) {
    revelaveis.forEach((el) => el.classList.add('visivel'));
  } else {
    const observador = H.observar(new IntersectionObserver((entradas) => {
      const chegando = entradas
        .filter((e) => e.isIntersecting)
        .sort((a, b) =>
          (a.boundingClientRect.top - b.boundingClientRect.top) ||
          (a.boundingClientRect.left - b.boundingClientRect.left));
      chegando.forEach((e, i) => {
        observador.unobserve(e.target);
        revelar(e.target, Math.min(i, 6) * 90);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }));
    revelaveis.forEach((el) => observador.observe(el));
  }
}
