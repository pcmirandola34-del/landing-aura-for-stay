// Faz a versão em inglês da tela do financeiro que aparece na Plataforma.
//
// O sistema só existe em português, então não há captura em inglês. Esta
// ferramenta parte das duas capturas reais (assets/telas/financeiro-1200.webp e
// financeiro-720.webp) e troca só as palavras: cobre cada texto com um retângulo
// da cor do fundo em volta dele e escreve o texto em inglês por cima, na mesma
// posição, tamanho e cor. Barras do gráfico, ícones, cartões, linhas e cores são
// os da captura, sem redesenho. Os valores são os mesmos (a moeda continua R$),
// com o número no formato do inglês ("R$ 0.00", "R$ 1,000.00").
//
// O que sai, cada um feito da captura da mesma largura:
//   assets/telas/financeiro-en-1200.webp   1200 x 675 px
//   assets/telas/financeiro-en-720.webp     720 x 405 px
// Mesmas medidas e mesmo enquadramento das duas imagens em português, para o
// recorte que o CSS faz no celular valer igual.
//
// Três coisas mudam de lugar, porque o inglês é mais curto: a setinha ao lado do
// nome da propriedade, os dois quadradinhos da legenda do gráfico e as três abas
// que não estão marcadas. A inicial do círculo do usuário passa de N para U.
//
// As letras vêm do Google Fonts, por isso precisa de rede: Red Hat Display (a sem
// serifa), Cormorant Garamond (os títulos) e JetBrains Mono (os valores). São as
// mais parecidas com as da tela. Sem rede a ferramenta para e avisa, em vez de
// gravar a imagem com outra letra.
//
// Como rodar (da raiz do projeto; precisa do Chrome e de `npm install --prefix scripts/sonda`):
//   node scripts/marca/tela-em-ingles.cjs              refaz os dois arquivos
//   node scripts/marca/tela-em-ingles.cjs --conferir   refaz e grava em .tmp/tela-en/ as fotos de conferência:
//       comparacao-1200.png   a captura em cima, a versão em inglês embaixo, em tamanho inteiro
//       comparacao-720.png    o mesmo com os arquivos de 720 px
//       comparacao-560.png    as duas lado a lado com 560 px, a largura em que aparecem na página
//       calibragem-pt.png     a captura em cima e, embaixo, a mesma tabela escrita em português:
//                             as duas têm de coincidir. É a prova de que posição, tamanho e cor estão certos.
//       calibragem-pt-720.png o mesmo com a captura de 720 px
//   node scripts/marca/tela-em-ingles.cjs --qualidade=0.9,0.88   grava com outra qualidade (1200 e 720), para ver o peso
//
// Mudou uma palavra: mexer na lista ITENS, lá embaixo. Cada linha diz o texto da
// captura (pt), o texto novo (en), o estilo, onde o texto começa (x) e a linha em
// que ele se apoia (base), em pixels da imagem de 1200, e o retângulo que cobre o
// texto antigo (tapa: esquerda, alto, direita, baixo). Para a de 720 a ferramenta
// faz a conta sozinha. Mudou a captura em português: rodar de novo e olhar a
// calibragem, porque a tabela vale para este enquadramento.

const fs = require('fs');
const path = require('path');
// O Chrome é o de scripts/chrome.cjs (o caminho dele mora só lá)
const { abrir, esperar, RAIZ } = require('../chrome.cjs');

const TELAS = path.join(RAIZ, 'assets', 'telas');
// Qualidade da gravação, de 0 a 1. A captura já foi comprimida uma vez (com 0.8 e
// 0.78): gravada de novo com a mesma qualidade, perde as linhas pontilhadas do
// gráfico. Com 0.93 e 0.92 elas ficam, e os arquivos saem com o peso das imagens
// em português. --qualidade=0.9,0.88 experimenta outra, na ordem abaixo.
const QUALIDADE = ((process.argv.find((a) => a.startsWith('--qualidade=')) || '').slice('--qualidade='.length) || '0.93,0.92').split(',').map(Number);
// Cada saída parte da captura em português da mesma largura. Reduzir a de 1200
// para 720 seria reduzir duas vezes, e o texto pequeno sairia mais apagado que o da captura
const SAIDAS = [
  { arquivo: path.join(TELAS, 'financeiro-en-1200.webp'), captura: path.join(TELAS, 'financeiro-1200.webp'), qualidade: QUALIDADE[0] },
  { arquivo: path.join(TELAS, 'financeiro-en-720.webp'), captura: path.join(TELAS, 'financeiro-720.webp'), qualidade: QUALIDADE[1] || QUALIDADE[0] },
];
const ENTRADA = SAIDAS[0].captura;
const CONFERENCIA = path.join(RAIZ, '.tmp', 'tela-en');

