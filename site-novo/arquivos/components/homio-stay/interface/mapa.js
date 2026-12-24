// Gerado de interface/mapa.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: mapa
//
// O calendário de reservas do topo. O desenho e o movimento são só CSS (.mapa em
// estilo.css): o painel entrando, as reservas assentando uma a uma, o ponto
// verde e a passagem de uma cor à outra. Daqui saem as classes do pisca:
//   mapa--vez-direto, --vez-ota1, --vez-ota2   sozinho, um canal por vez
//   mapa__reserva--acesa e mapa__canal--aceso  a reserva apontada e o canal dela
//   mapa--pulso                                o vaivém da apontada
//   mapa--marca                                o destaque da legenda à vista
// O destaque da legenda é um só e desliza de um canal ao outro: daqui vai o lugar
// dele (--de e --ate, em % da legenda) e a cor (--marca).
// Um relógio só, que troca classe de vez em quando: um canal se apaga enquanto o
// seguinte acende, e a passagem é do CSS. Fora da tela ele não acende nada.
//
// E a inclinação: de frente em repouso, o painel vira alguns graus atrás do
// ponteiro, em qualquer ponto do topo, com mola (interface/fisica.js), e ao sair
// volta ao lugar com um balanço curto. Só com mouse, e nunca com "reduzir
// movimento". A classe mapa--inclina liga o 3D e a letra desenhada no dobro do
// tamanho, que é o que a deixa nítida; em repouso ela sai, e não há 3D nenhum.

export default function mapa(H) {
  const mapa = H.achar('.mapa');
  const grade = H.achar('.mapa__grade');
  if (mapa && grade) {
    const CANAIS = ['direto', 'ota1', 'ota2'];
    const PASSO = 650; // ms: dois por canal; a volta dos três leva 3,9 s
    let passo = 0;
    let naMao = false;
    const legenda = H.achar('.mapa__legenda');
    // Em %, e não em px: o painel é montado no dobro do tamanho, e a conta não muda
    const marcar = (nome) => {
      const item = nome && legenda && H.achar(`.mapa__canal--${nome}`);
      mapa.classList.toggle('mapa--marca', !!item);
      if (!item) return;
      const toda = legenda.offsetWidth + 10; // o destaque passa 5 px de cada lado da legenda
      legenda.style.setProperty('--de', `${(item.offsetLeft / toda * 100).toFixed(2)}%`);
      legenda.style.setProperty('--ate', `${(100 - (item.offsetLeft + item.offsetWidth + 10) / toda * 100).toFixed(2)}%`);
      legenda.style.setProperty('--marca', getComputedStyle(item).getPropertyValue('--cor'));
    };
    const apagarVez = () => CANAIS.forEach((c) => mapa.classList.remove(`mapa--vez-${c}`));
    const bater = () => {
      H.depois(bater, PASSO);
      const quieto = H.midia.reduzir.matches || document.hidden || mapa.classList.contains('em-descanso');
      mapa.classList.toggle('mapa--pulso', naMao && !quieto && !mapa.classList.contains('mapa--pulso'));
      if (naMao || quieto) {
        apagarVez();
        if (!naMao) marcar('');
        passo = 0;
        return;
      }
      if (passo % 2 === 0) {
        apagarVez();
        mapa.classList.add(`mapa--vez-${CANAIS[passo / 2]}`);
        marcar(CANAIS[passo / 2]);
      }
      passo = (passo + 1) % 6;
    };
    H.depois(bater, 3000); // a entrada do topo termina

    let acesa = null;
    let canal = null;
    const acender = (reserva) => {
      if (reserva === acesa) return;
      if (acesa) acesa.classList.remove('mapa__reserva--acesa');
      if (canal) canal.classList.remove('mapa__canal--aceso');
      acesa = reserva;
      const nome = reserva && /mapa__reserva--(direto|ota1|ota2)/.exec(reserva.className);
      canal = nome ? H.achar(`.mapa__canal--${nome[1]}`) : null;
      if (acesa) acesa.classList.add('mapa__reserva--acesa');
      if (canal) canal.classList.add('mapa__canal--aceso');
      marcar(canal ? nome[1] : '');
    };
    const largar = () => {
      acender(null);
      naMao = false;
      mapa.classList.remove('mapa--pulso');
    };
    const apontar = (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!naMao) {
        naMao = true;
        apagarVez();
        marcar('');
      }
      acender(e.target.closest('.mapa__reserva'));
    };
    H.escutar(grade, 'pointerover', apontar);
    // Também no movimento: o painel inclina, e a reserva desliza sob o ponteiro
    H.escutar(grade, 'pointermove', apontar);
    H.escutar(grade, 'pointerleave', largar);
    H.aoSair(() => {
      largar();
      apagarVez();
      marcar('');
    });
  }

  const hero = H.achar('.hero');
  const painel = H.achar('.mapa__inclina');
  if (!hero || !painel || !mapa || !H.mola || !H.midia.comMouse.matches) return;

  // As duas molas escrevem uma vez só por quadro: o giro do painel e, com ele, o
  // quanto a etiqueta vem para a frente. O 25% e o scale(0.5) são a conta do
  // desenho em dobro (ver .mapa--inclina no CSS)
  const etiqueta = H.achar('.mapa__etiqueta');
  const molas = {};
  let pedido = 0;
  const escrever = () => {
    pedido = 0;
    const x = molas.x.valor;
    const y = molas.y.valor;
    const longe = Math.hypot(x, y);
    mapa.classList.toggle('mapa--inclina', longe > 0);
    painel.style.transform = longe > 0
      ? `translate(25%, 25%) rotateX(${(y * -16).toFixed(2)}deg) rotateY(${(x * 26).toFixed(2)}deg) translate(-25%, -25%) scale(0.5)`
      : '';
    if (etiqueta) etiqueta.style.transform = longe > 0 ? `translateZ(${(Math.min(1, longe * 3) * 22).toFixed(1)}px)` : '';
  };
  const mola = () => H.mola({
    rigidez: 90,
    amortecimento: 16, // um pouco menos que o crítico (19): passa de leve do ponto e assenta
    precisao: 0.0005,
    aoMudar: () => { if (!pedido) { pedido = 1; queueMicrotask(escrever); } },
  });
  molas.x = mola();
  molas.y = mola();

  // A medida do topo é lida uma vez por passagem do ponteiro, e não a cada
  // movimento: ler a cada evento obrigaria o navegador a refazer o layout no
  // meio do quadro em que a mola acabou de escrever
  let caixa = null;
  H.escutar(hero, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse' || H.midia.reduzir.matches) return;
    if (!caixa) caixa = hero.getBoundingClientRect();
    molas.x.ir(H.limitar((e.clientX - caixa.left) / caixa.width - 0.5, -0.5, 0.5));
    molas.y.ir(H.limitar((e.clientY - caixa.top) / caixa.height - 0.5, -0.5, 0.5));
  });
  H.escutar(hero, 'pointerleave', () => {
    caixa = null;
    molas.x.ir(0);
    molas.y.ir(0);
  });
  // Rolar ou redimensionar muda o lugar do topo na janela: a medida guardada perde a validade
  H.escutar(window, 'scroll', () => { caixa = null; }, { passive: true });
  H.escutar(window, 'resize', () => { caixa = null; }, { passive: true });

  H.aoSair(() => {
    mapa.classList.remove('mapa--inclina');
    painel.style.transform = '';
    if (etiqueta) etiqueta.style.transform = '';
  });
}
