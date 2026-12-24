# A landing da Homio Stay (23/12/2026)

## O que é

O Aura for Stay (auraforstay.com.br), sistema de gestão para pousadas e aluguel por
temporada, passa a se chamar **Homio Stay** e ganha uma landing dentro do site da Homio,
como o Homio Stones já tem. Esta página é o cruzamento das duas coisas: o **conteúdo é do
Aura** (textos, preços, perguntas, depoimentos) e a **forma é da Homio** (cabeçalho,
tipografia, cores, sistema de interface).

O pedido do usuário, em resumo: seguir o roteiro do Homio Stones na estrutura e nunca no
conteúdo; dados reais; página rápida e fluida; "o mais rápido e menos apelativo"; um
pouco de física em JavaScript; usar sites que dão certo como exemplo de projeto, sem
copiar nenhum.

## O roteiro

| # | Âncora | O que tem | De onde vem no Aura |
|---|---|---|---|
| 1 | `#topo` | Título, dois botões, preço de entrada e o mapa de reservas | hero |
| 2 | `#plataforma` | Quatro frentes: financeiro, comunicação, housekeeping, tarifas | "Funcionalidades" |
| 3 | `#reservas` | A conta da comissão, extranet do proprietário e seis cartões | "Reservas diretas" e dúvidas |
| 4 | `#depoimento` | As cinco situações do improviso, cada uma ao lado da ferramenta que a resolve, e os três depoimentos ([desde 24/12/2026](problema-e-solucao.md)) | "O problema" e "Depoimentos" |
| 5 | `#para-quem` | Três perfis e os tipos de hospedagem | "Para quem" |
| 6 | `#resultados` | Carrossel com as doze ferramentas dos planos | listas "Incluído" dos planos |
| 7 | `#planos` | Start, Core e Max, onboarding e a nota do checkout | "Planos e preços" |
| 8 | `#duvidas` | As oito perguntas | "Dúvidas" |
| 9 | `#agendar` | Demonstração na agenda da Homio e WhatsApp da equipe | CTA final e contato |

A ordem é a do Homio Stones (topo, produto, diferencial em faixa escura, prova, vitrine,
dúvidas, agendar), com uma seção a mais: **planos com preço**, que o Stones não tem.

## O que muda de nome e o que não muda

- "Aura" vira "Homio Stay" no título, nos textos de seção e nos botões.
- Os depoimentos ficam como foram dados ([por quê](depoimentos-literais.md)).
- Junto dos planos, a página avisa que a contratação acontece no checkout do Aura for
  Stay, o nome anterior da Homio Stay. A nota que havia abaixo dos depoimentos saiu em
  24/12/2026, a pedido do dono do projeto.

## Regras da página

- Sem travessão, sem superlativo, promessa só do que o site do Aura publica
  ([dados e o que ficou de fora](dados-do-aura.md)).
- Rótulo dentro de desenho (nome de chalé, hóspede, valor, data) é exemplo e parece
  exemplo. A lista completa está no [ENTREGA.md](../ENTREGA.md), para aprovação.
- O valor final de toda conta e de todo número que conta já está escrito no HTML; o
  movimento passa por cima. Sem JavaScript e com "reduzir movimento", a página se lê
  inteira e parada.
- Movimento sem fim só em `transform` e `opacity`, pequeno, e parado fora da tela.
- Uma letra de apoio só ([tipografia](tipografia.md)); cores por variável, em
  `tema/tema.css`. Do Aura entram poucos tons (creme, carvão, verde-floresta), só nos
  desenhos que imitam telas do sistema.

## O que foi usado como exemplo

Doze sites de sistemas de hospedagem e alguns artigos de usabilidade
([lista e o que saiu de cada um](referencias-de-mercado.md)). Nenhum layout foi copiado.