const FAMILIAS = { sem: 'Red Hat Display', serif: 'Cormorant Garamond', mono: 'JetBrains Mono' };
const FONTES_DA_REDE = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=JetBrains+Mono:wght@400&family=Red+Hat+Display:wght@400;500;600&display=block';

// O texto é desenhado três vezes maior e reduzido: sai com a borda macia da captura, sem serrilhado
const VEZES = 3;

// fonte, peso, tamanho (px na imagem de 1200), cor e, quando há, espaço entre letras.
// A cor é a que deixa o texto com a mesma quantidade de tinta da captura: a captura
// é uma foto reduzida e comprimida, e nela a letra fina sai mais clara do que a cor
// de verdade do sistema.
const ESTILOS = {
  menu: { fonte: 'sem', peso: 500, tam: 11.55, cor: '#94846f' },
  menuMarcado: { fonte: 'sem', peso: 500, tam: 11.55, cor: '#b9d8c8' },
  usuario: { fonte: 'sem', peso: 500, tam: 11.4, cor: '#ffffff' },
  inicial: { fonte: 'sem', peso: 500, tam: 10, cor: '#ffffff', alinha: 'centro' },
  sair: { fonte: 'sem', peso: 500, tam: 11.1, cor: '#ca7b63' },
  propriedade: { fonte: 'sem', peso: 600, tam: 11.9, cor: '#0f0e0f' },
  busca: { fonte: 'sem', peso: 400, tam: 11.65, cor: '#81685a' },
  titulo: { fonte: 'serif', peso: 400, tam: 23.15, cor: '#1f221c' },
  subtitulo: { fonte: 'sem', peso: 400, tam: 14.65, cor: '#7d6862' },
  botao: { fonte: 'sem', peso: 400, tam: 11.7, cor: '#84705f', alinha: 'centro' },
  bloco: { fonte: 'serif', peso: 500, tam: 16.63, cor: '#141413' },
  blocoSub: { fonte: 'sem', peso: 400, tam: 10.75, cor: '#78625d' },
  abaMarcada: { fonte: 'sem', peso: 400, tam: 10.6, cor: '#f6f8f8', alinha: 'centro' },
  aba: { fonte: 'sem', peso: 400, tam: 10.6, cor: '#7d6960' },
  rotulo: { fonte: 'sem', peso: 400, tam: 9.2, cor: '#624e3c', espaco: 0.4 },
  valorVerde: { fonte: 'mono', peso: 400, tam: 16.55, cor: '#3c6553' },
  valorAzul: { fonte: 'mono', peso: 400, tam: 16.55, cor: '#415e6d' },
  valorVermelho: { fonte: 'mono', peso: 400, tam: 16.55, cor: '#9f4636' },
  cartaoSub: { fonte: 'sem', peso: 400, tam: 10, cor: '#6e5d49' },
  eixo: { fonte: 'sem', peso: 400, tam: 10, cor: '#736a60', alinha: 'direita' },
  mes: { fonte: 'sem', peso: 400, tam: 9.4, cor: '#74695e', alinha: 'centro' },
  legenda: { fonte: 'sem', peso: 400, tam: 10.75, cor: '#183b2e' },
  cabecalho: { fonte: 'sem', peso: 500, tam: 9.2, cor: '#756250', espaco: 0.4 },
  linhaMes: { fonte: 'sem', peso: 500, tam: 11.1, cor: '#060606' },
  linhaBruto: { fonte: 'mono', peso: 400, tam: 10.97, cor: '#050505' },
  linhaTaxa: { fonte: 'mono', peso: 400, tam: 10.97, cor: '#9d4332' },
  linhaVerde: { fonte: 'mono', peso: 400, tam: 10.97, cor: '#3b624f' },
  linhaAzul: { fonte: 'mono', peso: 400, tam: 10.97, cor: '#425d69' },
};

