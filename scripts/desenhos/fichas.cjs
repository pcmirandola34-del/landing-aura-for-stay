// Os doze desenhos das fichas de Ferramentas, na ordem da página. Como rodar:
// no começo de desenhos.cjs. As peças (c.cartao, c.etiqueta, c.lateral...) estão
// em pecas.cjs.
//
// Cada desenho é um pedaço da tela do sistema em miniatura, e mostra o que a
// frase da ficha diz: o fundo creme, os cartões brancos, a barra lateral cor de
// carvão e o verde-floresta são os do sistema de verdade. O roxo da Homio aparece
// uma vez por desenho, no que a ficha destaca.
// É enfeite (aria-hidden): os nomes, as datas e os valores são de exemplo, e
// nenhum número é resultado prometido. Rótulo com letra ou número vai para os
// dois idiomas: 'texto' quando é igual, ['português', 'inglês'] quando muda.
//
// A ordem das peças é a de pintar: o que vem depois fica por cima. O "k" é a vez
// de cada peça na entrada (a cada 0,1 s), quando a ficha aparece.

const { Cena, el, n } = require('./pecas.cjs');

// As margens da tela: 12 de cada lado; com a barra lateral (até x = 30), o conteúdo começa em 42
const ESQ = 12;
const COM_LATERAL = 42;
const DIR = 348;

// As unidades e os hóspedes de exemplo, os mesmos em todos os desenhos
const CHALE_1 = ['Chalé 01', 'Chalet 01'];
const CHALE_2 = ['Chalé 02', 'Chalet 02'];
const SUITE = ['Suíte Jardim', 'Garden Suite'];
const CABINE = ['Cabine Lago', 'Lake Cabin'];
const HOSPEDE = 'Ana P.';
const MASSAGEM = ['Massagem', 'Massage'];

/* 1. Calendário multi-visualização: a ocupação das unidades, e o seletor de como ver */
function calendario(c) {
  const unidades = [CHALE_1, CHALE_2, SUITE, CABINE];
  const dias = ['12', '13', '14', '15', '16', '17', '18'];
  const vistas = [['Dia', 'Day'], ['Semana', 'Week'], ['Mês', 'Month']];
  const X0 = 140; // onde acabam os nomes e começam os dias
  const DIA = (DIR - X0) / 7;
  const TOPO = 68;
  const LINHA = 34;

  // O seletor: três partes, a do meio escolhida
  const partes = vistas.map((v) => c.larg(v, 12, 700) + 18);
  const total = partes.reduce((a, b) => a + b, 0) + 4;
  let x = DIR - total + 2;
  const seletor = [c.ret('d-folha d-borda', DIR - total, 14, total, 26, 13)];
  vistas.forEach((v, i) => {
    if (i === 1) seletor.push(c.ret('d-cor', x, 16, partes[i], 22, 11));
    seletor.push(c.tc(x + partes[i] / 2, 27, v, { tam: 12, ancora: 'meio', cor: i === 1 ? 'claro' : 'suave' }));
    x += partes[i];
  });

  // [linha, do dia, até o dia (do meio-dia ao meio-dia), cor, cor da letra, hóspede]
  const reservas = [
    [0, 0.5, 3.5, 'd-floresta', 'claro', HOSPEDE],
    [0, 4.5, 7.5, 'd-salvia'],
    [1, -0.5, 1.5, 'd-salvia'],
    [1, 2.5, 5.5, 'd-dourado', '', 'Carlos M.'],
    [2, 1.5, 4.5, 'd-floresta', 'claro', 'Júlia R.'],
    [2, 5.5, 7.5, 'd-dourado'],
    [3, 0.5, 2.5, 'd-dourado'],
    [3, 3.5, 6.5, 'd-musgo', 'claro', 'Marcos T.'],
  ];

  return [
    c.lateral(1),
    c.t(COM_LATERAL, 32, ['Calendário', 'Calendar'], { tam: 15, peso: 800, max: DIR - total - COM_LATERAL - 8 }),
    seletor,
    c.cartao(COM_LATERAL, 46, DIR - COM_LATERAL, 158),
    // O fim de semana, mais escuro
    c.ret('d-nevoa', X0, 46.5, DIA * 2, 157, 0),
    dias.map((dia, i) => c.tc(X0 + (i + 0.5) * DIA, 57.5, dia, { tam: 12, peso: 600, cor: 'suave', ancora: 'meio' })),
    unidades.map((u, i) => [
      c.risco(COM_LATERAL, TOPO + i * LINHA, DIR - COM_LATERAL),
      c.tc(COM_LATERAL + 10, TOPO + (i + 0.5) * LINHA, u, { tam: 12, peso: 600, max: X0 - COM_LATERAL - 16 }),
    ]),
    c.ret('d-risco', X0, 46.5, 1, 157, 0),
    c.recorte(Cena.redondo(X0, 46, DIR - X0, 158, [0, 10, 10, 0]), reservas.map(([linha, de, ate, classe, letra, hospede], i) => {
      const bx = X0 + de * DIA + 2;
      const bw = (ate - de) * DIA - 4;
      const by = TOPO + linha * LINHA + 6;
      return c.entra(i * 0.5, [
        c.ret(classe, bx, by, bw, 22, 7),
        hospede && c.tc(bx + 9, by + 11, hospede, { tam: 12, cor: letra, max: bw - 16 }),
      ]);
    })),
  ];
}

