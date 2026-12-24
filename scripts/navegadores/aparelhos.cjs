// Homio Stay: os aparelhos em que a medição de navegadores abre a página
//
// É a lista do "modo de dispositivo" das ferramentas de desenvolvedor do Chrome
// (a barra em que se escolhe o modelo do celular), mais o computador. Cada
// aparelho diz o tamanho da página em px de CSS, a densidade da tela (quantos
// pontos de tela por px de CSS), se é celular (vale a meta viewport), se a tela é
// de toque e com que texto de User-Agent o navegador se apresenta.
//
// Este arquivo não se roda: é usado pelo navegadores.cjs.
//   node scripts/navegadores/navegadores.cjs --lista     mostra os aparelhos
//   node scripts/navegadores/navegadores.cjs --aparelhos computador,pixel-7
//
// Aparelho novo: uma linha em APARELHOS. Os que rodam quando nada é pedido estão
// em PADRAO.

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const IPAD = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const android = (modelo, versao) => `Mozilla/5.0 (Linux; Android ${versao}; ${modelo}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36`;

const celular = (nome, titulo, largura, altura, densidade, agente) => ({ nome, titulo, largura, altura, densidade, celular: true, toque: true, agente });

const APARELHOS = [
  // A tela do computador em que a página foi feita. O navegador se apresenta como ele mesmo
  { nome: 'computador', titulo: 'Computador', largura: 1366, altura: 768, densidade: 1, celular: false, toque: false, agente: '' },
  celular('iphone-14-pro-max', 'iPhone 14 Pro Max', 430, 932, 3, IPHONE),
  celular('pixel-7', 'Pixel 7', 412, 915, 2.625, android('Pixel 7', '13')),
  celular('galaxy-s8', 'Samsung Galaxy S8+', 360, 740, 4, android('SM-G955U', '8.0.0')),
  celular('iphone-se', 'iPhone SE', 375, 667, 2, IPHONE),
  celular('iphone-12-pro', 'iPhone 12 Pro', 390, 844, 3, IPHONE),
  celular('galaxy-fold', 'Galaxy Z Fold 5, fechado', 344, 882, 2.625, android('SM-F946U', '13')),
  celular('ipad-mini', 'iPad Mini', 768, 1024, 2, IPAD),
  celular('pixel-7-deitado', 'Pixel 7 deitado', 915, 412, 2.625, android('Pixel 7', '13')),
  celular('iphone-14-pro-max-deitado', 'iPhone 14 Pro Max deitado', 932, 430, 3, IPHONE),
];

// O computador, o maior iPhone, um Android comum e o Android estreito e de tela mais densa
const PADRAO = ['computador', 'iphone-14-pro-max', 'pixel-7', 'galaxy-s8'];

/** Os aparelhos pedidos pelo nome ("todos" vale por todos). Para com erro se algum nome não existe. */
function escolher(nomes) {
  const lista = nomes && nomes.length ? nomes : PADRAO;
  if (lista.includes('todos')) return APARELHOS;
  return lista.map((n) => {
    const a = APARELHOS.find((x) => x.nome === n);
    if (!a) throw new Error(`Não há aparelho "${n}". Existem: ${APARELHOS.map((x) => x.nome).join(', ')}`);
    return a;
  });
}

module.exports = { APARELHOS, PADRAO, escolher };
