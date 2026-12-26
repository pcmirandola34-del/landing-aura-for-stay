// Gerado de interface/descanso.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: descanso
//
// As animações sem fim (o brilho do fundo das cenas escuras, o pisca e o ponto
// que pulsa no mapa de reservas, os pontos que pulsam nos desenhos da Plataforma e na
// extranet, e o halo do cartão de agendar) só andam enquanto o bloco delas está
// na tela. Fora dela o bloco ganha a classe "em-descanso"
// (estilo.css), que pausa tudo dentro dele; na volta, cada uma
// continua de onde estava. Sem isto, elas rodariam sem ninguém ver e a página
// trabalharia 60 vezes por segundo até parada nas dúvidas.
//
// O bloco é o menor que contém a animação, e não a seção inteira: o mapa do topo
// descansa quando ELE sai da tela, mesmo com um resto do topo ainda à vista. Por
// isso há bloco dentro de bloco (.mapa dentro de .hero): basta um dos dois estar
// fora para a animação parar. O desenho em laço de cada cartão das Reservas
// (.dif__sinal dentro de .dif) é assim: no celular o cartão é bem mais alto que o
// desenho, e sem o bloco menor o desenho seguia rodando lá em cima, fora da tela,
// enquanto a pessoa lia o texto do cartão ou a seção seguinte.
//
// Animação sem fim nova: pôr o bloco dela em BLOCOS. Para conferir se alguma
// ficou de fora: node scripts/sonda/peso.cjs (coluna "anim"), que usa a mesma
// folga de 50 px.

export default function descanso(H) {
  const BLOCOS = '.hero, .mapa, .frente, .arte__estado, .est--limpando, .conta, .dif, .dif__sinal, .extranet__vivo, .plano, .agende__cartao';
  if (!('IntersectionObserver' in window)) return; // sem ele, tudo anda sempre

  // A folga de 50 px acorda o bloco pouco antes de ele aparecer
  const blocos = H.acharTodos(BLOCOS);
  const observador = H.observar(new IntersectionObserver((entradas) => {
    entradas.forEach((e) => e.target.classList.toggle('em-descanso', !e.isIntersecting));
  }, { rootMargin: '50px 0px' }));
  blocos.forEach((b) => observador.observe(b));

  H.aoSair(() => blocos.forEach((b) => b.classList.remove('em-descanso')));
}