/* 2. Gestão de unidades: quartos, chalés e cabines numa lista só, com tipo e capacidade */
function unidades(c) {
  const linhas = [
    [SUITE, ['Quarto', 'Room'], ['2 hóspedes', '2 guests'], 'cama'],
    [CHALE_2, ['Chalé', 'Chalet'], ['4 hóspedes', '4 guests'], 'casa'],
    [CABINE, ['Cabine', 'Cabin'], ['2 hóspedes', '2 guests'], 'cabana'],
  ];
  const LINHA = 158 / 3;
  const nova = ['Nova unidade', 'New unit'];
  const wBotao = Math.ceil(c.larg(nova, 12, 700)) + 38;
  return [
    c.lateral(4),
    c.t(COM_LATERAL, 32, ['Unidades', 'Units'], { tam: 15, peso: 800, max: DIR - wBotao - COM_LATERAL - 8 }),
    c.entra(4, [
      c.ret('d-cor', DIR - wBotao, 14, wBotao, 26, 13),
      c.icone('mais', DIR - wBotao + 10, 20.5, { tam: 13, cor: 'claro', grosso: true }),
      // Começa logo depois do "+": centrado, o rótulo mais curto (o inglês) ficava longe dele
      c.tc(DIR - 13 - c.larg(nova, 12, 700), 27, nova, { tam: 12, cor: 'claro' }),
    ]),
    c.cartao(COM_LATERAL, 46, DIR - COM_LATERAL, 158),
    linhas.map(([nome, tipo, cabem, icone], i) => {
      const y = 46 + i * LINHA;
      const wTipo = c.etiquetaL(tipo, { pad: 10 });
      return [
        i > 0 && c.risco(COM_LATERAL, y, DIR - COM_LATERAL),
        c.entra(i * 0.8, [
          c.azulejo(COM_LATERAL + 10, y + 10, 33, icone),
          c.t(COM_LATERAL + 54, y + 24, nome, { max: DIR - 10 - wTipo - 8 - COM_LATERAL - 54 }),
          c.icone('pessoa', COM_LATERAL + 53, y + 30.5, { tam: 13, cor: 'suave' }),
          c.t(COM_LATERAL + 70, y + 42, cabem, { tam: 12, peso: 600, cor: 'suave' }),
          c.etiqueta(DIR - 10, y + 15, tipo, { tom: 'verde', ancora: 'fim', pad: 10 }),
        ]),
      ];
    }),
  ];
}