const t = (id, estilo, pt, en, x, base, tapa, mais = {}) => ({ id, estilo, pt, en, x, base, tapa, ...mais });

// Onde começa o texto de cada coluna (px na imagem de 1200)
const MENU = 40.18, CARTAO = [215.1, 545.55, 876], COLUNA = [224.95, 343.5, 530.2, 703.45, 947.55];

const ITENS = [
  // Menu lateral. "Housekeeping" é igual nos dois idiomas, mas é escrito de novo
  // como os vizinhos, para a letra do menu sair toda igual
  t('menu-reservas', 'menu', 'Reservas', 'Bookings', MENU, 99.74, [38, 89, 89, 103]),
  t('menu-hospedes', 'menu', 'Hóspedes', 'Guests', MENU, 134.3, [38, 123, 97, 139]),
  t('menu-unidades', 'menu', 'Unidades', 'Units', MENU, 168.93, [38, 158, 92, 172]),
  t('menu-servicos', 'menu', 'Serviços', 'Services', MENU, 203.66, [38, 193, 87, 209]),
  t('menu-catalogo', 'menu', 'Catálogo', 'Catalog', MENU, 238.28, [38, 227, 91, 244]),
  t('menu-housekeeping', 'menu', 'Housekeeping', 'Housekeeping', MENU, 273.25, [38, 263, 118, 279]),
  t('menu-manutencao', 'menu', 'Manutenção', 'Maintenance', MENU, 308.05, [38, 297, 107, 313]),
  t('menu-equipe', 'menu', 'Equipe', 'Team', MENU, 343.08, [38, 332, 79, 348]),
  t('menu-financeiro', 'menuMarcado', 'Financeiro', 'Finance', MENU, 377.6, [38, 366, 97, 381]),
  t('menu-canais', 'menu', 'Canais', 'Channels', MENU, 412.62, [38, 402, 78, 416]),
  t('menu-relatorios', 'menu', 'Relatórios', 'Reports', MENU, 446.85, [38, 435, 95, 450]),
  t('menu-reputacao', 'menu', 'Reputação', 'Reputation', MENU, 481.51, [38, 470, 100, 487]),
  t('menu-configuracoes', 'menu', 'Configurações', 'Settings', MENU, 524.92, [38, 514, 120, 531]),
  t('menu-ajuda', 'menu', 'Ajuda', 'Help', MENU, 560.38, [37, 549, 72, 566]),
  t('usuario', 'usuario', 'Nome de Usuário', 'User Name', 53.03, 616.85, [51, 606, 144, 620]),
  // A inicial do círculo acompanha o nome: N de "Nome de Usuário", U de "User Name"
  t('inicial', 'inicial', 'N', 'U', 30.07, 617.25, [25, 608, 35, 620]),
  t('sair', 'sair', 'Sair', 'Log out', 46.9, 653.95, [44, 643, 69, 657]),

  // Alto da tela (o atalho ⌘K fica)
  t('propriedade', 'propriedade', 'Nome da sua propriedade', 'Your property name', 236.85, 26.25, [235, 15, 380, 32]),
  t('busca', 'busca', 'Buscar reservas, hóspedes, unidades, tarefas...', 'Search bookings, guests, units, tasks...', 625.25, 26, [623, 15, 866, 31]),

  // Título e botões (o texto fica no meio de cada botão)
  t('titulo', 'titulo', 'Financeiro', 'Finance', 201.25, 87.3, [200, 70, 300, 91]),
  t('subtitulo', 'subtitulo', 'Fluxo de caixa da operação — regime de caixa', 'Operating cash flow, cash basis', 200.45, 111.3, [199, 98, 496, 117]),
  t('folios', 'botao', 'Fólios', 'Folios', 1047.4, 105.5, [1030, 94, 1065, 109]),
  t('pagamentos', 'botao', 'Pagamentos', 'Payments', 1134.05, 105.7, [1099, 95, 1169, 111]),

  // Bloco do fluxo de caixa e as abas. A aba marcada fica no meio do botão verde;
  // as outras três se repartem no espaço que sobra, com o mesmo vão entre elas
  t('bloco', 'bloco', 'Fluxo de Caixa', 'Cash Flow', 201.03, 160.95, [200, 146, 300, 164]),
  t('bloco-sub', 'blocoSub', 'Regime de caixa — o que cai por mês (realizado + previsto)', 'Cash basis: what lands each month (actual + forecast)', 201.05, 178.85, [199, 168, 475, 184]),
  t('aba1', 'abaMarcada', 'Próximos 12 meses', 'Next 12 months', 861.5, 167.4, [815, 157, 908, 170]),
  t('aba2', 'aba', 'Ano atual', 'This year', 929.4, 167.2, [927, 157, 976, 170], { xEn: 935.65 }),
  t('aba3', 'aba', 'Últimos 12 meses', 'Last 12 months', 997.25, 167.2, [995, 155, 1080, 170], { xEn: 1015.7 }),
  t('aba4', 'aba', 'Personalizado', 'Custom', 1101.6, 167.2, [1099, 157, 1171, 170], { xEn: 1123.8 }),

  // Os três cartões
  t('c1-rotulo', 'rotulo', 'REALIZADO (LÍQUIDO)', 'ACTUAL (NET)', CARTAO[0] - 0.55, 220.9, [213, 209, 323, 225]),
  t('c1-valor', 'valorVerde', 'R$ 0,00', 'R$ 0.00', CARTAO[0], 245.65, [213, 229, 286, 251]),
  t('c1-sub', 'cartaoSub', 'bruto R$ 0,00 · taxa −R$ 0,00', 'gross R$ 0.00 · fee −R$ 0.00', CARTAO[0], 266.05, [213, 255, 351, 270]),
  t('c2-rotulo', 'rotulo', 'PREVISTO (LÍQUIDO)', 'FORECAST (NET)', CARTAO[1] - 0.55, 220.9, [543, 209, 646, 225]),
  t('c2-valor', 'valorAzul', 'R$ 0,00', 'R$ 0.00', CARTAO[1], 245.65, [544, 229, 617, 251]),
  t('c2-sub', 'cartaoSub', 'bruto R$ 0,00 · taxa −R$ 0,00', 'gross R$ 0.00 · fee −R$ 0.00', CARTAO[1], 266.05, [543, 255, 677, 270]),
  t('c3-rotulo', 'rotulo', 'TAXA DA PLATAFORMA (PERÍODO)', 'PLATFORM FEE (PERIOD)', CARTAO[2] - 0.55, 220.9, [873, 209, 1037, 225]),
  t('c3-valor', 'valorVermelho', '-R$ 0,00', '-R$ 0.00', CARTAO[2], 245.65, [875, 229, 957, 251]),

  // Gráfico: o eixo dos valores (encostado à direita, antes do tracinho) e os meses (no meio de cada tracinho)
  t('eixo-1000', 'eixo', 'R$ 1.000,00', 'R$ 1,000.00', 270.9, 320.9, [213, 310, 272, 324]),
  t('eixo-750', 'eixo', 'R$ 750,00', 'R$ 750.00', 270.9, 360, [222, 350, 272, 364]),
  t('eixo-500', 'eixo', 'R$ 500,00', 'R$ 500.00', 270.9, 401.3, [220, 391, 272, 405]),
  t('eixo-250', 'eixo', 'R$ 250,00', 'R$ 250.00', 270.9, 443.05, [222, 432, 272, 447]),
  t('eixo-0', 'eixo', 'R$ 0,00', 'R$ 0.00', 270.9, 485.25, [233, 475, 272, 489]),
  ...[['mai/26', 'May/26'], ['jun/26', 'Jun/26'], ['jul/26', 'Jul/26'], ['ago/26', 'Aug/26'], ['set/26', 'Sep/26'], ['out/26', 'Oct/26'],
    ['nov/26', 'Nov/26'], ['dez/26', 'Dec/26'], ['jan/27', 'Jan/27'], ['fev/27', 'Feb/27'], ['mar/27', 'Mar/27'], ['abr/27', 'Apr/27']]
    .map(([pt, en], i) => t('mes-' + (i + 1), 'mes', pt, en, 315 + 73.75 * i, 495, [Math.floor(315 + 73.75 * i) - 19, 487, Math.ceil(315 + 73.75 * i) + 19, 500])),
  // Em inglês a legenda fica mais curta: os dois quadradinhos andam (em MUDANCAS) para ela continuar no meio do gráfico
  t('leg-previsto', 'legenda', 'Previsto', 'Forecast', 640.1, 518, [638, 507, 681, 521], { xEn: 647.1 }),
  t('leg-realizado', 'legenda', 'Realizado', 'Actual', 702.25, 518, [700, 508, 751, 521], { xEn: 711.25 }),

  // Tabela
  t('th-mes', 'cabecalho', 'MÊS', 'MONTH', COLUNA[0], 581, [223, 569, 248, 584]),
  t('th-bruto', 'cabecalho', 'BRUTO', 'GROSS', COLUNA[1], 581, [341, 571, 379, 584]),
  t('th-taxa', 'cabecalho', 'TAXA', 'FEE', COLUNA[2], 581, [528, 571, 556, 584]),
  t('th-lr', 'cabecalho', 'LÍQUIDO REALIZADO', 'NET ACTUAL', COLUNA[3], 581, [701, 569, 805, 585]),
  t('th-lp', 'cabecalho', 'LÍQUIDO PREVISTO', 'NET FORECAST', COLUNA[4], 581, [945, 569, 1042, 585]),
  ...[['mai/26', 'May/26', 611.4, 599, 616], ['jun/26', 'Jun/26', 641.55, 630, 647], ['jul/26', 'Jul/26', 672, 660, 675]].flatMap(([pt, en, base, alto, baixo], n) => [
    t(`l${n + 1}-mes`, 'linhaMes', pt, en, COLUNA[0] + 0.3, base, [221, alto, 264, baixo]),
    t(`l${n + 1}-bruto`, 'linhaBruto', 'R$ 0,00', 'R$ 0.00', COLUNA[1], base, [341, alto, 392, baixo]),
    t(`l${n + 1}-taxa`, 'linhaTaxa', '-R$ 0,00', '-R$ 0.00', COLUNA[2], base, [529, alto, 585, baixo]),
    t(`l${n + 1}-lr`, 'linhaVerde', 'R$ 0,00', 'R$ 0.00', COLUNA[3], base, [701, alto, 752, baixo]),
    t(`l${n + 1}-lp`, 'linhaAzul', 'R$ 0,00', 'R$ 0.00', COLUNA[4], base, [945, alto, 996, baixo]),
  ]),
];

