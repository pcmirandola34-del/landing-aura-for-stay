# Referências de mercado: o que se aprendeu e o que não se copiou (23/12/2026)

O usuário pediu para olhar páginas que dão certo como **exemplo de projeto**, sem copiar
nenhuma. Foram lidas as páginas iniciais (e, quando havia, as de preço) de doze sistemas
de hospedagem: Cloudbeds, Mews, Guesty, Hostaway, Smoobu, Hospedin, Stays.net, Omnibees,
HQBeds, Hostfully, Beds24 e Apaleo. Lodgify e Little Hotelier recusaram o acesso.

**Limite da leitura:** foi do texto e da marcação de cada página, não da tela pronta.
Cores, espaçamentos e animações dos outros não foram vistos, e por isso mesmo não foram
usados. O que se tirou foi estrutura.

## O que se repete nos doze e entrou aqui

| Padrão | Quem faz | Como ficou na Homio Stay |
|---|---|---|
| Dois botões no topo: um de decisão, um de exploração | Cloudbeds, Mews, Hostaway, HQBeds, Beds24, Stays, Omnibees | "Conhecer os planos" e "Ver como funciona" |
| Calendário como imagem principal | Smoobu, Beds24, Stays | o mapa de reservas do topo, em CSS, sem imagem |
| Preço ou "a partir de" já na primeira tela | Beds24, Smoobu, Hospedin | saiu em 24/12/2026, a pedido do dono do projeto: o preço aparece nos planos |
| Planos cumulativos, com um em destaque | Stays, Smoobu, Cloudbeds | "Tudo do plano Start", "Tudo do plano Core"; Core em destaque |
| Segmentar por tipo de hospedagem | Smoobu, Beds24, HQBeds, Apaleo, Hospedin | a seção "Para quem" |
| Site próprio vendido como reserva sem comissão | Stays, Cloudbeds, Omnibees | a conta da comissão, com a diária que o visitante escolhe |
| Dúvidas antes da chamada final | Cloudbeds, Mews, Smoobu, HQBeds, Apaleo, Stays, Hospedin | dúvidas na oitava seção, agendar na nona |
| Depoimento com nome, cargo e empresa | Cloudbeds, Apaleo, Stays, Guesty | os três do Aura, completos |

## O que os outros fazem e a página evita

- **Esconder o preço** (Cloudbeds, Hostaway, HQBeds, Omnibees). O Nielsen Norman Group
  aponta preço como a informação mais procurada em compra entre empresas. Preço à vista
  é vantagem da Homio Stay.
- **Taxa por reserva em letra pequena** (Stays, Smoobu). Aqui a página diz o contrário
  com clareza: mensalidade fixa, sem fidelidade.
- **Número que depende de JavaScript** (a Omnibees mostra "+0" sem ele). Aqui o valor
  final está escrito no HTML.
- **GIF pesado no topo** (Smoobu). Aqui o topo é HTML e CSS.
- **Superlativo e "IA" em todo título** (Guesty, Hostaway). Fora do tom pedido.
- **Dezenove seções** (Stays). Aqui são nove.
- **Faixa promocional e janela por cima da página** (Hostfully). Não há nenhuma.

## O que os artigos recomendam e virou regra

- web.dev: animar só `transform` e `opacity`; reservar o espaço do que ainda vai chegar,
  para a página não saltar.
- Nielsen Norman Group: movimento curto, discreto e ligado a uma ação de quem usa;
  calculadora com poucos controles. A conta da comissão tem um controle só.
- Smashing Magazine (páginas de preço): planos em ordem crescente, um recomendado,
  empilhados no celular sem rolagem lateral.

## O que foi recomendado e ficou de fora, com motivo

- **Faixa de selos dos canais** abaixo do topo: não há autorização de uso das marcas de
  Airbnb, Booking e Expedia. Os nomes aparecem como texto.
- **"Agendar demonstração" como botão principal do topo**: o Aura vende direto, com
  preço à vista; o topo leva aos planos e a demonstração fecha a página.
- **Tabela comparativa completa dos planos**: as listas dos cartões já dizem o que cada
  um inclui, e o carrossel mostra as doze ferramentas com o plano de cada uma.

## Endereços lidos

cloudbeds.com (e /pricing), mews.com/en, guesty.com, hostaway.com (e /pricing),
smoobu.com/en (e /pricing), hospedin.com, stays.net (e /precos), omnibees.com,
hqbeds.com.br, hostfully.com, beds24.com, apaleo.com;
nngroup.com/articles/show-price, nngroup.com/articles/animation-purpose-ux,
unbounce.com/landing-page-articles/landing-page-best-practices,
smashingmagazine.com/2022/07/designing-better-pricing-page,
web.dev/articles/animations-guide, web.dev/articles/prefers-reduced-motion,
web.dev/articles/optimize-cls.