/* 3. Hóspedes e histórico de estadias: a ficha de um hóspede e todas as estadias dele */
function hospedes(c) {
  const estadias = [
    [['Jul 2026', 'Jul 2026'], CHALE_2, ['3 noites', '3 nights']],
    [['Dez 2025', 'Dec 2025'], SUITE, ['2 noites', '2 nights']],
    [['Mar 2024', 'Mar 2024'], CHALE_2, ['4 noites', '4 nights']],
  ];
  const LINHA = 128 / 3;
  const quantas = ['3 estadias', '3 stays'];
  const wQuantas = c.etiquetaL(quantas, { pad: 10 });
  const xData = COM_LATERAL + 38;
  const xUnidade = xData + Math.ceil(Math.max(...estadias.map(([d]) => c.larg(d, 13, 700)))) + 12;
  return [
    c.lateral(3),
    c.cartao(COM_LATERAL, 12, DIR - COM_LATERAL, 56),
    c.avatar(COM_LATERAL + 28, 40, 17, { iniciais: 'AP' }),
    c.t(COM_LATERAL + 54, 37, HOSPEDE, { tam: 15, peso: 800 }),
    c.t(COM_LATERAL + 54, 55, ['Hóspede desde 2024', 'Guest since 2024'], { tam: 12, peso: 600, cor: 'suave', max: DIR - 10 - wQuantas - 6 - COM_LATERAL - 54 }),
    c.entra(1, c.etiqueta(DIR - 10, 20, quantas, { tom: 'cheio', ancora: 'fim', pad: 10 })),
    c.cartao(COM_LATERAL, 76, DIR - COM_LATERAL, 128),
    // O fio das estadias, da mais nova à mais antiga
    c.fio(`M${COM_LATERAL + 20} ${n(76 + LINHA / 2)}V${n(76 + LINHA * 2.5)}`, { tom: 'neutro', fino: true, k: 1 }),
    estadias.map(([quando, onde, noites], i) => {
      const cy = 76 + (i + 0.5) * LINHA;
      return [
        i > 0 && c.risco(xData, 76 + i * LINHA, DIR - 10 - xData),
        c.entra(1.5 + i * 0.8, [
          c.circ(i === 0 ? 'd-floresta d-anel' : 'd-linho d-anel', COM_LATERAL + 20, cy, 6),
          c.tc(xData, cy, quando),
          c.tc(xUnidade, cy, onde, { tam: 12, peso: 600, cor: 'suave', max: DIR - 10 - c.larg(noites, 12, 600) - 8 - xUnidade }),
          c.tc(DIR - 10, cy, noites, { tam: 12, peso: 600, cor: 'suave', ancora: 'fim' }),
        ]),
      ];
    }),
  ];
}

/* 4. Produtos e serviços: o catálogo do que se vende além da diária, e a agenda do dia */
function servicos(c) {
  const itens = [
    [['Café da manhã', 'Breakfast'], 'R$ 45', 'xicara'],
    [MASSAGEM, 'R$ 180', 'folha'],
    ['Transfer', 'R$ 120', 'carro'],
  ];
  const X2 = 208; // onde começa a agenda
  const LINHA = 49;
  const horario = (y, classe, hora, nome, cor, k) => c.entra(k, [
    c.ret(classe, X2 + 8, y, DIR - X2 - 16, 44, 9),
    c.t(X2 + 19, y + 18, hora, { tam: 12, peso: 600, cor: cor || 'suave' }),
    c.t(X2 + 19, y + 35, nome, { cor, max: DIR - X2 - 16 - 22 }),
  ]);
  return [
    c.cartao(ESQ, 12, X2 - ESQ - 10, 192),
    c.t(ESQ + 14, 36, ['Catálogo', 'Catalog'], { peso: 800 }),
    itens.map(([nome, preco, icone], i) => {
      const y = 50 + i * LINHA;
      return [
        c.risco(ESQ, y, X2 - ESQ - 10),
        c.entra(i * 0.7, [
          c.azulejo(ESQ + 12, y + 8, 33, icone),
          c.t(ESQ + 56, y + 21, nome, { max: X2 - 10 - 8 - ESQ - 56 }),
          c.t(ESQ + 56, y + 38, preco, { tam: 12, cor: 'verde' }),
        ]),
      ];
    }),
    c.cartao(X2, 12, DIR - X2, 192),
    c.icone('calendario', X2 + 12, 23, { tam: 15, cor: 'verde' }),
    c.t(X2 + 33, 36, ['Agenda', 'Schedule'], { peso: 800, max: DIR - X2 - 33 - 8 }),
    horario(50, 'd-cor', '09:00', MASSAGEM, 'claro', 2.2),
    horario(100, 'd-salvia-suave', '14:30', 'Transfer', '', 3),
    c.ret('d-vaga', X2 + 9, 151, DIR - X2 - 18, 42, 9),
    c.tc((X2 + DIR) / 2, 172, ['Horário livre', 'Free slot'], { tam: 12, peso: 600, cor: 'suave', ancora: 'meio', max: DIR - X2 - 30 }),
  ];
}

