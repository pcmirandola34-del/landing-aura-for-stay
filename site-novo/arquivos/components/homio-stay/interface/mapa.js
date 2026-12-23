// Gerado de interface/mapa.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay — sistema de interface: mapa
//
// O mapa de reservas em 3D do topo. Só com mouse (no celular e no tablet o
// painel fica de frente e só respira): o ponteiro sobre o topo inclina o painel
// alguns graus, como quem vira uma tela para olhar melhor. A inclinação segue o
// ponteiro com mola (interface/fisica.js): não gruda nele, e ao sair do topo o
// painel volta ao lugar com um balanço curto, como um objeto de verdade.
//
// O desenho e o resto do movimento (o painel entrando, as reservas assentando
// uma a uma, a respiração, o ponto verde, o paralaxe da rolagem) são só CSS: ver
// .mapa em estilo.css. Daqui saem apenas duas variáveis, de -0,5 a 0,5,
// escritas em .mapa__inclina:
//   --bx  onde o ponteiro está na largura do topo (vira o painel para os lados)
//   --by  onde está na altura (deita ou levanta o painel)
// Quem pede "reduzir movimento" vê o painel parado.

export default function mapa(H) {
  const hero = H.achar('.hero');
  const painel = H.achar('.mapa__inclina');
  if (!hero || !painel || !H.mola || !H.midia.comMouse.matches) return;

  const mola = (variavel) => H.mola({
    rigidez: 90,
    amortecimento: 16, // um pouco menos que o crítico (19): passa de leve do ponto e assenta
    precisao: 0.0005,
    aoMudar: (v) => painel.style.setProperty(variavel, v.toFixed(4)),
  });
  const molaX = mola('--bx');
  const molaY = mola('--by');

  // A medida do topo é lida uma vez por passagem do ponteiro, e não a cada
  // movimento: ler a cada evento obrigaria o navegador a refazer o layout no
  // meio do quadro em que a mola acabou de escrever
  let caixa = null;

  H.escutar(hero, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse' || H.midia.reduzir.matches) return;
    if (!caixa) caixa = hero.getBoundingClientRect();
    molaX.ir(H.limitar((e.clientX - caixa.left) / caixa.width - 0.5, -0.5, 0.5));
    molaY.ir(H.limitar((e.clientY - caixa.top) / caixa.height - 0.5, -0.5, 0.5));
  });

  const soltar = () => {
    caixa = null;
    molaX.ir(0);
    molaY.ir(0);
  };
  H.escutar(hero, 'pointerleave', soltar);
  // Rolar ou redimensionar muda o lugar do topo na janela: a medida guardada perde a validade
  H.escutar(window, 'scroll', () => { caixa = null; }, { passive: true });
  H.escutar(window, 'resize', () => { caixa = null; }, { passive: true });

  // Ao sair da página no site, o painel volta ao descanso e não leva as variáveis
  H.aoSair(() => {
    painel.style.removeProperty('--bx');
    painel.style.removeProperty('--by');
  });
}
