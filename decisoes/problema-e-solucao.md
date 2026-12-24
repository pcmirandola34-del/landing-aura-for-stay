# O problema e a solução, um par por vez (24/12/2026)

**Pedido de revisão**, trazido pelo usuário em 24/12/2026 numa captura de conversa,
sobre a seção "O problema" (`#depoimento`): "essa sessão aqui está confusa", "faz um
problema e uma solução por vez, ao invés de fazer tudo ao mesmo tempo", "vai ficar mais
legível". A estrutura apontada como modelo foi a da seção da Plataforma, e o pedido
deixou liberdade para aplicar o que fizesse sentido.

## Como era e como ficou

**Antes:** duas colunas com a mesma altura. À esquerda, as cinco situações do improviso,
numeradas. À direita, os três depoimentos, com o rótulo "O que muda quando a operação
tem sistema". Quem olhava via oito blocos de texto ao mesmo tempo, e nenhum depoimento
respondia à situação que estava ao lado dele.

**Agora:** cinco pares, um por linha. Em cada par, a situação fica à esquerda, o número
fica no meio, sobre um fio, e a ferramenta que resolve aquela situação fica à direita,
num cartão, com o nome dela e uma frase. Uma legenda em cima dos pares diz o que é cada
lado: "No improviso" e "Com a Homio Stay". Depois dos pares vêm a frase de fecho e os
três depoimentos, lado a lado. No tablet e no celular o número vai para a esquerda e a
solução desce para baixo da situação.

## Por que assim

- **A mesma gramática da Plataforma**, que foi o modelo do pedido: número sobre o fio,
  um bloco por ideia, texto de um lado e a resposta do outro.
- **A situação sempre à esquerda e a solução sempre à direita.** Na Plataforma os lados
  se alternam. Aqui a ordem tem sentido (antes e depois), então ela não muda.
- **Os depoimentos desceram.** Eles são a prova, e a prova vem depois do argumento. Lado
  a lado, os três têm o mesmo peso, e quem fala fica alinhado no pé do cartão.
- **Nada de abas nem de clique.** Mostrar um par de cada vez com botões esconderia
  quatro dos cinco, pediria JavaScript e quebraria a regra de a página se ler inteira
  sem ele. "Um por vez" ficou por conta da rolagem: cada par chega quando entra na tela.
- **A solução chega um instante depois da situação** (0,35 s), vinda do lado dela.
  Primeiro se lê o problema, depois a saída. Com "reduzir movimento", sem JavaScript e
  no papel, os dois já estão à vista.

Não foi feita pesquisa nova de páginas do mercado para esta mudança. A referência foi a
seção da Plataforma, e as doze páginas lidas em 23/12/2026
([referências](referencias-de-mercado.md)) continuam valendo.

## De onde vem cada solução

Nenhuma afirmação é nova: cada frase é o que o Aura publica, encurtado, e já estava em
outro ponto da página. A regra continua a de [dados-do-aura.md](dados-do-aura.md).

| # | Situação | Ferramenta | Frase da solução | De onde vem |
| --- | --- | --- | --- | --- |
| 01 | Fechar o mês numa planilha | Gestão financeira | Receitas, despesas e repasses para proprietários em um só lugar. Sem planilha paralela. | Plataforma, frente 01 |
| 02 | O hóspede pergunta disponibilidade pelo Instagram | Respostas automáticas com IA | As mensagens dos hóspedes são respondidas de forma automática, e o motor de reservas do site é integrado ao calendário. | Ficha "Respostas automáticas com IA" e cartão "Site próprio com motor de reservas" |
| 03 | Uma reserva duplicada em algum lugar | Calendário e channel manager | A ocupação de todas as unidades em um calendário. Com o channel manager, sincronização bidirecional com Airbnb, Booking, Expedia e mais 40 canais. | Ficha "Calendário multi-visualização" e cartão "Channel manager integrado" |
| 04 | O sócio pergunta como foi o mês | Extranet do proprietário | Ocupação, receitas e repasses em tempo real, sem depender de você montar relatório nenhum. | Reservas diretas, bloco da extranet |
| 05 | Não saber se a limpeza foi concluída | Housekeeping e manutenção | O sistema gera o resumo de quartos que devem ser limpos. Você acompanha tudo sem precisar ligar para ninguém. | Plataforma, frente 03 |

Três pontos a olhar na aprovação (TAREFAS 1.12):

- **O par 02 junta duas ferramentas do plano Max.** A frase não diz que a resposta
  automática atende pelo Instagram: o Aura não publica por quais canais ela responde.
- **O par 03 cita o channel manager**, que é um módulo adicional (R$ 97 por mês, nos
  planos Core e Max). O preço e os planos estão no cartão das Reservas diretas, e não
  se repetem aqui.
- **O par 04 responde ao "sócio" com a extranet do proprietário.** É a ferramenta que o
  Aura tem para quem acompanha o resultado sem operar o dia a dia.

## O que não mudou

- A âncora `#depoimento`, o título, as cinco situações e a frase de fecho, que são as do
  site do Aura.
- Os três depoimentos, palavra por palavra ([decisão](depoimentos-literais.md)). A nota
  do nome anterior, que ficava abaixo deles, saiu no mesmo dia, em outro pedido.
- O HTML continua convertível: o pacote do site foi refeito e o inglês dos textos novos
  está em `scripts/site-novo/textos.cjs`.

## Para quem for mexer

- O fio e o número dos pares são cópia dos da Plataforma (`.par::before` e `.par__n`,
  ao lado de `.frente::before` e `.frente__n`, em `css/style.css`). Mudou um, mudar o
  outro, em todas as larguras.
- A legenda reaproveita a classe `.jornada`. O segundo rótulo começa onde começa a
  coluna das soluções, por conta de uma largura calculada (`.ouvimos .jornada`).
- A conferência (`node scripts/conferir/conferir.cjs`, item "Problema e depoimentos")
  exige os cinco pares completos, a situação antes da solução em cada largura, o fecho e
  os três depoimentos. Um defeito plantado (`n`, em `scripts/conferir/plantados.cjs`)
  prova que ela acusa um problema sem solução.