/* 5. Gestão financeira: o caixa mês a mês, o que entrou e o que está previsto */
function financeiro(c) {
  // [mês, altura da barra, previsto?]
  const meses = [[['Out', 'Oct'], 58], ['Nov', 76], [['Dez', 'Dec'], 66], ['Jan', 84, true], [['Fev', 'Feb'], 62, true], ['Mar', 72, true]];
  const COL = (DIR - COM_LATERAL) / 6;
  const BASE = 176;
  const cx = (i) => COM_LATERAL + (i + 0.5) * COL;
  const previsto = ['Previsto', 'Forecast'];
  const realizado = ['Realizado', 'Actual'];
  const xPrevisto = DIR - c.larg(previsto, 12, 600);
  const xRealizado = xPrevisto - 12 - 14 - c.larg(realizado, 12, 600);
  const valor = ['R$ 18.400', 'R$ 18,400'];
  return [
    c.lateral(6),
    c.t(COM_LATERAL, 32, ['Fluxo de caixa', 'Cash flow'], { tam: 15, peso: 800, max: xRealizado - 12 - 8 - COM_LATERAL }),
    c.circ('d-floresta', xRealizado - 8, 27, 4), c.tc(xRealizado, 27, realizado, { tam: 12, peso: 600, cor: 'suave' }),
    c.ret('d-suave d-contorno-cor', xPrevisto - 12.5, 22.5, 9, 9, 3), c.tc(xPrevisto, 27, previsto, { tam: 12, peso: 600, cor: 'suave' }),
    c.cartao(COM_LATERAL, 46, DIR - COM_LATERAL, 158),
    [92, 120, 148].map((y) => c.risco(COM_LATERAL + 10, y, DIR - COM_LATERAL - 20)),
    c.ret('d-linho', COM_LATERAL + 10, BASE, DIR - COM_LATERAL - 20, 1.5, 0),
    meses.map(([mes, altura, futuro], i) => [
      c.entra(i * 0.6, el('path', { class: futuro ? 'd-previsto' : 'd-floresta', d: Cena.redondo(cx(i) - 14, BASE - altura, 28, altura, [6, 6, 0, 0]) })),
      c.t(cx(i), 195, mes, { tam: 12, peso: futuro ? 700 : 600, cor: futuro ? 'cor' : 'suave', ancora: 'meio' }),
    ]),
    // O valor do primeiro mês previsto
    c.entra(4.2, c.etiqueta(cx(3), BASE - 84 - 28, valor, { tom: 'cheio', ancora: 'meio', pad: 9 })),
  ];
}