// Pedaços da captura que mudam de lugar na versão em inglês, porque o texto ao
// lado ficou mais curto ou mais comprido. `de` é o retângulo copiado; ele anda
// `dx` pixels, ou o quanto mudou a largura do texto do item `segue`.
const MUDANCAS = [
  { id: 'seta-da-propriedade', de: [385, 16, 398, 27], segue: 'propriedade' },
  { id: 'quadradinho-do-previsto', de: [622, 508, 640, 522], dx: 7 },
  { id: 'quadradinho-do-realizado', de: [684, 508, 702, 522], dx: 9 },
];

/** Roda dentro do Chrome: monta a tela num idioma, por cima de uma captura, e devolve a imagem em PNG e em WebP. */
async function naPagina({ dados, itens, mudancas, lingua, vezes, qualidade }) {
  const precisa = [...new Set(itens.map((i) => `${i.peso} 20px "${i.familia}"`))];
  for (const f of precisa) await document.fonts.load(f, 'R$ 0,00 Ação');
  await document.fonts.ready;
  const faltam = precisa.filter((f) => !document.fonts.check(f));
  if (faltam.length) return { erro: `Não carregou a letra: ${faltam.join('; ')}` };

  const img = new Image();
  img.src = dados;
  await img.decode();
  const L = img.naturalWidth, A = img.naturalHeight;
  const tela = (l, a) => { const c = document.createElement('canvas'); c.width = l; c.height = a; return c; };
  // A tabela está em pixels da captura de 1200: `e` leva para a largura desta captura.
  // Retângulo vai para o pixel inteiro mais perto, para a cobertura sair de borda seca
  const e = L / 1200;
  const reto = (r) => r.map((n, k) => Math.max(0, Math.min(k % 2 ? A : L, Math.round(n * e))));

  const original = tela(L, A);
  const og = original.getContext('2d', { willReadFrequently: true });
  og.drawImage(img, 0, 0);
  const final = tela(L, A);
  const g = final.getContext('2d');
  g.drawImage(img, 0, 0);

  // A cor do remendo é a do fundo em volta: a mediana do contorno de 1 px do retângulo, lida na captura
  const mediana = (v) => v.sort((a, b) => a - b)[v.length >> 1];
  const tapar = ([x0, y0, x1, y1]) => {
    const ax = Math.max(0, x0 - 1), ay = Math.max(0, y0 - 1), bx = Math.min(L, x1 + 1), by = Math.min(A, y1 + 1);
    const l = bx - ax, a = by - ay;
    const d = og.getImageData(ax, ay, l, a).data;
    const r = [], v = [], b = [];
    for (let y = 0; y < a; y++) {
      for (let x = 0; x < l; x++) {
        if (x > 0 && y > 0 && x < l - 1 && y < a - 1) continue;
        const p = (y * l + x) * 4;
        r.push(d[p]); v.push(d[p + 1]); b.push(d[p + 2]);
      }
    }
    g.fillStyle = `rgb(${mediana(r)},${mediana(v)},${mediana(b)})`;
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
  };

  // O texto é escrito numa camada `vezes` maior, nas medidas da tabela, e reduzido no fim
  const camada = tela(L * vezes, A * vezes);
  const c = camada.getContext('2d');
  c.scale(vezes * e, vezes * e);
  c.textBaseline = 'alphabetic';
  const preparar = (i) => { c.font = `${i.peso} ${i.tam}px "${i.familia}"`; c.letterSpacing = `${i.espaco || 0}px`; };

  for (const i of itens) tapar(reto(i.tapa));
  if (lingua === 'en') {
    for (const m of mudancas) {
      let dx = m.dx || 0;
      if (m.segue) {
        const i = itens.find((x) => x.id === m.segue);
        preparar(i);
        dx = c.measureText(i.en).width - c.measureText(i.pt).width;
      }
      const [x0, y0, x1, y1] = reto(m.de);
      tapar([x0, y0, x1, y1]);
      g.drawImage(original, x0, y0, x1 - x0, y1 - y0, x0 + Math.round(dx * e), y0, x1 - x0, y1 - y0);
    }
  }
  for (const i of itens) {
    preparar(i);
    c.fillStyle = i.cor;
    c.textAlign = { centro: 'center', direita: 'right' }[i.alinha] || 'left';
    c.fillText(i[lingua], lingua === 'en' && i.xEn !== undefined ? i.xEn : i.x, i.base);
  }
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(camada, 0, 0, L, A);

  return { png: final.toDataURL('image/png'), webp: final.toDataURL('image/webp', qualidade), medidas: [L, A] };
}

