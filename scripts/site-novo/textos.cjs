// Os textos da landing nos dois idiomas do site da Homio. Usado pelo gerar.cjs.
//
// Um bloco por componente. Cada linha é [chave, português, inglês]:
//   - o português tem que ser IGUAL ao do index.html. Mudou lá, mude aqui (e o
//     inglês junto): o gerador para e diz qual texto não bateu;
//   - a chave vira o caminho no i18n/homioStay.ts. Número no caminho é lista:
//     'perguntas.0.p' vira perguntas: [{ p: '...' }].
// O mesmo texto repetido no mesmo componente entra uma vez só, e vale para todas
// as vezes. Se o inglês muda de uma vez para a outra (o "S" de segunda e o de
// sexta), entra uma linha para CADA vez em que aparece, na ordem da página.
// Número inteiro solto ("01", "147") não precisa entrar: é igual nos dois idiomas.
//
// DE ONDE VEM O INGLÊS. Onde o português é o do site do Aura for Stay, o inglês é o
// que o próprio Aura publica, com quatro ajustes: "Aura" vira "Homio Stay" onde o
// português trocou (nos depoimentos fica "Aura", como foi dito); sem travessão; a
// comissão é de 15%, como na conta (o site em inglês diz 18%); os preços continuam
// em reais, escritos como no inglês ("R$ 1,570"). O que o Aura não tem em inglês é
// tradução nossa. NADA DISSO FOI APROVADO AINDA (site-novo/LEIA-ME.md).
// Regra do site da Homio nos dois idiomas: sem travessão.
//
// RÓTULOS DE DESENHO. Os nomes, datas e valores de dentro dos desenhos são
// exemplos. Os das fichas de Ferramentas são escritos em scripts/desenhos/fichas.cjs
// e lidos daqui. Os dos outros desenhos (o mapa do topo, as artes da Plataforma e
// das Reservas) ficam no fim do bloco de cada componente, numa lista "exemplos":
// um por linha, 'igual nos dois idiomas' ou ['português', 'inglês'].

// Os rótulos de dentro dos desenhos das fichas. Cada um é escrito em
// scripts/desenhos/fichas.cjs como 'texto' ou ['português', 'inglês']: mudar lá, não aqui
const ROTULOS_DAS_FICHAS = require('../desenhos/fichas.cjs').rotulos();

/** exemplos('mapa', ['Chalé 02', ['Hóspede', 'Guest']]) → mapa.0, mapa.1... */
const exemplos = (prefixo, lista) => lista.map((r, i) => [`${prefixo}.${i}`, ...(Array.isArray(r) ? r : [r, r])]);