/* 6. Housekeeping e manutenção: o resumo da limpeza do dia e um chamado registrado com foto */
function limpeza(c) {
  const X2 = 194; // onde começa o chamado
  const LIMPAR = ['Limpar', 'To clean'];
  const quartos = [[CHALE_1, LIMPAR, 'ouro'], [CHALE_2, LIMPAR, 'ouro'], [['Chalé 03', 'Chalet 03'], ['Limpo', 'Clean'], 'verde']];
  const LINHA = 49;
  const FOTO = 96; // a altura da foto do chamado
  const estado = ['Aberto', 'Open'];
  return [
    c.cartao(ESQ, 12, X2 - ESQ - 10, 192),
    c.t(ESQ + 14, 36, ['Limpeza de hoje', "Today's cleaning"], { peso: 800, max: X2 - 10 - ESQ - 26 }),
    quartos.map(([nome, como, tom], i) => {
      const y = 50 + i * LINHA;
      const o = { tom, ancora: 'fim', pad: 9, icone: tom === 'verde' ? 'visto' : undefined };
      return [
        c.risco(ESQ, y, X2 - ESQ - 10),
        c.entra(i * 0.7, [
          c.tc(ESQ + 14, y + LINHA / 2, nome, { peso: 600, max: X2 - 10 - 10 - c.etiquetaL(como, o) - 6 - ESQ - 14 }),
          c.etiqueta(X2 - 20, y + LINHA / 2 - 11, como, o),
        ]),
      ];
    }),
    c.entra(1.6, [
      c.cartao(X2, 12, DIR - X2, 192),
      // A foto do chamado: a parede de azulejo, a torneira e a gota
      c.recorte(Cena.redondo(X2 + 0.5, 12.5, DIR - X2 - 1, FOTO, [9.5, 9.5, 0, 0]), [
        c.ret('d-salvia-suave', X2, 12, DIR - X2, FOTO, 0),
        [1, 2, 3].map((i) => c.ret('d-folha', X2 + i * 40 - 1, 12, 1.5, FOTO, 0)),
        [1, 2].map((j) => c.ret('d-folha', X2, 12 + j * 34, DIR - X2, 1.5, 0)),
        c.circ('d-salvia', X2 + 92, 62, 11),
        c.ret('d-musgo', X2 + 56, 56, 40, 12, 6),
        c.ret('d-musgo', X2 + 52, 56, 13, 24, 6),
        c.ret('d-floresta', X2 + 74, 42, 5, 16, 2.5),
        c.ret('d-floresta', X2 + 64, 39, 25, 7, 3.5),
        c.caminho('d-musgo', `M${X2 + 58.5} 86c2.6 3.4 4 5.4 4 7.4a4 4 0 0 1-8 0c0-2 1.4-4 4-7.4z`),
      ]),
    ]),
    c.entra(2.4, [
      c.t(X2 + 12, 131, ['Torneira pingando', 'Dripping tap'], { max: DIR - X2 - 22 }),
      c.t(X2 + 12, 149, CHALE_2, { tam: 12, peso: 600, cor: 'suave' }),
      c.etiqueta(X2 + 12, 166, ['Manutenção', 'Maintenance'], { tom: 'neutro', pad: 9 }),
    ]),
    c.entra(3.2, c.selo(DIR - 22, 34, 14, 'camera', { tom: 'cor', tam: 17, alta: true })),
  ];
}

/* 7. Várias propriedades em uma tela: todas na mesma lista, cada uma com a ocupação dela */
function propriedades(c) {
  const lista = [['Pousada da Serra', 82], ['Chalés do Vale', 64], ['Casa da Praia', 91]];
  const LINHA = 158 / 3;
  const todas = ['Todas (3)', 'All (3)'];
  const wTodas = Math.ceil(c.larg(todas, 12, 700)) + 40;
  const ocupacao = ['Ocupação', 'Occupancy'];
  const xBarra = COM_LATERAL + 54 + Math.ceil(c.larg(ocupacao, 12, 600)) + 10;
  const wBarra = DIR - 10 - 38 - xBarra;
  return [
    c.lateral(0),
    c.t(COM_LATERAL, 32, ['Propriedades', 'Properties'], { tam: 15, peso: 800, max: DIR - wTodas - COM_LATERAL - 8 }),
    c.entra(4, [
      c.ret('d-cor', DIR - wTodas, 14, wTodas, 26, 13),
      c.tc(DIR - wTodas + 13, 27, todas, { tam: 12, cor: 'claro' }),
      c.icone('abaixo', DIR - 25, 20, { tam: 14, cor: 'claro', grosso: true }),
    ]),
    c.cartao(COM_LATERAL, 46, DIR - COM_LATERAL, 158),
    lista.map(([nome, quanto], i) => {
      const y = 46 + i * LINHA;
      return [
        i > 0 && c.risco(COM_LATERAL, y, DIR - COM_LATERAL),
        c.entra(i * 0.8, [
          c.azulejo(COM_LATERAL + 10, y + 10, 33, 'casa'),
          c.t(COM_LATERAL + 54, y + 24, nome, { max: DIR - 10 - COM_LATERAL - 54 }),
          c.t(COM_LATERAL + 54, y + 42, ocupacao, { tam: 12, peso: 600, cor: 'suave' }),
          c.ret('d-nevoa', xBarra, y + 34, wBarra, 8, 4),
          c.ret('d-floresta', xBarra, y + 34, wBarra * quanto / 100, 8, 4),
          c.t(DIR - 10, y + 42, `${quanto}%`, { tam: 12, peso: 800, ancora: 'fim' }),
        ]),
      ];
    }),
  ];
}