/** Roda dentro do Chrome: junta imagens numa só, uma embaixo da outra ou lado a lado, com a largura pedida. */
async function juntar({ imagens, largura, ladoALado }) {
  const vao = 12;
  const prontas = [];
  for (const src of imagens) { const i = new Image(); i.src = src; await i.decode(); prontas.push(i); }
  const alturas = prontas.map((i) => Math.round(i.naturalHeight * largura / i.naturalWidth));
  const tela = document.createElement('canvas');
  tela.width = ladoALado ? largura * prontas.length + vao * (prontas.length - 1) : largura;
  tela.height = ladoALado ? Math.max(...alturas) : alturas.reduce((a, b) => a + b, 0) + vao * (prontas.length - 1);
  const g = tela.getContext('2d');
  g.fillStyle = '#d6336c';
  g.fillRect(0, 0, tela.width, tela.height);
  g.imageSmoothingQuality = 'high';
  let pos = 0;
  prontas.forEach((i, n) => {
    if (ladoALado) g.drawImage(i, pos, 0, largura, alturas[n]); else g.drawImage(i, 0, pos, largura, alturas[n]);
    pos += (ladoALado ? largura : alturas[n]) + vao;
  });
  return tela.toDataURL('image/png');
}

const daUrl = (url) => Buffer.from(url.split(',')[1], 'base64');
const emUrl = (arquivo) => `data:image/${path.extname(arquivo).slice(1)};base64,${fs.readFileSync(arquivo).toString('base64')}`;