module.exports = {
  Topo: {
    secao: 'topo',
    textos: [
      ['tarja', 'Homio Stay', 'Homio Stay'],
      ['titulo1', 'Toda hospedagem', 'Every property'],
      ['titulo2', 'precisa de', 'runs better with'],
      ['grifo', 'Homio Stay.', 'Homio Stay.'],
      ['subtitulo',
        'PMS completo, channel manager, site próprio com reservas diretas e gestão financeira. Tudo em uma plataforma, desenvolvida para todas as hospedagens.',
        'Complete PMS, channel manager, your own direct-booking website and financial management. All in one platform, built for every type of accommodation.'],
      ['botao', 'Conhecer os planos', 'See the plans'],
      ['botaoComo', 'Ver como funciona', 'See how it works'],
      ['prova',
        'A partir de R$ 147 por mês, sem contrato de fidelidade. Para a sua hospedagem, para os seus hóspedes e para você, gestor.',
        'From R$ 147 per month, with no lock\u2011in contract. For your property, your guests, and you, the manager.'],

      // O mapa de reservas: nomes, datas e canais de exemplo
      ...exemplos('mapa', [
        ['Calendário', 'Calendar'],
        ['Site próprio', 'Own website'], 'Airbnb', 'Booking',
        // Os dias da semana, na ordem em que aparecem: o "S" é de segunda, de sexta e
        // de sábado, e cada um tem a sua letra no inglês
        ['S', 'M'], 'T', ['Q', 'W'], ['Q', 'T'], ['S', 'F'], ['S', 'S'], ['D', 'S'],
        ['S', 'M'], ['Q', 'W'], ['Q', 'T'], ['S', 'F'],
        ['Chalé 01', 'Chalet 01'], 'Ana', 'Pedro',
        ['Chalé 02', 'Chalet 02'], 'Júlia', 'Rafael',
        ['Suíte Jardim', 'Garden Suite'], 'Carla', 'Marina',
        ['Cabana 01', 'Cabin 01'], 'Bruno', 'Helena',
        ['Cabana 02', 'Cabin 02'], 'Lucas', 'Sofia',
        ['Bangalô', 'Bungalow'], 'Teresa',
        ['Reserva direta', 'Direct booking'],
        ['Chalé 02 · 3 noites', 'Chalet 02 · 3 nights'],
        ['R$ 1.500 · sem comissão de OTA', 'R$ 1,500 · no OTA commission'],
      ]),
    ],
  },

  Plataforma: {
    secao: 'plataforma',
    textos: [
      ['tarja', 'A plataforma', 'The platform'],
      ['titulo', 'Tudo que você precisa para operar bem está', 'Everything you need to run your property well is'],
      ['grifo', 'aqui.', 'right here.'],
      ['intro',
        'Cada ferramenta foi pensada para eliminar uma tarefa que você faz manualmente hoje.',
        'Every module was designed to eliminate a task you do manually today.'],
      ['jornada.comeco', 'Reserva', 'Booking'],
      ['jornada.fim', 'Pós-estadia', 'Post-stay'],

      ['financeiro.tarja', 'Gestão financeira', 'Financial management'],
      ['financeiro.titulo', 'Todo o dinheiro que entra. Todo repasse que sai.', 'Every cent in. Every transfer out.'],
      ['financeiro.texto1', 'Receitas, despesas,', 'Revenue, expenses,'],
      ['financeiro.destaque', 'repasses para proprietários', 'owner payouts'],
      ['financeiro.texto2', 'e previsibilidade de caixa em um só lugar. Sem planilha paralela.', 'and cash flow in one place. No parallel spreadsheet.'],
      ['financeiro.itens.0', 'Relatórios em PDF', 'PDF reports'],
      ['financeiro.itens.1', 'Exportação', 'Export'],
      ['financeiro.itens.2', 'Conciliação bancária', 'Bank reconciliation'],

      ['comunicacao.tarja', 'Comunicação automatizada', 'Automated communication'],
      ['comunicacao.titulo', 'O hóspede informado. Você em silêncio.', 'Guests informed. You offline.'],
      ['comunicacao.texto1',
        'Confirmação de reserva, lembrete de check-in, instruções de acesso e pesquisa pós-estadia.',
        'Booking confirmation, check-in reminder, access instructions and post-stay survey.'],
      ['comunicacao.destaque', 'Tudo automático', 'All automatic'],
      ['comunicacao.texto2', ', no momento certo.', ', at exactly the right time.'],
      ['comunicacao.itens.0', 'WhatsApp', 'WhatsApp'],
      ['comunicacao.itens.1', 'Email', 'Email'],
      ['comunicacao.itens.2', 'Templates personalizados', 'Custom templates'],

      ['housekeeping.tarja', 'Housekeeping e manutenção', 'Housekeeping & maintenance'],
      ['housekeeping.titulo', 'A equipe alinhada, mesmo que não esteja no local.', 'Team aligned, even when you’re not there.'],
      ['housekeeping.texto1', 'A equipe de limpeza recebe a', 'Housekeepers get the'],
      ['housekeeping.destaque', 'escala no celular', 'schedule on their phones'],
      ['housekeeping.texto2',
        '. Manutenção é registrada com foto. Você acompanha tudo sem precisar ligar para ninguém.',
        '. Maintenance is logged with photos. You track everything without calling anyone.'],
      // O inglês do Aura promete "Mobile app" aqui, e o português não: vale o português
      ['housekeeping.nota', 'O sistema gera o resumo de quartos que devem ser limpos.', 'The system generates the summary of rooms to be cleaned.'],

      ['revenue.tarja', 'Revenue management', 'Revenue management'],
      ['revenue.titulo', 'O preço certo, na hora certa.', 'The right price, at the right time.'],
      ['revenue.texto1', 'Regras de precificação baseadas em', 'Pricing rules based on'],
      ['revenue.destaque', 'sazonalidade, antecedência e ocupação', 'seasonality, lead time and occupancy'],
      ['revenue.texto2', '. Sem precisar monitorar manualmente.', '. No manual monitoring needed.'],
      ['revenue.itens.0', 'Tarifas dinâmicas', 'Dynamic rates'],
      ['revenue.itens.1', 'Regras automáticas', 'Automated rules'],
      ['revenue.itens.2', 'Calendário visual', 'Visual calendar'],

      // IMAGEM que muda com o idioma. O sistema só existe em português: a tela em
      // inglês é uma reprodução traduzida da tela real (scripts/marca/tela-em-ingles.cjs).
      // Vale para o src e para o srcset do <img>, escritos aqui como estão no index.html;
      // o gerador troca cada endereço de assets/ pelo do site
      ['telas.financeiro', 'assets/telas/financeiro-720.webp', 'assets/telas/financeiro-en-720.webp'],
      ['telas.financeiroTamanhos',
        'assets/telas/financeiro-720.webp 720w, assets/telas/financeiro-1200.webp 1200w',
        'assets/telas/financeiro-en-720.webp 720w, assets/telas/financeiro-en-1200.webp 1200w'],

      // As artes ao lado de cada frente: a tela do financeiro e os três desenhos
      ...exemplos('artes', [
        // A tela real do financeiro (no inglês, a reprodução traduzida dela)
        ['Financeiro', 'Finance'],
        ['Tela real do sistema', 'System screen, translated'],
        ['Tela do financeiro: fluxo de caixa dos próximos 12 meses, com o realizado e o previsto por mês',
          'Finance screen: cash flow for the next 12 months, with actual and forecast amounts per month'],
        // As mensagens, na ordem da estadia
        ['Mensagens automáticas', 'Automated messages'], ['Ativas', 'Active'],
        'Ana P.', ['Chalé 02 · 12 a 14 de março', 'Chalet 02 · March 12 to 14'],
        ['Reserva confirmada', 'Booking confirmed'], ['Enviada', 'Sent'], ['Na hora da reserva', 'At the time of booking'],
        ['Lembrete de check-in', 'Check-in reminder'], ['1 dia antes', '1 day before'],
        ['Instruções de acesso', 'Access instructions'], ['No dia da chegada', 'On arrival day'],
        ['Pesquisa pós-estadia', 'Post-stay survey'], ['1 dia depois da saída', '1 day after check-out'],
        // O resumo de limpeza e o chamado de manutenção
        'Housekeeping', ['Hoje', 'Today'],
        ['Resumo de limpeza', 'Cleaning summary'], ['4 unidades', '4 units'],
        ['Chalé 01', 'Chalet 01'], ['Pronto', 'Ready'],
        ['Chalé 02', 'Chalet 02'], ['Em limpeza', 'Being cleaned'],
        ['Suíte Jardim', 'Garden Suite'], ['A limpar', 'To clean'],
        ['Cabana 03', 'Cabin 03'],
        ['Manutenção · Chalé 02', 'Maintenance · Chalet 02'], ['Torneira pingando', 'Dripping faucet'],
        ['Registrado com foto', 'Logged with photo'], ['Aberto', 'Open'],
        // O calendário de tarifas
        ['Tarifas', 'Rates'], ['Regras ativas', 'Active rules'],
        ['Julho', 'July'], ['Diária base R$ 400', 'Base rate R$ 400'],
        ['Fim de semana', 'Weekend'], '+20%',
        ['Baixa ocupação', 'Low occupancy'], '−10%',
        ['seg', 'Mon'], ['ter', 'Tue'], ['qua', 'Wed'], ['qui', 'Thu'], ['sex', 'Fri'], ['sáb', 'Sat'], ['dom', 'Sun'],
      ]),
    ],
  },

  Reservas: {
    secao: 'reservas',
    textos: [
      ['tarja', 'Reservas diretas', 'Direct bookings'],
      // O site do Aura em inglês diz 18%. A conta é de 15% (R$ 75 em R$ 500), nos dois idiomas
      ['titulo', 'Cada reserva pelo Booking custa, em média,', 'Every Booking.com reservation costs, on average,'],
      ['grifo', '15% de comissão.', '15% in commission.'],
      ['frase', 'Com o site próprio da Homio Stay, essa margem fica com você.', 'With your own Homio Stay website, that margin stays with you.'],

      // A conta. Os valores são os de uma diária de R$ 500; com JavaScript, o
      // interface/conta.js reescreve os quatro quando o visitante muda a diária
      ['conta.pergunta', 'O que acontece com uma diária de', 'What happens with a nightly rate of'],
      ['conta.diaria', 'R$ 500', 'R$ 500'],
      ['conta.rotulo', 'Mude o valor da diária', 'Change the nightly rate'],
      ['conta.ota', 'Via OTA', 'Via OTA'],
      ['conta.otaPorExtenso', 'agência de viagem online', 'online travel agency'],
      ['conta.paraVoce', 'Para você', 'For you'],
      ['conta.voce', 'R$ 425', 'R$ 425'],
      ['conta.paraOta', 'Para a OTA', 'For the OTA'],
      ['conta.comissao', 'R$ 75', 'R$ 75'],
      ['conta.taxa', '(15%)', '(15%)'],
      ['conta.direta', 'Via site próprio', 'Via your own site'],
      ['conta.fecho', 'É mais vantajoso ter o seu próprio site.', 'Having your own website pays off.'],
      ['conta.link', 'Site próprio personalizado incluso no plano Max', 'Custom website included in the Max plan'],

      ['extranet.tarja', 'Extranet do proprietário', 'Owner portal'],
      ['extranet.titulo', 'Seu investidor acompanha tudo em tempo real.', 'Your investor stays informed in real time.'],
      ['extranet.texto',
        'Relatórios de ocupação, receitas, repasses e desempenho, acessíveis para o proprietário sem depender de você montar relatório nenhum.',
        'Occupancy reports, revenue, payouts and performance, accessible to the owner without you preparing a single report.'],
      ['extranet.itens.0', 'Acesso restrito', 'Restricted access'],
      ['extranet.itens.1', 'Personalizado por propriedade', 'Per-property view'],
      ['extranet.itens.2', 'Mobile', 'Mobile'],

      // O número conta do zero ao aparecer (interface/revelar.js), em cada idioma do seu jeito
      ['canais.numero', '+40', '40+'],
      ['canais.titulo', 'Channel manager integrado', 'Integrated channel manager'],
      ['canais.texto',
        'Sincronização bidirecional com Airbnb, Booking, Expedia e mais 40 canais, via Channex. Módulo adicional de R$ 97 por mês, nos planos Core e Max.',
        'Two-way sync with Airbnb, Booking, Expedia and 40+ channels, via Channex. An add-on module at R$ 97 per month, on the Core and Max plans.'],
      ['prazo.numero', '48 h', '48 h'],
      ['prazo.titulo', 'Operando em 48 horas', 'Up and running in 48 hours'],
      ['prazo.texto',
        'Com o onboarding assistido, a maioria das hospedagens está operando em 48 horas. Sem onboarding, o setup básico leva menos de 2 horas.',
        'With assisted onboarding, most properties are operating within 48 hours. Without onboarding, basic setup takes less than 2 hours.'],
      ['site.titulo', 'Site próprio com motor de reservas', 'Your own website with a booking engine'],
      ['site.texto',
        'Motor de reservas integrado ao calendário, SEO nativo, domínio personalizado e layout responsivo.',
        'A booking engine integrated with the calendar, native SEO, custom domain and a responsive layout.'],
      ['migracao.titulo', 'Migração feita por nós', 'Migration handled by us'],
      ['migracao.texto',
        'O onboarding inclui a importação do histórico de reservas, dos hóspedes e das configurações do sistema atual.',
        'Onboarding includes importing the booking history, guests and settings from your current system.'],
      ['suporte.titulo', 'Suporte em todos os planos', 'Support on every plan'],
      ['suporte.texto',
        'Chat e email em horário comercial para todos os planos. Suporte prioritário via WhatsApp para Core e Max.',
        'Chat and email during business hours for all plans. Priority WhatsApp support for Core and Max.'],
      ['contrato.titulo', 'Sem contrato de fidelidade', 'No lock\u2011in contract'],
      ['contrato.texto',
        'Você contrata mês a mês e pode cancelar a qualquer momento, sem multa.',
        'Month-to-month subscription, cancel anytime, no penalties.'],

      // O desenho da extranet e os sinais dos seis cartões
      ...exemplos('artes', [
        // O que o investidor vê na extranet
        ['Chalé 02', 'Chalet 02'], ['Atualizado agora', 'Updated just now'],
        '80%', ['Ocupação', 'Occupancy'], ['24 de 30 noites', '24 of 30 nights'],
        ['Receita', 'Revenue'], ['R$ 12.000', 'R$ 12,000'],
        ['Repasse', 'Payout'], ['R$ 9.600', 'R$ 9,600'], ['Pago', 'Paid'],
        // O sinal do site próprio
        ['Reservar', 'Book'],
      ]),
    ],
  },

  Depoimento: {
    secao: 'depoimento',
    textos: [
      ['tarja', 'O problema', 'The problem'],
      ['titulo1', 'Gerir uma hospedagem no improviso cansa.', 'Running a property on improvisation is exhausting.'],
      ['titulo2', 'E todo mundo sabe que não precisa ser', 'And everyone knows it doesn’t have to be'],
      ['grifo', 'assim.', 'this way.'],
      // A legenda de cima dos pares: o que é cada lado
      ['legenda.antes', 'No improviso', 'Improvising'],
      ['legenda.depois', 'Com a Homio Stay', 'With Homio Stay'],

      // As cinco situações, como o Aura as escreve
      ['dores.0',
        'Você ainda fecha o mês numa planilha que você mesmo não confia mais.',
        'You still close the month on a spreadsheet you no longer trust.'],
      ['dores.1',
        'O hóspede pergunta disponibilidade pelo Instagram enquanto você está no meio do checkout de outro.',
        'A guest asks about availability on Instagram while you’re mid-checkout with another.'],
      ['dores.2',
        'Você sabe que tem uma reserva duplicada em algum lugar. Ainda não sabe qual.',
        'You know there’s a double-booking somewhere. You just don’t know which one yet.'],
      ['dores.3',
        'Seu sócio pergunta como foi o mês e você precisa de duas horas para montar a resposta.',
        'Your partner asks how the month went and you need two hours to put together an answer.'],
      ['dores.4',
        'A equipe de limpeza precisa limpar dois quartos, mas você não sabe se já foi concluído ou não.',
        'The cleaning team needs to clean two rooms, but you don’t know if it’s been done yet.'],

      // A solução de cada situação: o nome da ferramenta e uma frase. O português é o
      // do Aura, encurtado (as mesmas afirmações da Plataforma, das Reservas e das
      // fichas); o inglês segue o que o Aura publica para essas frases
      ['saidas.0.tarja', 'Gestão financeira', 'Financial management'],
      ['saidas.0.texto', 'Receitas, despesas e repasses para proprietários em um só lugar.', 'Revenue, expenses and owner payouts in one place.'],
      ['saidas.0.destaque', 'Sem planilha paralela.', 'No parallel spreadsheet.'],
      ['saidas.1.tarja', 'Respostas automáticas com IA', 'AI-powered auto-replies'],
      ['saidas.1.texto1', 'As mensagens dos hóspedes são', 'Guest messages are'],
      ['saidas.1.destaque', 'respondidas de forma automática', 'answered automatically'],
      ['saidas.1.texto2', ', e o motor de reservas do site é integrado ao calendário.', ', and the website’s booking engine is integrated with the calendar.'],
      ['saidas.2.tarja', 'Calendário e channel manager', 'Calendar and channel manager'],
      ['saidas.2.texto1', 'A ocupação de todas as unidades em um calendário. Com o channel manager,', 'Occupancy for every unit on one calendar. With the channel manager,'],
      ['saidas.2.destaque', 'sincronização bidirecional', 'two-way sync'],
      ['saidas.2.texto2', 'com Airbnb, Booking, Expedia e mais 40 canais.', 'with Airbnb, Booking, Expedia and 40+ channels.'],
      ['saidas.3.tarja', 'Extranet do proprietário', 'Owner portal'],
      ['saidas.3.texto1', 'Ocupação, receitas e repasses', 'Occupancy, revenue and payouts'],
      ['saidas.3.destaque', 'em tempo real', 'in real time'],
      ['saidas.3.texto2', ', sem depender de você montar relatório nenhum.', ', without you preparing a single report.'],
      ['saidas.4.tarja', 'Housekeeping e manutenção', 'Housekeeping & maintenance'],
      ['saidas.4.texto1', 'O sistema gera o resumo de quartos que devem ser limpos.', 'The system generates the summary of rooms to be cleaned.'],
      ['saidas.4.destaque', 'Você acompanha tudo', 'You track everything'],
      ['saidas.4.texto2', 'sem precisar ligar para ninguém.', 'without calling anyone.'],
      ['fecho1', 'Cada uma dessas situações custa tempo, dinheiro e energia.', 'Every one of these situations costs time, money and energy.'],
      ['fecho2', 'A Homio Stay foi desenvolvida por quem opera na prática.', 'Homio Stay was built by people who operate in practice.'],

      // As falas são as publicadas pelo Aura, nos dois idiomas, palavra por palavra
      // (só o travessão do inglês virou vírgula). Dizem "Aura", o nome da época
      ['mudou', 'O que muda quando a operação tem sistema', 'What changes when operations have a system'],
      ['depoimentos.0.fala',
        'Antes da Aura, eu dependia de planilha, WhatsApp e memória para gerir tudo. Hoje o sistema cuida da operação e eu cuido da experiência dos hóspedes, que é o que realmente importa para um negócio como o nosso.',
        'Before Aura, I relied on spreadsheets, WhatsApp and memory to manage everything. Today the system handles operations and I focus on the guest experience, which is what truly matters for a business like ours.'],
      ['depoimentos.0.inicial', 'F', 'F'],
      ['depoimentos.0.nome', 'Fabrício Decuzzi', 'Fabrício Decuzzi'],
      ['depoimentos.0.cargo', 'Proprietário', 'Owner'],
      ['depoimentos.0.empresa', 'The Barn, em Santa Teresa, ES', 'The Barn, in Santa Teresa, ES'],
      ['depoimentos.1.fala',
        'Como investidor, eu precisava de visibilidade sem depender de relatório manual toda semana. A extranet da Aura me dá acesso em tempo real para ver ocupação, receita e repasses, de qualquer lugar, em qualquer hora.',
        'As an investor, I needed visibility without relying on a manual report every week. Aura’s owner portal gives me real-time access to see occupancy, revenue and payouts, from anywhere, at any time.'],
      ['depoimentos.1.inicial', 'E', 'E'],
      ['depoimentos.1.nome', 'Eduardo Marianelli', 'Eduardo Marianelli'],
      ['depoimentos.1.cargo', 'Investidor', 'Investor'],
      ['depoimentos.1.empresa', 'Cabana Horizon, em Santa Teresa, ES', 'Cabana Horizon, in Santa Teresa, ES'],
      ['depoimentos.2.fala',
        'Gerenciar uma hospedagem envolve dezenas de detalhes simultâneos. A Aura centralizou tudo, reservas, financeiro, resumo de tarefas, em uma única tela. Minha operação ficou mais profissional e meu dia mais produtivo.',
        'Managing a hospitality property involves dozens of simultaneous details. Aura centralized everything, bookings, finances, task summaries, on a single screen. My operation became more professional and my day more productive.'],
      ['depoimentos.2.inicial', 'J', 'J'],
      ['depoimentos.2.nome', 'Julio Lira', 'Julio Lira'],
      ['depoimentos.2.cargo', 'Gerente', 'Manager'],
      ['depoimentos.2.empresa', 'Cabin Folk, em Pedra Azul, ES', 'Cabin Folk, in Pedra Azul, ES'],
      ['nota', 'Aura for Stay é o nome anterior da Homio Stay. O sistema é o mesmo.', 'Aura for Stay is the former name of Homio Stay. The system is the same.'],
    ],
  },

  ParaQuem: {
    secao: 'paraQuem',
    textos: [
      ['tarja', 'Para quem é', 'Who it’s for'],
      ['titulo', 'Feita para quem opera hospedagem com', 'Built for those who run hospitality'],
      ['grifo', 'seriedade.', 'seriously.'],
      ['perfis.0.quando', 'Opera a hospedagem sozinho', 'Operates the property alone'],
      ['perfis.0.titulo', 'Dono e gestor', 'Owner and Manager'],
      ['perfis.0.texto',
        'Você cuida de tudo: reservas, financeiro, comunicação com hóspedes, limpeza. A Homio Stay automatiza o que pode ser automatizado para você focar no que realmente importa.',
        'You handle everything: reservations, finances, guest communication, housekeeping. Homio Stay automates what can be automated so you can focus on what truly matters.'],
      ['perfis.1.quando', 'Administra imóveis de terceiros', 'Manages third-party properties'],
      ['perfis.1.titulo', 'Property manager ou administradora', 'Property Manager or Management Company'],
      ['perfis.1.texto',
        'Você precisa de transparência para o proprietário e eficiência na operação. A extranet da Homio Stay dá ao investidor visibilidade sem depender de você.',
        'You need transparency for the owner and efficiency in operations. Homio Stay’s owner portal gives investors visibility without depending on you.'],
      ['perfis.2.quando', 'Tem mais de uma propriedade', 'Has more than one property'],
      ['perfis.2.titulo', 'Rede de pousadas ou portfólio de temporada', 'Group of Properties or Vacation Rental Portfolio'],
      ['perfis.2.texto',
        'Calendários, finanças e equipes de múltiplas propriedades em uma única tela. Escalável sem aumentar sua equipe administrativa.',
        'Calendars, finances and teams from multiple properties on a single screen. Scalable without growing your admin team.'],
      ['fecho', 'Se tem hóspede, a Homio Stay é para você.', 'If you have guests, Homio Stay is for you.'],
      // "Pousadas" fica em português no inglês do Aura
      ['tipos.0', 'Pousadas', 'Pousadas'],
      ['tipos.1', 'Chalés', 'Chalets'],
      ['tipos.2', 'Glamping', 'Glamping'],
      ['tipos.3', 'Hotéis boutique', 'Boutique hotels'],
      ['tipos.4', 'Cabines', 'Cabins'],
      ['tipos.5', 'Aluguel por temporada', 'Vacation rentals'],
    ],
  },

  Ferramentas: {
    secao: 'ferramentas',
    textos: [
      ['tarja', 'Ferramentas', 'Features'],
      ['titulo', 'O que a Homio Stay põe na sua', 'What Homio Stay brings to your'],
      ['grifo', 'operação', 'operation'],
      ['rotulo', 'Ferramentas da Homio Stay', 'Homio Stay features'],
      ['setas.rotulo', 'Passar as ferramentas', 'Browse the features'],
      ['setas.anterior', 'Ferramenta anterior', 'Previous feature'],
      ['setas.proxima', 'Próxima ferramenta', 'Next feature'],

      // A etiqueta de baixo de cada ficha: em qual plano a ferramenta entra
      ['plano', 'Plano', 'Plan'],
      ['adicional', 'Adicional', 'Add-on'],
      ['start', 'Start', 'Start'],
      ['core', 'Core', 'Core'],
      ['max', 'Max', 'Max'],
      ['coreEMax', 'Core e Max', 'Core and Max'],

      ['fichas.0.titulo', 'Calendário multi-visualização', 'Multi-view calendar'],
      ['fichas.0.texto', 'A ocupação de todas as unidades em um calendário, com mais de uma forma de ver.', 'The occupancy of every unit on one calendar, with more than one way to view it.'],
      ['fichas.1.titulo', 'Gestão de unidades', 'Unit management'],
      ['fichas.1.texto', 'Quartos, chalés e cabines cadastrados em um só lugar.', 'Rooms, chalets and cabins registered in one place.'],
      ['fichas.2.titulo', 'Hóspedes e histórico de estadias', 'Guests and stay history'],
      ['fichas.2.texto', 'Quem já se hospedou com você e todas as estadias de cada um.', 'Everyone who has stayed with you, and every stay each of them has had.'],
      ['fichas.3.titulo', 'Produtos e serviços', 'Products and services'],
      ['fichas.3.texto', 'O que a hospedagem vende além da diária, com agenda e catálogo.', 'What the property sells beyond the nightly rate, with a schedule and a catalog.'],
      ['fichas.4.titulo', 'Gestão financeira', 'Financial management'],
      ['fichas.4.texto', 'Receitas e previsibilidade de caixa, sem planilha paralela.', 'Revenue and cash flow forecasting, with no parallel spreadsheet.'],
      ['fichas.5.titulo', 'Housekeeping e manutenção', 'Housekeeping & maintenance'],
      ['fichas.5.texto', 'O resumo dos quartos que devem ser limpos e a manutenção registrada com foto.', 'The summary of rooms to be cleaned, and maintenance logged with photos.'],
      ['fichas.6.titulo', 'Várias propriedades em uma tela', 'Multiple properties on one screen'],
      ['fichas.6.texto', 'Calendários, equipes e finanças de múltiplas propriedades em uma tela única.', 'Calendars, teams and finances for multiple properties on a single screen.'],
      ['fichas.7.titulo', 'Extranet do proprietário', 'Owner portal'],
      ['fichas.7.texto', 'O investidor vê ocupação, receita e repasses em tempo real, de qualquer lugar.', 'The investor sees occupancy, revenue and payouts in real time, from anywhere.'],
      ['fichas.8.titulo', 'Channel manager', 'Channel manager'],
      ['fichas.8.texto', 'Airbnb, Booking, Expedia e mais 40 canais sincronizados automaticamente.', 'Airbnb, Booking, Expedia and 40+ channels synced automatically.'],
      ['fichas.9.titulo', 'Site com motor de reservas', 'Website with a booking engine'],
      ['fichas.9.texto', 'Reservas diretas no seu domínio, sem comissão de OTA.', 'Direct bookings on your own domain, with no OTA commission.'],
      ['fichas.10.titulo', 'Comunicação automatizada', 'Automated communication'],
      ['fichas.10.texto', 'Confirmação de reserva, lembrete de check-in e pesquisa pós-estadia, no momento certo.', 'Booking confirmation, check-in reminder and post-stay survey, at the right time.'],
      ['fichas.11.titulo', 'Respostas automáticas com IA', 'AI-powered auto-replies'],
      ['fichas.11.texto', 'As mensagens dos hóspedes respondidas de forma automática.', 'Guest messages answered automatically.'],

      // desenhos.0, desenhos.1...: na ordem em que aparecem, da primeira ficha à última
      ...ROTULOS_DAS_FICHAS.map(([pt, en], i) => [`desenhos.${i}`, pt, en]),
    ],
  },

  Planos: {
    secao: 'planos',
    textos: [
      ['tarja', 'Planos e preços', 'Plans & pricing'],
      ['titulo', 'Sem letras miúdas. Sem surpresa na', 'No fine print. No billing'],
      ['grifo', 'fatura.', 'surprises.'],
      ['intro',
        'Escolha o plano que faz sentido para o momento da sua hospedagem. Você pode mudar de plano a qualquer momento.',
        'Choose the plan that fits where your property is right now. Switch anytime.'],

      // Iguais nos três planos. O preço fica em reais nos dois idiomas
      ['moeda', 'R$', 'R$'],
      ['ciclo', 'por mês', 'per month'],
      ['inclui', 'Incluído:', 'Included:'],
      ['noCheckout', ', no checkout, em outra aba', ', at checkout, in another tab'],
      ['selo', 'Mais escolhido', 'Most popular'],
      ['canais', 'Channel manager: Airbnb, Booking e outros canais', 'Channel manager: Airbnb, Booking & more'],
      ['canaisPreco', '+ R$ 97', '+ R$ 97'],

      ['start.nome', 'Start', 'Start'],
      ['start.para',
        'Para quem está saindo do improviso e precisa de um sistema completo, sem complexidade.',
        'For those moving away from improvisation and needing a complete system, without complexity.'],
      ['start.anual', 'R$ 1.570 por ano,', 'R$ 1,570 per year,'],
      ['start.economia', 'economia de R$ 194', 'save R$ 194'],
      ['start.botao', 'Começar com Start', 'Start with Start'],
      ['start.itens.0', 'PMS completo', 'Full PMS'],
      ['start.itens.1', 'Calendário multi-visualização', 'Multi-view calendar'],
      ['start.itens.2', 'Gestão de unidades', 'Unit management'],
      ['start.itens.3', 'Gestão de hóspedes e histórico de estadias', 'Guest management & stay history'],
      ['start.itens.4', 'Gestão de produtos e serviços', 'Products & services management'],
      ['start.itens.5', 'Gestão financeira: receitas e previsibilidade', 'Financial management: revenue & forecasting'],
      ['start.itens.6', 'Gestão de housekeeping e manutenção', 'Housekeeping & maintenance'],

      ['core.nome', 'Core', 'Core'],
      ['core.para',
        'Para quem já tem volume e quer multipropriedade e visibilidade total para o proprietário.',
        'For properties with volume who want multi-property management and full owner visibility.'],
      ['core.anual', 'R$ 2.670 por ano,', 'R$ 2,670 per year,'],
      ['core.economia', 'economia de R$ 294', 'save R$ 294'],
      ['core.botao', 'Começar com Core', 'Start with Core'],
      ['core.itens.0', 'Tudo do plano Start', 'Everything in Start'],
      ['core.itens.1', 'Administração de diferentes propriedades', 'Multi-property management'],
      ['core.itens.2', 'Extranet do proprietário e investidores', 'Owner & investor portal'],

      ['max.nome', 'Max', 'Max'],
      ['max.para',
        'Para quem quer reservas diretas sem comissão de OTA e gestão completa do portfólio.',
        'For those who want commission-free direct bookings and complete portfolio management.'],
      ['max.anual', 'R$ 4.370 por ano,', 'R$ 4,370 per year,'],
      ['max.economia', 'economia de R$ 394', 'save R$ 394'],
      ['max.botao', 'Começar com Max', 'Start with Max'],
      ['max.itens.0', 'Tudo do plano Core', 'Everything in Core'],
      ['max.itens.1', 'Site personalizado integrado ao PMS', 'Custom website integrated with PMS'],
      ['max.itens.2', 'Motor de reservas diretas no site', 'Direct booking engine on your site'],
      ['max.itens.3', 'Implantação de domínio existente', 'Existing domain setup'],
      ['max.itens.4', 'Comunicação automatizada com hóspedes', 'Automated guest communication'],
      ['max.itens.5', 'Respostas automáticas com IA', 'AI-powered auto-replies'],

      ['onboarding.titulo', 'Onboarding assistido', 'Assisted onboarding'],
      ['onboarding.taxa', 'taxa única, opcional', 'one-time fee, optional'],
      ['onboarding.texto',
        'Configuração completa com suporte dedicado. Inclui importação de dados, configuração de canais e treinamento da equipe.',
        'Full setup with dedicated support. Includes data migration, channel configuration and team training.'],
      ['onboarding.preco', 'R$ 197', 'R$ 197'],
      // "No credit card required to start", do inglês do Aura, não entra: o checkout cobra na hora
      ['nota1', 'Sem contrato de fidelidade. Cancele quando quiser.', 'No lock\u2011in contract. Cancel anytime.'],
      ['nota2',
        'A contratação acontece no checkout do Aura for Stay, o nome anterior da Homio Stay.',
        'Sign-up happens at the Aura for Stay checkout, the former name of Homio Stay.'],
    ],
  },

  Duvidas: {
    secao: 'duvidas',
    textos: [
      ['titulo', 'Dúvidas antes de', 'Questions before you'],
      ['grifo', 'começar', 'start'],
      ['perguntas.0.p', 'Quanto tempo leva para estar funcionando?', 'How long does it take to get up and running?'],
      ['perguntas.0.r',
        'Com o onboarding assistido, a maioria das hospedagens está operando em 48 horas. Sem onboarding, o setup básico leva menos de 2 horas.',
        'With assisted onboarding, most properties are operating within 48 hours. Without onboarding, basic setup takes less than 2 hours.'],
      ['perguntas.1.p', 'Preciso migrar dados do sistema atual?', 'Do I need to migrate data from my current system?'],
      ['perguntas.1.r',
        'Sim, e nós fazemos isso por você. O onboarding inclui importação de histórico de reservas, hóspedes e configurações.',
        'Yes, and we handle that for you. Onboarding includes importing booking history, guests and configurations.'],
      ['perguntas.2.p', 'O channel manager é o mesmo sistema ou um serviço separado?', 'Is the channel manager part of the same system or a separate service?'],
      ['perguntas.2.r',
        'É um módulo adicional integrado ao PMS via Channex. R$ 97 por mês para sincronização bidirecional com Airbnb, Booking, Expedia e mais 40 canais.',
        'It’s an additional module integrated into the PMS via Channex. R$ 97 per month for two-way sync with Airbnb, Booking, Expedia and 40+ channels.'],
      ['perguntas.3.p', 'Posso gerenciar mais de uma propriedade?', 'Can I manage more than one property?'],
      ['perguntas.3.r',
        'Sim, a partir do plano Core. Calendários, equipes e finanças de múltiplas propriedades em uma tela única.',
        'Yes, starting from the Core plan. Calendars, teams and finances for multiple properties on a single screen.'],
      ['perguntas.4.p', 'Existe fidelidade ou contrato mínimo?', 'Is there a minimum contract or lock\u2011in period?'],
      ['perguntas.4.r',
        'Não. Você contrata mês a mês e pode cancelar a qualquer momento, sem multa.',
        'No. Month-to-month subscription, cancel anytime, no penalties.'],
      ['perguntas.5.p', 'O site próprio substitui meu site atual?', 'Does the own website replace my current site?'],
      ['perguntas.5.r',
        'Sim. O site incluso no Max tem motor de reservas integrado ao calendário, SEO nativo, domínio personalizado e layout responsivo.',
        'Yes. The website included in Max has a booking engine integrated with the calendar, native SEO, custom domain and a responsive layout.'],
      ['perguntas.6.p', 'Como funciona o suporte?', 'How does support work?'],
      ['perguntas.6.r',
        'Chat e email em horário comercial para todos os planos. Suporte prioritário via WhatsApp para Core e Max.',
        'Chat and email during business hours for all plans. Priority WhatsApp support for Core and Max.'],
      ['perguntas.7.p', 'E se eu já uso Airbnb e Booking, vale mudar?', 'I already use Airbnb and Booking. Is it worth switching?'],
      ['perguntas.7.r',
        'Você não precisa sair dos canais. O channel manager sincroniza tudo automaticamente. A diferença é que você passa a ter também reservas diretas, sem comissão.',
        'You don’t have to leave those channels. The channel manager syncs everything automatically. The difference is that you also get direct bookings, commission-free.'],
    ],
  },

  Agendar: {
    secao: 'agendar',
    textos: [
      // "70%" é do site do Aura, que não diz de onde vem o número (site-novo/LEIA-ME.md)
      ['titulo1', 'Cerca de 70% das hospedagens ainda operam sem sistema.', 'Around 70% of properties still run without a system.'],
      ['titulo2', 'A sua não precisa ser uma delas.', 'Yours doesn’t have to be one of them.'],
      ['botao', 'Agendar demonstração', 'Book a demo'],
      ['botaoPlanos', 'Conhecer os planos', 'See the plans'],
      ['como',
        'Prefere falar antes de decidir? Nossa equipe responde em até 24 horas, sem script de vendas, com foco em te apresentar o sistema e suas vantagens.',
        'Prefer to talk before deciding? Our team replies within 24 hours, with no sales scripts, focused on walking you through the system and its advantages.'],
      // O número é o da equipe do produto. A mensagem que já vem escrita muda com o idioma
      ['whatsapp.endereco',
        'https://wa.me/5527997274747?text=Ol%C3%A1!%20Quero%20conhecer%20a%20Homio%20Stay.',
        'https://wa.me/5527997274747?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20Homio%20Stay.'],
      ['whatsapp.texto', 'Falar com a equipe', 'Talk to us'],
      ['whatsapp.leitor', 'pelo WhatsApp, em outra aba', 'on WhatsApp, in another tab'],
    ],
  },

  VoltarAoTopo: {
    secao: 'voltar',
    textos: [['rotulo', 'Voltar ao topo', 'Back to top']],
  },
};