/* 8. Extranet do proprietário: o que o investidor vê da unidade dele, ao vivo */
function extranet(c) {
  const X2 = 160;
  const R = 35;
  const CX = (ESQ + X2 - 10) / 2;
  const CY = 111;
  return [
    c.azulejo(ESQ, 12, 28, 'casa', { fundo: 'd-folha d-borda' }),
    c.t(ESQ + 37, 31, CHALE_2, { tam: 15, peso: 800 }),
    c.etiqueta(DIR, 15, ['Ao vivo', 'Live'], { tom: 'verde', ponto: true, ancora: 'fim', pad: 10 }),
    c.cartao(ESQ, 48, X2 - ESQ - 10, 156),
    c.circ('d-trilho', CX, CY, R),
    // 78% da volta
    c.fio(Cena.arco(CX, CY, R, 0, 281), { tom: 'verde', grosso: true, k: 0.5 }),
    c.tc(CX, CY, '78%', { tam: 18, peso: 800, ancora: 'meio' }),
    c.t(CX, 183, ['Ocupação', 'Occupancy'], { tam: 12, peso: 600, cor: 'suave', ancora: 'meio', max: X2 - ESQ - 30 }),
    c.entra(1.5, [
      c.cartao(X2, 48, DIR - X2, 73),
      c.t(X2 + 14, 73, ['Receita do mês', 'Revenue this month'], { tam: 12, peso: 600, cor: 'suave', max: DIR - X2 - 26 }),
      c.t(X2 + 14, 103, ['R$ 12.400', 'R$ 12,400'], { tam: 18, peso: 800 }),
    ]),
    c.entra(2.5, [
      c.cartao(X2, 131, DIR - X2, 73, { classe: 'd-cor' }),
      c.t(X2 + 14, 156, ['Repasse', 'Payout'], { tam: 12, peso: 600, cor: 'claro' }),
      c.t(X2 + 14, 186, ['R$ 9.300', 'R$ 9,300'], { tam: 18, peso: 800, cor: 'claro' }),
      c.iconeNoMeio('seta', DIR - 26, 167.5, { tam: 18, cor: 'claro', grosso: true }),
    ]),
  ];
}

/* 9. Channel manager: a Homio Stay no meio, os canais em volta, e a reserva indo e vindo */
function canais(c) {
  const X2 = 222; // onde começam os canais
  const MEIO = 146; // onde o fio se abre em quatro
  const HUB = [70, 96];
  const lista = [['Airbnb', 'd-dourado'], ['Booking', 'd-musgo'], ['Expedia', 'd-madeira'], [['+40 canais', '+40 channels'], 'd-linho']];
  const cy = (i) => 32 + i * 50;
  return [
    c.fio(`M${HUB[0] + 42} ${HUB[1]}H${MEIO}`, { k: 0.6 }),
    lista.map((_, i) => c.fio(`M${MEIO} ${HUB[1]}C${MEIO + 40} ${HUB[1]} ${MEIO + 26} ${cy(i)} ${X2 - 8} ${cy(i)}`, { k: 1.2 + i * 0.4, fino: true })),
    c.circ('d-suave', HUB[0], HUB[1], 43),
    el('g', { class: 'd-sombra d-sombra--alta' }, c.circ('d-cor', HUB[0], HUB[1], 31)),
    c.iconeNoMeio('calendario', HUB[0], HUB[1], { tam: 28, cor: 'claro' }),
    c.t(HUB[0], 162, 'Homio Stay', { peso: 800, ancora: 'meio' }),
    c.entra(4, c.etiqueta(HUB[0], 171, ['Sincronizado', 'Synced'], { tom: 'verde', icone: 'visto', ancora: 'meio', pad: 9 })),
    // O que vem dos canais chega à Homio Stay, e o que sai dela vai para os canais
    c.entra(1, [c.ponta(HUB[0] + 35, HUB[1], 180), c.selo(MEIO, HUB[1], 14, 'troca', { tam: 17 })]),
    lista.map(([nome, ponto], i) => c.entra(2 + i * 0.5, [
      c.ponta(X2 - 1, cy(i)),
      c.cartao(X2, cy(i) - 18, DIR - X2, 36, { rx: 11 }),
      c.circ(ponto, X2 + 16, cy(i), 5),
      c.tc(X2 + 28, cy(i), nome, { max: DIR - X2 - 28 - 7 }),
    ])),
  ];
}