/** A pasta fica no OneDrive: gravação que falha com EBUSY ou EPERM espera 2 s e repete */
async function gravar(arquivo, dados) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(arquivo, dados); return; } catch (e) {
      if (vez >= 5 || !['EBUSY', 'EPERM'].includes(e.code)) throw e;
      await esperar(2000);
    }
  }
}

/** Os itens com o estilo já aberto (família, peso, tamanho, cor), como a página recebe */
const itensProntos = () => ITENS.map((i) => {
  const e = ESTILOS[i.estilo];
  return { ...e, ...i, familia: FAMILIAS[e.fonte] };
});

/** Abre a página com as letras da rede. Devolve { browser, page }. */
async function abrirPagina() {
  const browser = await abrir({ largura: 1200, altura: 675, args: ['--disable-lcd-text'] });
  const page = await browser.newPage();
  await page.setContent(`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${FONTES_DA_REDE}"><body></body>`, { waitUntil: 'load', timeout: 120000 });
  return { browser, page };
}

/** Monta a tela num idioma ('en' ou 'pt') por cima de uma captura. Devolve { png, webp, medidas }. */
async function compor(page, lingua, { captura = ENTRADA, qualidade = QUALIDADE[0], itens = itensProntos() } = {}) {
  const resultado = await page.evaluate(naPagina, { dados: emUrl(captura), itens, mudancas: MUDANCAS, lingua, vezes: VEZES, qualidade });
  if (resultado.erro) throw new Error(`${resultado.erro}. As letras vêm do Google Fonts: conferir a rede e rodar de novo.`);
  return resultado;
}