/* 10. Site com motor de reservas: o site da pousada, no domínio dela, com as datas e o botão */
function site(c) {
  const campo = (x, rotulo, data) => [
    c.ret('d-campo', x, 146, 98, 46, 9),
    c.t(x + 11, 164, rotulo, { tam: 12, peso: 600, cor: 'suave' }),
    c.t(x + 11, 182, data),
  ];
  const endereco = ['suapousada.com.br', 'yourinn.com'];
  return [
    c.cartao(ESQ, 12, DIR - ESQ, 192, { rx: 12 }),
    [0, 1, 2].map((i) => c.circ('d-linho', ESQ + 15 + i * 10, 27, 3)),
    c.ret('d-nevoa', ESQ + 46, 17, Math.ceil(c.larg(endereco, 12, 600)) + 36, 20, 10),
    c.icone('cadeado', ESQ + 53, 20.5, { tam: 13, cor: 'verde' }),
    c.tc(ESQ + 71, 27, endereco, { tam: 12, peso: 600 }),
    // A capa do site: o céu, o sol e a serra
    c.recorte(Cena.redondo(ESQ + 0.5, 42, DIR - ESQ - 1, 92, 0), [
      c.ret('d-salvia-suave', ESQ, 42, DIR - ESQ, 92, 0),
      c.circ('d-dourado', 296, 72, 13),
      c.caminho('d-salvia', 'M12 134V112C60 92 104 96 150 108S250 124 348 86V134z'),
      c.caminho('d-musgo', 'M12 134v-8c70-20 130-10 190-2s100-2 146-18v28z'),
    ]),
    c.t(ESQ + 16, 70, 'Pousada da Serra', { tam: 15, peso: 800 }),
    c.entra(1, campo(ESQ + 10, 'Check-in', ['12 dez', 'Dec 12'])),
    c.entra(1.6, campo(ESQ + 114, 'Check-out', ['15 dez', 'Dec 15'])),
    c.entra(2.4, c.botao(ESQ + 218, 146, DIR - ESQ - 228, 46, ['Reservar', 'Book now'], { rx: 9 })),
    c.entra(3.4, c.ponteiro(DIR - 28, 180)),
  ];
}

/* 11. Comunicação automatizada: as três mensagens da estadia, cada uma na hora dela */
function mensagens(c) {
  const lista = [
    [['Confirmação de reserva', 'Booking confirmation'], ['Na hora da reserva', 'Right after booking'], 'Email', 'carta', 'neutro'],
    [['Lembrete de check-in', 'Check-in reminder'], ['1 dia antes', '1 day before'], 'WhatsApp', 'zap', 'verde'],
    [['Pesquisa pós-estadia', 'Post-stay survey'], ['1 dia depois da saída', '1 day after check-out'], 'Email', 'carta', 'neutro'],
  ];
  const X1 = 44;
  const cy = (i) => 43 + i * 64;
  return [
    c.fio(`M24 ${cy(0)}V${cy(2)}`, { k: 0 }),
    lista.map(([titulo, quando, canal, icone, tom], i) => {
      const o = { tom, icone, ancora: 'fim', pad: 8 };
      return [
        c.entra(0.4 + i * 1, [c.circ('d-cor', 24, cy(i), 7), c.circ('d-branca', 24, cy(i), 2.6)]),
        c.entra(0.8 + i * 1, [
          c.cartao(X1, cy(i) - 29, DIR - X1, 58),
          c.t(X1 + 14, cy(i) - 3, titulo, { max: DIR - 10 - c.etiquetaL(canal, o) - 6 - X1 - 14 }),
          c.t(X1 + 14, cy(i) + 15, quando, { tam: 12, peso: 600, cor: 'suave' }),
          c.etiqueta(DIR - 10, cy(i) - 20, canal, o),
        ]),
      ];
    }),
  ];
}

/* 12. Respostas automáticas com IA: a pergunta do hóspede e a resposta, que sai sozinha */
function respostas(c) {
  const pergunta = ['Que horas é o check-in?', 'What time is check-in?'];
  const resposta = ['A partir das 14h. Até logo!', 'From 2 pm. See you soon!'];
  const wPergunta = Math.ceil(c.larg(pergunta, 13, 600)) + 26;
  const wResposta = Math.ceil(c.larg(resposta, 13, 600)) + 26;
  return [
    // O alto da conversa: quem escreve e por onde
    c.cartao(ESQ, 12, DIR - ESQ, 44),
    c.avatar(ESQ + 24, 34, 14, { iniciais: 'AP' }),
    c.t(ESQ + 46, 31, HOSPEDE, { peso: 800 }),
    c.t(ESQ + 46, 46, 'WhatsApp', { tam: 12, peso: 600, cor: 'suave' }),
    c.selo(DIR - 24, 34, 12, 'zap', { tom: 'verde', tam: 15, semSombra: true }),
    c.entra(0.6, [
      el('g', { class: 'd-sombra' }, c.caminho('d-folha d-borda', Cena.redondo(ESQ, 66, wPergunta, 34, [13, 13, 13, 3]))),
      c.tc(ESQ + 13, 83, pergunta, { peso: 600, max: DIR - ESQ - 60 }),
    ]),
    c.entra(2.2, [
      el('g', { class: 'd-sombra' }, c.caminho('d-cor', Cena.redondo(DIR - wResposta, 108, wResposta, 34, [13, 13, 3, 13]))),
      c.tc(DIR - wResposta + 13, 125, resposta, { peso: 600, cor: 'claro', max: DIR - ESQ - 60 }),
    ]),
    c.entra(3.2, c.etiqueta(DIR, 148, ['Respondido por IA', 'Answered by AI'], { tom: 'cor', icone: 'faisca', ancora: 'fim', pad: 9 })),
    // O campo de escrever, vazio: ninguém precisou digitar
    c.ret('d-folha d-borda', ESQ, 180, DIR - ESQ - 34, 26, 13),
    c.barra(ESQ + 14, 190, 78, { classe: 'd-risco' }),
    c.selo(DIR - 13, 193, 13, 'enviar', { tom: 'neutro', tam: 14, semSombra: true }),
  ];
}

const CENAS = [calendario, unidades, hospedes, servicos, financeiro, limpeza, propriedades, extranet, canais, site, mensagens, respostas];

let feito = null;
function fazer() {
  if (!feito) {
    feito = CENAS.map((cena, i) => {
      const c = new Cena(i + 1);
      return { svg: c.fechar(cena(c)), rotulos: c.rotulos };
    });
  }
  return feito;
}

/** Os <svg> das fichas, na ordem da página. */
const desenhos = () => fazer().map((f) => f.svg);

/** Os rótulos de todos os desenhos, sem repetir: [português, inglês]. */
function rotulos() {
  const todos = new Map();
  for (const { rotulos: lista } of fazer()) {
    for (const [pt, en] of lista) {
      if (todos.has(pt) && todos.get(pt) !== en) throw new Error(`O rótulo "${pt}" tem dois ingleses: "${todos.get(pt)}" e "${en}".`);
      todos.set(pt, en);
    }
  }
  return [...todos];
}

module.exports = { desenhos, rotulos };