async function principal() {
  const conferir = process.argv.includes('--conferir');
  const { browser, page } = await abrirPagina();
  try {
    const en = [];
    for (const s of SAIDAS) {
      const r = await compor(page, 'en', s);
      const buf = daUrl(r.webp);
      await gravar(s.arquivo, buf);
      en.push(r);
      console.log(`${path.relative(RAIZ, s.arquivo).replace(/\\/g, '/')}: ${r.medidas.join(' × ')} px, ${(buf.length / 1024).toFixed(1)} KB (qualidade ${s.qualidade})`);
    }
    if (conferir) {
      const pt = [];
      for (const s of SAIDAS) pt.push(await compor(page, 'pt', s));
      const [grande, pequena] = SAIDAS.map((s) => emUrl(s.captura));
      const fotos = [
        ['comparacao-1200.png', { imagens: [grande, en[0].webp], largura: 1200 }],
        ['comparacao-720.png', { imagens: [pequena, en[1].webp], largura: 720 }],
        ['comparacao-560.png', { imagens: [pequena, en[1].webp], largura: 560, ladoALado: true }],
        ['calibragem-pt.png', { imagens: [grande, pt[0].png], largura: 1200 }],
        ['calibragem-pt-720.png', { imagens: [pequena, pt[1].png], largura: 720 }],
      ];
      for (const [nome, pedido] of fotos) {
        await gravar(path.join(CONFERENCIA, nome), daUrl(await page.evaluate(juntar, pedido)));
        console.log(`.tmp/tela-en/${nome}`);
      }
    }
  } finally {
    await browser.close();
  }
}

if (require.main === module) principal().catch((e) => { console.error(e.message || e); process.exit(1); });

module.exports = { ITENS, ESTILOS, FAMILIAS, VEZES, ENTRADA, abrirPagina, compor, itensProntos };
