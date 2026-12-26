# Celular e tablet: uma arte própria, no mesmo HTML (25/12/2026)

**Pedido do dono do projeto,** em 25/12/2026: montar uma pasta, dentro dos
arquivos, com uma interface separada para quem acessa pelo celular ou por
aparelho que peça essa arrumação, como o tablet. Um desenho diferente do que o
computador mostra, com todos os elementos do computador presentes ("não é para
tirar nenhum dado"), que não ficasse "muito alinhado" nem com cara de modelo
pronto feito por inteligência artificial, pensado como design gráfico. Ele pediu
também que, no fim, o trabalho fosse avaliado com base no que a internet diz e
consertado.

A resposta foi a pasta `celular/`, com uma folha de estilo, o
`celular/celular.css`. Folha de estilo é o arquivo que diz ao navegador como
arrumar e desenhar cada bloco da página. A página continua uma só: o HTML é o
mesmo do computador, no mesmo endereço, e a folha nova troca a arrumação e o
desenho de cada bloco quando a tela é estreita.

**O dia teve duas rodadas.**

- **A primeira, à tarde,** desenhou a arte do celular e do tablet. Depois de
  pronta, a arte passou por uma leitura independente, feita com a régua de
  avaliação que saiu da pesquisa, e foi consertada no mesmo dia.
- **A segunda, à noite,** refez só a arte do celular, que são as telas de até
  640 px de largura, porque o dono do projeto olhou a primeira e a rejeitou. A
  arte do tablet, de 641 a 960 px, ficou como estava. O computador não mudou em
  nada.

Este texto começa pelo que vale hoje no celular, que é a segunda rodada, e
guarda a primeira mais abaixo: é dela a arte do tablet, e é ela que explica as
regras que a segunda deixou de seguir.

**A arte nasceu na pasta de trabalho.** Na segunda rodada o dono do projeto
pediu que ela fosse gravada no GitHub depois de conferida ("commita no
GitHub"). A Vercel publica o que está na `main` do repositório desta página: é
esse envio que leva a arte ao endereço público. Nada disto vai para o
repositório do site da Homio, que continua esperando a liberação dele
([decisão](site-da-homio.md)).

O `celular/celular.css` e o `interface/celular.js` são a fonte da verdade: se
este texto e os arquivos disserem coisas diferentes, valem os arquivos. O resumo
para quem for mexer está no [LEIA-ME da pasta](../celular/LEIA-ME.md). Os
números entre colchetes, como [14], são os das fontes da pesquisa, listadas em
"As fontes".

## Uma folha a mais, e não uma página separada

O pedido falava em interface separada, e havia dois caminhos: uma segunda
página, só para o celular, ou uma folha de estilo a mais por cima da mesma
página. Ficou a folha, por quatro motivos:

1. **É o arranjo que o Google recomenda.** A documentação dele descreve três
   jeitos de atender o celular [14]: o design responsivo, que é a mesma página
   se arrumando conforme a tela; o mesmo endereço com um HTML para cada
   aparelho; e endereços separados. Do design responsivo ela diz: "Serves the
   same HTML code on the same URL regardless of the users' device" (em tradução
   nossa: "serve o mesmo código HTML no mesmo endereço, seja qual for o aparelho
   de quem acessa"). E a recomendação, palavra por palavra: "Google recommends
   Responsive Web Design because it's the easiest design pattern to implement
   and maintain" ("o Google recomenda o design responsivo porque é o padrão de
   desenho mais fácil de implementar e de manter"). A página do Google não
   proíbe os outros dois jeitos. Um texto dele, de 2020, sugere não usar
   endereço separado [15]; desse só foi visto o trecho que o buscador devolveu.
2. **Nenhum elemento se perde,** porque a página é a mesma. Era a condição do
   pedido.
3. **Tudo continua saindo de um lugar só:** a página em inglês, as conferências
   e o pacote do site da Homio.
4. **É a regra do projeto:** manter o mesmo HTML.

Uma página separada duplicaria texto, tradução, conferência e pacote.

A segunda rodada manteve esse caminho. O que ela trouxe a mais foi um arquivo de
JavaScript, o `interface/celular.js`, que cria na hora, só no celular, três
peças que o HTML não tem: as abas, os pontos e o atalho de agendar. O HTML
continua o mesmo, e nenhum texto novo foi escrito: o nome de cada aba e o texto
do atalho são copiados da própria página.

## Quando a folha vale

- **Em tela de até 960 px de largura,** em pé, ou de até 960 px de largura com
  mais de 500 px de altura. Vale pelo tamanho da tela, e não pelo tipo de
  aparelho: uma janela de computador estreitada até 960 px mostra a mesma arte.
- **Duas artes, uma para cada aparelho.** Dentro da folha, o celular vai até
  640 px de largura, e o tablet, de 641 a 960 px. Cada um tem o seu bloco, e um
  não mexe no outro. Um iPad Mini, de 768 por 1024, recebe a arte do tablet em
  pé. Deitado ele tem 1024 px de largura, e recebe a arrumação do computador.
- **O celular deitado fica fora.** É a tela deitada com até 500 px de altura.
  Ele continua com a arrumação do `css/style.css`, acertada em 22/12/2026.
- **Só em tela.** A condição começa com `screen`, que quer dizer tela: na
  impressão a folha não entra.
- **Depois das outras folhas.** Ela é ligada no `<head>` do `index.html`, que é
  a parte do HTML que o navegador lê antes de mostrar a página, logo depois do
  `interface/interface.css`. Quando duas regras têm o mesmo peso, vale a que vem
  depois: é assim que a folha nova muda o que as outras dizem. Sem ela, a página
  volta ao celular de antes, que era a coluna do computador empilhada.
- **A condição está dentro do arquivo.** A condição de tela (no CSS, `@media`)
  está escrita no próprio `celular.css`, e não no atributo `media` da etiqueta
  `<link>`, que é a linha do HTML que liga a folha à página. O gerador do pacote
  do site junta todas as folhas num arquivo só, o `estilo.css`, e o atributo se
  perderia.

## A segunda rodada: o celular refeito

### Por que a primeira arte foi rejeitada

Perto das 18h30 de 25/12/2026, com a primeira arte pronta e conferida, o dono do
projeto olhou e rejeitou. Disse, com palavra dura, que a interface e o design
continuavam ruins, e pediu: "Melhora isso". Em seguida explicou o que queria:

> "Lembra que tudo isso que você está alterando, toda essa interface que você
> está trabalhando hoje, que eu mandei você fazer, é apenas para mobile. Ou
> seja, você tem que desenvolver um projeto apenas para a interface do mobile,
> entendeu? E tem que fazer isso correto, de uma forma que seja visualmente
> bonito. Não é você nivelar tudo um atrás do outro, é você fazer um design
> bonito para o celular. Você não precisa deixar tudo grande, você pode
> diminuir o tamanho também, porque tá feio."

Três orientações saíram daí:

1. **Só o celular.** A segunda rodada mexe apenas no que vale até 640 px de
   largura.
2. **Compor, e não empilhar** ("Não é você nivelar tudo um atrás do outro").
3. **Peças menores** ("Você não precisa deixar tudo grande, você pode diminuir o
   tamanho também").

O que a primeira arte tinha, no celular, e que essas palavras descrevem: cada
bloco ocupava a largura inteira da tela, um embaixo do outro; a letra de leitura
era grande; os botões tinham 54 px de altura e a largura da tela; e a página
somava cerca de 15.000 px de altura, ou 21 telas num celular de 390 por 844. Com
a arte nova são 13 telas no mesmo tamanho: a primeira foto da página inteira,
nesta rodada, tinha 9.377 px de altura. No fim da rodada, com a fileira dos
planos na altura do plano da vez, a página media 9.255 px.

### O que mudou no celular, bloco por bloco

| Bloco | Na primeira rodada | Agora, até 640 px |
| --- | --- | --- |
| A página | A letra de leitura do `css/style.css`, com o respiro de cada seção crescendo até 64 px | Seções mais juntas. O nome de cada seção, que fica acima do título (a tarja), vira uma linha pequena, em maiúsculas, com um traço na frente. A introdução fica um ponto menor |
| Topo | Um botão cheio e, embaixo, o segundo caminho só em letra. Até 520 px, o calendário saía pela borda direita da tela | Os dois botões lado a lado, dividindo a linha, com 46 px de altura. Em telas de até uns 350 px eles não cabem assim: o segundo desce, e cada um ocupa a linha toda. O calendário fica inteiro dentro da tela |
| Plataforma | Sem moldura: o texto direto na página, uma linha fina com o número e a janela do desenho saindo pela borda da tela. As quatro frentes, uma embaixo da outra | Quatro cartões que deslizam de lado, com uma aba para cada frente. Em cada cartão: o número e o nome em cima, o texto e, no pé, a janela do desenho, de uma borda à outra. Os quatro têm a mesma altura. A linha "Reserva ... Pós-estadia" vira a legenda das abas |
| Reservas diretas | As duas vias da conta, cada uma na sua caixa. Os seis cartões numa fileira que deslizava de lado | As duas vias lado a lado, para se comparar de relance. Os seis cartões numa grade, todos à vista, sem gesto: um largo, dois meios, um largo, dois meios. Os largos são os dois cujo desenho tem letra, o dos canais e o do site |
| O problema | Uma conversa: a situação num balão à esquerda e a solução respondendo à direita, os cinco pares um embaixo do outro | Um cartão por situação, em duas partes: em cima, em cinza, o número e a situação em letra forte; embaixo, em roxo cheio, a solução. Os cinco deslizam de lado, com pontos embaixo |
| Depoimentos | Os três à vista, um embaixo do outro, o primeiro em roxo cheio | Os três deslizam de lado, com pontos embaixo. O texto é o mesmo, palavra por palavra |
| Para quem | Os perfis como pastas, com a aba em roxo | Os três perfis numa lista só, dentro de um cartão, com um fio entre eles. A situação de cada perfil é a etiqueta de cima |
| Ferramentas | Uma ficha por tela, até 520 px | Fichas mais estreitas, com cerca de 80% da largura: uma por vez, com a ponta da seguinte, até 640 px |
| Planos | Os três empilhados, com o preço ao lado do nome e o selo como faixa de cima do cartão do Core | No alto, três partes com o nome e o preço de cada plano. Embaixo, os cartões deslizam de lado e abrem no Core. A fileira tem a altura do plano que está na tela, e não a do maior. O selo "Mais escolhido" fica no canto do cartão. O onboarding tem borda tracejada, com o preço ao lado do texto |
| Dúvidas | Como no computador: uma lista com fios, sem caixa | A lista dentro de um cartão branco, com fios finos entre as perguntas |
| Agendar | O texto alinhado à esquerda e os botões da largura do cartão | O cartão centralizado, com um botão cheio e o segundo caminho só em letra |
| Atalho | Não existia | Um botão "Agendar demonstração" flutua no pé da tela. Aparece depois do topo e some quando o cartão de agendar chega. Também some enquanto os cartões dos planos estão na tela |

Em telas de até 380 px, o atalho sai do meio e vai para a esquerda, para não
encostar no botão de voltar ao topo. Em telas com menos de 320 px, como a capa
de um celular dobrável, os valores da conta encolhem e o preço do onboarding
desce para a linha de baixo do texto.

### O que entrou

- **As fileiras.** Fileira é uma lista de cartões lado a lado, que desliza com o
  dedo, um cartão por vez, e sempre para com um cartão alinhado. A ponta do
  cartão seguinte fica à vista, cerca de um décimo dele, para se saber que há
  mais. São quatro: as frentes da Plataforma (quatro cartões), as situações do
  problema (cinco), os depoimentos (três) e os planos (três).
- **As abas, as partes e os pontos,** que mostram em que cartão se está. As
  abas são botões com o nome de cada cartão, em cima das frentes: tocar numa
  leva a fileira até o cartão dela. As partes são as mesmas abas com a mesma
  largura, lado a lado numa caixa, em cima dos planos, com o nome e o preço de
  cada um. Os pontos ficam embaixo das situações do problema e dos depoimentos:
  não são botões, só mostram. Deslizando com o dedo, a aba ou o ponto da vez
  acompanha.
- **O atalho de agendar,** que flutua no pé da tela. No celular o botão
  "Agendar demonstração" do cabeçalho fica dentro do menu. O atalho é o mesmo
  caminho, à vista: leva ao cartão de agendar, no fim da página.
- **Peças menores.** A letra dos cartões diminuiu, os botões ficaram mais baixos
  e passaram a dividir a linha, e os seis cartões das Reservas diretas cabem
  dois por linha.
- **A fileira dos planos com a altura do plano da vez.** Numa fileira, os
  cartões ficam todos com a altura do maior. Nos planos isso deixava um vazio:
  o Core, que abre a lista, traz menos itens que os vizinhos e ficava com uns
  80 px de branco no pé do cartão. A fileira passou a ter a altura do plano que
  está na tela. Medido em 390 px, durante o desenho: 533 px no Start, 457 px no
  Core e 535 px no Max. Indo de um plano ao vizinho, a altura vai de uma à outra
  junto com o dedo. Tem um custo, que vem do próprio arranjo: o que fica embaixo
  da fileira, o onboarding e o resto da página, sobe e desce nessa diferença
  (até 78 px em 390 px) enquanto se desliza. Ninguém mediu se isso pesa na
  estabilidade da página, a parte da pergunta 20 da régua que fala de CLS, a
  medida do quanto a página muda de lugar sozinha.
- **Um arquivo de JavaScript, o `interface/celular.js`.** É ele que cria as
  abas, os pontos e o atalho, e que escreve a altura da fileira dos planos. Quem
  pede é a folha de estilo, por três variáveis: `--desliza`, na lista (com o
  valor `abas`, `partes` ou `pontos`); `--altura: da-vez`, na lista dos planos;
  e `--atalho: sim`, no botão de voltar ao topo. Variável é um nome que guarda
  um valor. Sem a variável (no computador, no tablet, no celular deitado e na
  impressão), nada é criado, e o que já existia sai da página: girar o celular
  ou alargar a janela desfaz tudo. Sem JavaScript as fileiras deslizam do mesmo
  jeito, com a barra de rolagem do navegador, não há abas, pontos nem atalho, e
  os três planos ficam com a altura do maior.
- **Quatro ferramentas,** na pasta `scripts/celular/`: `fileira.cjs`, que
  fotografa os cartões de cada fileira um por um e confere o pé de cada um;
  `medir.cjs`, que mede uma peça em várias larguras de tela; `regras.cjs`, que
  mostra tudo o que as folhas de estilo dizem de um bloco; e `animacoes.cjs`,
  que diz quais animações estão rodando em cada seção, e em que peça. Estão em
  "Como ver".
- **As conferências aprenderam a deslizar.** As ferramentas que conferem a
  página passaram a percorrer as fileiras cartão por cartão, a não acusar o
  cartão que espera o gesto fora da tela e a olhar o pé do cartão da vez: se o
  conteúdo passa da caixa, ou se a caixa sobra. O detalhe está em "Para quem for
  mexer".

### O que deixou de valer da primeira rodada, e por quê

Cinco regras da primeira rodada deixaram de valer no celular. As quatro
primeiras continuam descrevendo a arte do tablet, que não mudou.

1. **"A arte não soma caixa: cartão, só onde o computador já tem cartão."** A
   regra veio da leitura independente da primeira rodada, que contou doze caixas
   brancas somadas e as tirou: os textos sobre aparência de modelo pronto citam
   a coluna de cartões iguais como sinal [61] [62]. O resultado foi o que o dono
   do projeto rejeitou: sem caixa, o texto ficava direto na página, um bloco
   embaixo do outro. A arte nova é feita de cartões, porque é o cartão que deixa
   uma lista deslizar uma peça por vez e que dá começo e fim a cada peça.
2. **"A letra de leitura não muda de tamanho."** Era um pedido de 22/12/2026:
   texto de 15 px e título de 24 px numa tela de 360 px. Na segunda rodada o
   próprio dono do projeto pediu o contrário para o celular ("você pode diminuir
   o tamanho também"). Os tamanhos novos estão no ponto 5 de "Onde a arte nova
   vai contra a pesquisa".
3. **"Planos e depoimentos ficam empilhados e à vista."** A pesquisa recomenda
   assim [52] [48], e a primeira rodada seguiu. Empilhados, os três planos e os
   três depoimentos eram boa parte da coluna comprida que foi rejeitada. Agora
   os dois deslizam de lado. É o ponto em que a arte nova mais se afasta da
   pesquisa, e o que foi feito para compensar está nos pontos 1 e 2 da próxima
   parte.
4. **"Três raios de canto."** Raio é o arredondamento do canto. A primeira
   rodada tinha fechado em três medidas: 28, 20 e 16 px. No celular continuam
   os 28 px nos blocos de seção e os 20 px nos cartões, mas as caixas de dentro
   passaram a ter o canto menor que o da caixa de fora (18, 16, 14 e 10 px), e
   as abas, as etiquetas e o atalho são pílulas, de canto redondo.
5. **"A fileira que desliza fica só nos seis cartões das Reservas diretas."**
   Inverteu. Os seis cartões são hoje os que não deslizam: ficam numa grade,
   todos à vista, sem gesto. Com isso fechou o ponto que estava em aberto na
   primeira rodada: aquela fileira tinha cinco paradas num celular de 390 px, e
   a referência fala em chegar ao fim em 3 ou 4 gestos [40].

Quatro escolhas da primeira rodada também mudaram de lado:

- **A etiqueta em maiúsculas acima do título voltou.** A primeira rodada a
  tinha tirado (ponto 6 da próxima parte).
- **As dúvidas ganharam caixa.** A moldura fica em volta da lista inteira, e não
  em cada pergunta.
- **O atalho de agendar entrou.** Na primeira rodada a barra fixa no pé da tela
  tinha ficado de fora, como decisão a tomar (ponto 4 da próxima parte).
- **O topo.** Os dois botões ficaram lado a lado, e o calendário deixou de sair
  pela borda.

Uma decisão de 24/12/2026 também foi tocada. Quando a seção do problema foi
refeita em pares, ficou escrito que os cinco pares ficariam todos à vista, sem
abas e sem clique, porque mostrar um por vez esconderia quatro dos cinco
([decisão](problema-e-solucao.md), "Por que assim"). No celular os cinco
deslizam de lado agora, e quatro esperam o gesto. Continua sem abas e sem
clique, e funciona sem JavaScript. No computador e no tablet os cinco seguem à
vista.

O que continua valendo, nas duas artes: a mesma página e o mesmo HTML; cor só
por variável do `tema/tema.css`; nada some; alvo de toque com 44 px ou mais; o
celular deitado fora da arte; e a condição de tela dentro do arquivo. A regra
da cor ganhou uma exceção, a única: no alto contraste do Windows, que troca as
cores da página pelas que a pessoa escolheu no computador, a folha usa os nomes
das cores do próprio sistema.

### Onde a arte nova vai contra a pesquisa, e o que compensa

A pesquisa da tarde não foi refeita: é a mesma. A arte nova vai contra ela em
sete pontos. Em cada um, o que a pesquisa diz, o que a arte faz, o que foi feito
para compensar e o que continua em aberto.

1. **Os planos deslizam de lado.**
   - *A pesquisa:* comparação de planos não deve rolar de lado. O certo é um
     cartão por plano, empilhados, com o preço à vista [52]. Tabela com texto,
     no celular, comporta até duas colunas [39]. As duas fontes foram lidas.
   - *A arte:* os três cartões ficam numa fileira, um por vez.
   - *O que compensa:* as três partes no alto mostram o nome e o preço por mês
     dos três planos ao mesmo tempo, sem deslizar, e é a comparação de preço que
     a referência protege. A fileira abre no Core, que é o plano em destaque.
     Cada parte é um botão de 54 px de altura, que leva ao plano dela. E os três
     planos estão no HTML: sem JavaScript, deslizam com a barra de rolagem.
   - *O que continua em aberto:* o que cada plano inclui e o preço por ano só se
     comparam deslizando, um cartão por vez (TAREFAS 1.22).
2. **Os depoimentos deslizam de lado.**
   - *A pesquisa:* o que é vital não deve existir só dentro de um carrossel
     [48]. Depoimento vale mais quando são poucos e fortes [57]. As duas só
     foram vistas no trecho do buscador. A conclusão de que três depoimentos
     cabem empilhados é de quem pesquisou, e não frase de fonte.
   - *A arte:* os três ficam numa fileira, com três pontos embaixo.
   - *O que compensa:* o primeiro depoimento aparece inteiro, sem gesto. A ponta
     do segundo fica à vista, e os pontos dizem que são três. A fileira acaba em
     dois gestos, dentro dos 3 ou 4 da referência [40]. Ela não anda sozinha. E
     os três estão no HTML, palavra por palavra.
   - *O que continua em aberto:* o segundo e o terceiro depoimentos só são lidos
     por quem desliza (TAREFAS 1.22).
3. **As fileiras param sempre num cartão.**
   - *A pesquisa:* a rolagem de lado com encaixe serve a lista curta, com painel
     que cabe numa tela de 320 px [3] e com botões em HTML [29]. É para evitar
     em comparação de planos [52], em lista longa [40] e quando o encaixe é
     obrigatório entre alvos distantes [25]. Encaixe é a fileira parar sozinha
     com um cartão alinhado.
   - *A arte:* quatro listas curtas (de três a cinco cartões), com encaixe
     obrigatório. O cartão cabe em 320 px. Duas delas têm botões em HTML, as
     abas e as partes.
   - *O que compensa:* os alvos não são distantes: cada parada é o cartão
     vizinho.
   - *O que continua em aberto:* as situações do problema e os depoimentos só
     têm pontos, que não são botões. Ali, quem não desliza com o dedo usa o
     teclado: a lista recebe o foco, e as setas a deslizam. Falta dar nome a
     essas duas listas para o leitor de tela, e ver no Safari (TAREFAS 2.5).
4. **O atalho flutua no pé da tela.**
   - *A pesquisa:* um botão fixo no pé ajuda em página longa, em que se age sem
     sair dela [50]. Atrapalha quando cobre conteúdo [41] [49], o foco do
     teclado [10] [11] ou o teclado do celular aberto [50], e quando ignora a
     área segura [27], que é a parte da tela livre dos cantos arredondados e das
     barras do sistema. Sobre conversão, que é o visitante fazer o que a página
     pede, só há testes de fornecedores, com resultado misto [56]: um deles
     mediu mais cliques e 18% menos receita por visitante. E a ideia de "alcance
     do polegar" vem de estudos de 2013 a 2017, que a pesquisa registra como
     contestados [53] [54] [55]. Por isso a primeira rodada deixou a barra de
     fora.
   - *A arte:* o atalho entrou, sem que o dono do projeto o tenha pedido com
     essas palavras: é uma escolha do desenho, para ele aprovar ou tirar
     (TAREFAS 1.17).
   - *O que compensa:* é uma pílula de 44 px de altura, no meio, e não uma barra
     de lado a lado. Só aparece depois que o topo sai da tela. Some quando o
     cartão de agendar chega e enquanto os cartões dos planos estão na tela,
     onde cada cartão tem o seu botão. O que recebe o foco do teclado para acima
     dele, por uma regra da folha. A página não tem campo de digitar, então o
     teclado do celular não abre. E, com o menu do celular aberto, o atalho fica
     sem foco e sem toque, como o resto da página.
   - *O que continua em aberto:* ele cobre o que passa por baixo enquanto se
     rola. Fica a 16 px do pé da tela, sem usar a medida de área segura do CSS:
     num iPhone de verdade ninguém viu se a barra do sistema encosta nele
     (TAREFAS 0.9). Não há medida de conversão nenhuma. E nenhuma ferramenta da
     pasta confere se o foco do teclado para acima dele (TAREFAS 2.7).
5. **A letra ficou menor.**
   - *A pesquisa:* abaixo de 12 px, a auditoria de letra legível do Lighthouse,
     que é a ferramenta de avaliação de páginas do Google, acusava a página
     [30]. A Apple dá 17 pontos como padrão e 11 como mínimo [32]. A conclusão
     de que o texto corrido deve ter de 16 a 18 px é de quem pesquisou.
   - *A arte:* numa tela de 360 px, o texto corrido tem de 14 a 14,5 px, e
     cresce com a tela até uns 17 px em 640 px. O texto de dentro dos cartões
     tem de 13 a 13,5 px. Etiquetas, abas e legendas têm 12 e 13 px. E há letra
     de 11 px em cinco lugares: o número de cada aba, a explicação embaixo do
     nome de cada via da conta, o rótulo de cada valor da conta, o selo "Mais
     escolhido" e a etiqueta "taxa única, opcional" do onboarding.
   - *Por quê:* foi pedido com todas as letras.
   - *O que compensa:* a entrelinha do texto corrido ficou em 1,5 ou mais, o
     zoom do navegador continua liberado, e a arte não escreve nada abaixo de
     11 px.
   - *O que continua em aberto:* 11 px fica abaixo do piso de 12 px da
     referência [30], e as letras de 10 e 11 px de dentro dos desenhos das
     janelas continuam (TAREFAS 1.21).
6. **A etiqueta em maiúsculas voltou para cima do título.**
   - *A pesquisa:* "selo acima do título" e "etiqueta em pílula" são citados
     como sinais de modelo pronto [62]. É texto de opinião, sem teste com
     usuários. A primeira rodada tirou a etiqueta por isso.
   - *A arte:* o nome de cada seção, que no computador é uma linha em letra
     grande, na cor da marca, acima do título, fica no celular com 12 px, em
     maiúsculas, com um traço na frente.
   - *Por quê:* numa tela estreita, o nome grande disputava com o título. Assim
     ele nomeia a seção e deixa o título mandar. O texto é o mesmo do
     computador, e não é pílula.
7. **A arte voltou a ser feita de cartões.**
   - *A pesquisa:* três cartões iguais em fila, e o mesmo raio e a mesma sombra
     em todo componente, são sinais de modelo pronto, e o conselho é tirar a
     caixa que não tem função [61] [62] [63]. São textos de opinião.
   - *A arte:* cartões nas frentes, nas situações do problema, nos depoimentos,
     nos planos, nos seis cartões, em volta dos perfis e em volta das dúvidas.
   - *O que compensa:* os cartões não são todos iguais. A grade dos seis tem
     cartões largos e meios. O cartão do problema tem duas partes, uma cinza e
     uma roxa. Os planos têm as três partes em cima. Os três perfis dividem um
     cartão só, com fios, e as dúvidas também.
   - *O que continua em aberto:* quem decide aqui é o olhar do dono do projeto
     (TAREFAS 0.9).

A recomendação de começar com todas as dúvidas fechadas [38] continua sem ser
seguida, como na primeira rodada: está em "O que ficou de fora, com o motivo".

### A régua, de novo: as respostas que mudaram no celular

A régua tem 29 perguntas, que estão em "A régua de avaliação". A primeira rodada
respondeu todas, e essas respostas estão em "Como foi conferido". Aqui estão só
as que mudaram no celular com a arte nova. No tablet as respostas da primeira
rodada continuam valendo.

**Quem respondeu.** Na segunda rodada não houve leitura independente. As
respostas abaixo foram revistas por quem escreveu este texto, lendo a folha, o
`interface/celular.js` e as pranchas, sem rodar nada.

| Nº | Na primeira rodada | No celular, com a arte nova | Em que se apoia |
| --- | --- | --- | --- |
| 1 | Não | Não | Além das letras de 10 e 11 px de dentro dos desenhos, a própria arte escreve letra de 11 px em cinco lugares (ponto 5, acima) |
| 3 | Sim | Em parte | O texto corrido tem entrelinha de 1,5 ou de 1,55. O texto pequeno dos cartões (os itens dos planos, os seis cartões, a nota de uma frente, o onboarding) tem de 1,4 a 1,45. A situação de cada problema, em letra forte, tem 1,35: na conversa da primeira rodada tinha 1,5 |
| 7 | Sim | Em parte | Entre os dois botões do topo, agora lado a lado, continuam os 8 px. Entre as abas há 6 px, e entre as partes dos planos, 4 px. São alvos de 44 e de 54 px de altura |
| 11 | Sim, depois de um conserto | Sim pela regra, sem medida | Há um elemento fixo a mais, o atalho, no pé da tela. A folha manda parar 84 px acima do pé o que recebe o foco dentro das seções. Nenhuma ferramenta da pasta mede isso (TAREFAS 2.7) |
| 12 | Não se aplica | Em parte | Agora se aplica: o atalho flutua no pé. O teclado do celular não abre, porque a página não tem campo de digitar. A área segura não foi tratada nem vista em aparelho (TAREFAS 0.9) |
| 13 | Não | Sim nas quatro fileiras, não no carrossel | As fileiras acabam em 3 gestos (frentes), 4 (situações), 2 (depoimentos) e 1 para cada lado (planos, que abrem no do meio), e mostram a ponta do cartão seguinte. A fileira dos seis cartões, com cinco paradas, deixou de existir. O carrossel das ferramentas continua com 12 fichas. A referência fala no item seguinte pela metade [40]: aqui aparece cerca de um décimo dele, e por isso cada fileira tem também as abas ou os pontos |
| 16 | Sim | Sim, com JavaScript | As três partes no alto mostram o nome e o preço por mês dos três planos, sem deslizar. Sem JavaScript as partes não existem, e só o primeiro plano fica à vista ao chegar |
| 17 | Sim | Não no celular. Sim no tablet | No celular os planos deslizam de lado, um por vez (ponto 1, acima) |
| 19 | Sim | Sim no tablet. No celular, depende da rodada | A arte do tablet não mudou. De 600 a 640 px vale a arte nova do celular: quem responde é a sonda das larguras da segunda rodada ([ENTREGA.md](../ENTREGA.md), seção 8) |
| 23 | Sim | Sim pela regra | Deitando o celular, o `interface/celular.js` tira as abas, os pontos e o atalho, e a página volta à arrumação de 22/12/2026. Voltando a ficar em pé, a fileira abre no cartão que estava sendo lido |
| 27 | Sim | Em parte | Os cartões não são todos iguais (ponto 7, acima). Mas o que saía pela borda da tela e o vai e vem da conversa ficaram só no tablet. No celular, a assimetria que sobra é a ponta do cartão seguinte, à direita, nas fileiras |
| 28 | Em parte | Em parte | Os raios deixaram de ser três. A etiqueta em maiúsculas voltou para cima do título (ponto 6, acima). O estilo de ícone é um só, e o degradê roxo continua nos dois lugares que vêm do computador |

As perguntas 5, 6, 10 e 22 (alvo de toque, página que não rola para o lado em
320 px e contraste) são medidas por ferramenta: a resposta delas para a arte
nova é o resultado da varredura e da sonda das larguras da segunda rodada, no
[ENTREGA.md](../ENTREGA.md), seção 8. Pela regra da folha, todo alvo novo tem
44 px ou mais de altura: as abas, as partes, os botões e o atalho.

As perguntas 4 e 25 (o espaçamento de texto da WCAG forçado e o texto a 200%)
continuam sem teste. Com a arte nova há mais a perder nelas: os botões do topo,
as abas e os preços não quebram linha.

## O tablet: a arte da primeira rodada

De 641 a 960 px vale a arte da tarde, sem mudança. O porquê de cada regra está
nos comentários do `celular/celular.css`, no bloco do tablet.

| Seção | Como fica no tablet |
| --- | --- |
| A página | O respiro de cima e de baixo de cada seção para em 64 px: antes da arte somavam quase 190 px de vazio entre uma seção e a seguinte. A introdução de cada seção para em cerca de 70 letras por linha |
| Topo | O bloco escuro acaba em curva, como uma folha por cima da página clara |
| Plataforma | Sem moldura: o texto fica direto na página, e só o desenho é janela. Cada frente abre com uma linha fina, que leva o número (de 01 a 04) e segue até a borda da tela. Embaixo da linha, o texto fica de um lado e a janela do desenho do outro, saindo pela borda: a direita nas frentes ímpares, a esquerda nas pares. Ao aparecer, a linha se desenha a partir do número. O círculo do número e o fio que ligava um ao seguinte não existem aqui. No desenho da frente 03, o chamado de manutenção usa a arrumação compacta que o `css/style.css` dá até 520 px |
| Reservas diretas | O bloco escuro ganha os quatro cantos arredondados. Os seis cartões ficam dois por linha, todos à vista |
| O problema | Cada par vira uma conversa. A situação é o balão da esquerda, cinza, com o número no alto. A solução responde logo abaixo, à direita, em cartão branco de borda roxa. Os balões ocupam até 80% e 85% da largura, e não passam de 520 e de 540 px |
| Depoimentos | Os três à vista, um embaixo do outro. O primeiro fica em roxo cheio, com a letra branca, e os outros dois recuam, um para cada lado, de 24 a 72 px. As iniciais ficam em roxo cheio, sem o degradê do computador. A fala para em cerca de 70 letras por linha |
| Para quem | Até 860 px, os perfis ficam um embaixo do outro, como pastas de arquivo. A situação de cada um é a aba, em roxo, cada uma um pouco mais para a direita que a de cima |
| Planos | O onboarding, que é opcional, fica com borda tracejada, sem o peso de um plano |

As dúvidas e o cartão de agendar ficam, no tablet, como o `css/style.css` os
deixa.

## A primeira rodada, como registro

O que segue conta como a primeira arte chegou à forma que o tablet tem hoje. No
celular, parte disto deixou de valer na segunda rodada, como está dito acima.

### O que a pesquisa mudou no desenho

A pesquisa na web, feita à tarde, mudou três pontos da primeira versão:

- **Planos e depoimentos ficaram empilhados e à vista,** e não em carrossel.
  Comparação de planos não deve rolar de lado [52]. E prova social, que é como
  se chama o depoimento de quem já usa, não se esconde: o que é vital não deve
  existir só dentro de um carrossel [48]. A regra dos planos já estava nas
  [referências de 23/12/2026](referencias-de-mercado.md). No celular, a segunda
  rodada foi no sentido contrário.
- **A fileira que desliza ficou só nos seis cartões** das Reservas diretas, cujo
  conteúdo se repete nos planos e nas dúvidas. Na segunda rodada os seis foram
  para uma grade.
- **Saiu a etiqueta em caixa alta, com um traço, que a primeira versão punha
  acima de cada título.** "Selo acima do título" é citado como sinal de modelo
  pronto [62]. No celular, a segunda rodada a trouxe de volta.

Um quarto ponto durou pouco. Na primeira versão cada dúvida era um cartão, e o
respiro lateral tinha ido para a linha da pergunta, para o toque valer de borda
a borda: a referência pede a linha inteira clicável [45]. Com a leitura pela
régua, as dúvidas voltaram a ser a lista do computador, e esse ajuste saiu junto
com o cartão.

### O que a leitura pela régua mudou

Depois de pronta, a primeira arte foi lida de novo, numa leitura independente,
com a régua de avaliação que está mais abaixo. Onze pontos mudaram, ainda em
25/12/2026. Os dez primeiros são da arte: hoje valem no tablet, quando a largura
do ponto alcança o tablet, e os que eram só do celular foram trocados pela arte
nova. O último é da página inteira e continua valendo em todas as larguras:

1. **Plataforma.** Deixou de ser cartão e perdeu o número grande e vazado, que
   era só contorno. Ficou sem moldura: o texto direto na página, uma linha fina
   com o número e a janela do desenho saindo pela borda da tela. Dois motivos. O
   número vazado saía com os contornos dos algarismos se cruzando, e é figura de
   modelo pronto. E a arte tinha somado caixas brancas, em três níveis: o
   cartão, a janela e os cartõezinhos de dentro dela.
2. **Dúvidas.** Voltaram a ser a lista com fios do computador, sem cartão. Foi
   daí que saiu a regra de que a arte não soma caixa.
3. **Reservas diretas.** A fileira que desliza passou a valer só no celular, até
   640 px. No tablet cabem dois cartões por linha, e os seis ficam à vista, sem
   gesto.
4. **Para quem.** As pílulas deixaram de ficar tortas. A inclinação, de 1,2 a
   1,5 grau, lia como imprecisão, e não como intenção. As pastas com aba
   continuaram.
5. **A página.** O respiro de cima e de baixo de cada seção passou a parar em
   64 px: no tablet somavam quase 190 px de vazio entre duas seções. E, no
   tablet, a introdução de cada seção para em cerca de 70 letras por linha.
6. **Topo.** 8 px entre os dois botões. Eram 2 px, pouco para o dedo.
7. **O problema.** Balões mais estreitos, com 80% e 85% da largura, para o vai e
   vem da conversa se perceber. Eram 88% e 90%. A situação ganhou entrelinha de
   1,5.
8. **Depoimentos.** Recuos maiores, de 24 a 72 px, acompanhando a tela, e as
   iniciais em roxo cheio, sem o degradê do computador.
9. **Ferramentas.** Até 520 px, o texto de cada ficha passou a começar logo
   abaixo do título. Antes ficava um buraco entre os dois, porque no computador
   as fichas dividem as mesmas linhas.
10. **Na tela mais estreita, até 380 px.** A explicação de cada via da conta
    descia para a linha de baixo do nome, e o valor do quadro de receita
    encolhia um ponto, para não encostar na borda.
11. **O foco do teclado no controle da diária, em todas as larguras.** Foco do
    teclado é o lugar da página em que o teclado está agindo. O cabeçalho fica
    fixo no alto da tela, e uma regra do `css/style.css` manda o navegador parar
    abaixo dele o link, o botão ou a pergunta que recebe o foco. O controle da
    diária, na conta da comissão, tinha ficado de fora dessa regra: voltando com
    Shift+Tab, ele recebia o foco parado de 0 a 44 px do alto da tela, inteiro
    atrás do cabeçalho, que vai até 83 px. Medido no Chrome em 1366, 768 e
    390 px. O controle entrou na regra, com uma palavra, e passou a parar a
    100 px do alto, à vista, nas três larguras. É a pergunta 11 da régua. A
    mudança está no `css/style.css`, e não na folha do celular, porque vale
    também no computador.

## O que ficou de fora, com o motivo

- **Começar com todas as dúvidas fechadas.** É o que o Nielsen Norman Group
  recomenda [38]. A página continua com a primeira pergunta aberta, por decisão
  antiga do projeto, que a conferência espera ("só a primeira aberta ao
  chegar").
- **O carrossel das ferramentas anda sozinho também no toque,** e só para com o
  dedo em cima (`interface/vitrine.js`). É um comportamento de movimento
  decidido antes, e mudar pede JavaScript. Fica para o dono do projeto decidir
  (TAREFAS 1.19). Com a arte nova a página tem dois jeitos de deslizar de lado:
  as quatro fileiras, que só andam com o dedo e têm abas ou pontos, e o
  carrossel, que anda sozinho e tem setas.
- **Um nome para as duas fileiras que recebem o foco do teclado.** As situações
  do problema e os depoimentos entram no caminho da tecla Tab por um `tabindex`,
  que é o atributo do HTML que faz isso, posto pelo `interface/celular.js`. Para
  o leitor de tela elas não têm nome. Dar nome pede texto novo, nos dois
  idiomas, e a segunda rodada não escreveu texto nenhum (TAREFAS 2.5).
- **A primeira tela mudou pouco.** Na segunda rodada os dois botões ficaram
  lado a lado e o calendário passou a caber inteiro na tela, mas a composição
  continua a do computador, empilhada: título, frase, botões e calendário. É o
  rosto da marca: mudar mais é desenho a combinar com o dono do projeto
  (TAREFAS 1.20).
- **Letras de 10 e 11 px dentro dos desenhos das janelas.** São do desenho do
  computador, e crescer pede redesenhar as janelas. Desde a segunda rodada a
  arte do celular também escreve 11 px em cinco lugares (TAREFAS 1.21).
- **O atributo `sizes` da imagem do financeiro,** no `index.html`. O `sizes` diz
  ao navegador com que largura a imagem vai aparecer, para ele escolher o
  arquivo. Ele descreve a largura antiga da imagem no tablet e, desde a segunda
  rodada, também no celular: diz 570 px, e a foto passou a aparecer com 700 px
  ou mais, para cobrir a janela inteira (TAREFAS 2.6).
- **A prova do pacote numa cópia do site da Homio.** O pacote foi gerado, e não
  provado, nas duas rodadas (TAREFAS 2.8).

A barra fixa no pé da tela, que estava nesta lista na primeira rodada, entrou na
segunda, como atalho. A fileira dos seis cartões, que não recebia o foco do
teclado no Safari, deixou de existir.

## O que fica para o dono do projeto

- **Ver a arte nova num celular e num Safari de verdade,** e dizer o que não
  ficou bom (TAREFAS 0.9). Não há ferramenta aqui para isso: as fotos saem do
  Chrome do computador, com a tela no tamanho do celular.
- **O atalho de agendar no pé da tela:** fica ou sai (TAREFAS 1.17).
- **Os planos e os depoimentos deslizando de lado:** ficam assim, ou voltam a
  ficar um embaixo do outro, como a pesquisa recomenda (TAREFAS 1.22).
- **O carrossel das ferramentas no toque:** continua andando sozinho, ou para
  (TAREFAS 1.19).
- **A primeira tela:** fica como está, ou ganha um desenho novo, a combinar
  (TAREFAS 1.20).
- **As letras pequenas:** as de 11 px da arte e as de 10 e 11 px dos desenhos
  das janelas ficam, ou sobem (TAREFAS 1.21).
- **A arte do tablet,** que é a da primeira rodada. O pedido da noite falou só
  do celular: ela não foi olhada de novo por ele.
- **Ver no endereço publicado.** A arte foi enviada para a `main` na noite de
  25/12/2026, a pedido dele, e a Vercel serve o que está na `main`. Falta abrir
  <https://homiostay.vercel.app> no celular e ver se chegou (TAREFAS 0.9).

## Como ver

**`node scripts/celular/prancha.cjs`** fotografa a página tela por tela, no
tamanho de um celular, e junta as telas em pranchas: imagens com várias telas
lado a lado, cada uma com o número da tela e a posição da rolagem embaixo. Assim
se olha a página inteira em poucas imagens. Quando nada é pedido, a tela tem 390
por 844 e cada prancha leva quatro telas. As telas soltas e as pranchas saem em
`.tmp/celular/`.

| Opção | O que faz |
| --- | --- |
| `--largura 360 --altura 800` | outro tamanho de tela. Para o tablet em pé, `--largura 768 --altura 1024` |
| `--por 6` | seis telas em cada prancha |
| `--seletor "#planos"` | só aquela seção |
| `--arquivo en/index.html --nome ingles` | a página em inglês, com outro nome nos arquivos |
| `--movimento` | com as animações. O padrão é "reduzir movimento": tudo à vista e parado |
| `--nome planos` | o nome dos arquivos. O padrão é "celular" |
| `--pasta C:/Temp/copia` | outra cópia da página |

Cada passo da rolagem é a altura da janela menos o cabeçalho fixo e menos 40 px,
para uma tela repetir o fim da anterior. O limite é de 60 telas. As telas e as
pranchas de uma rodada anterior, com o mesmo nome e a mesma largura, são
apagadas antes. No fim a ferramenta diz os nomes das pranchas, o total de telas
e a altura da página.

**`node scripts/celular/fileira.cjs`**, da segunda rodada. A prancha rola a
página para baixo e só vê o cartão que está à vista em cada fileira. Esta
ferramenta vai até cada fileira, toca na aba de cada cartão (ou desliza a lista,
quando ela só tem pontos) e fotografa cada parada. As fotos de uma fileira saem
lado a lado numa imagem só, em `.tmp/celular/`. No fim ela diz, de cada fileira,
quantos cartões achou, a altura deles e qual aba ou ponto ficou marcado em cada
parada, que tem de ser o do próprio cartão. Confere também o pé do cartão da
vez, em cada parada: cortado, quando o conteúdo passa da caixa do cartão, o que
é defeito em qualquer fileira; e vazio, quando a caixa passa mais de 3 px do
fim do conteúdo, o que só é defeito na fileira que pede a altura do cartão da
vez, a dos planos. Sai com código 1 se a marca errar de cartão, se um cartão
sair cortado ou se a fileira dos planos deixar pé vazio. Com
`--lista ".frentes"`, só aquela fileira. `--largura`, `--altura`, `--arquivo`,
`--nome`, `--movimento` e `--pasta` valem como na prancha.

**`node scripts/celular/medir.cjs ".hero__acoes .btn" --larguras 320,360,390,430`**,
da segunda rodada. Mede uma peça em várias larguras de tela: a largura e a
altura da caixa, o tamanho da letra, em quantas linhas o texto ficou e se ele
passa da caixa. O que vai entre aspas é o seletor, o nome com que o CSS aponta
um elemento. Serve para acertar a arte sem adivinhar: se um botão partiu em duas
linhas, se um cartão ficou mais alto que a tela. Só lê, não grava nada.

**`node scripts/celular/regras.cjs ".frente"`**, da segunda rodada. Mostra todas
as regras de CSS que citam um seletor, nas quatro folhas da página, com a folha,
a linha e a condição de tela de cada uma. Serve para ver o que as outras folhas
já dizem de um bloco antes de mexer nele. Não abre o navegador.

**`node scripts/celular/animacoes.cjs`**, da segunda rodada. Para em cada seção
da página, em 390 px de largura, e diz quais animações estão rodando, com o nome
de cada uma e a peça em que ela roda: na tela, fora da tela (acima ou abaixo) ou
de lado, que é o caso do cartão de uma fileira que espera o gesto. A ferramenta
do peso (`scripts/sonda/peso.cjs`) só dá a conta de quantas rodam fora da tela:
esta diz quais são. Com `--largura 1440`, no computador. Com
`--paradas plataforma,depoimento`, só aquelas seções. Só lê, não grava nada.

**`node scripts/foto.cjs --largura 390 --altura 844`** fotografa a primeira tela
nesse tamanho. Com `--seletor "#planos"`, uma seção, tela por tela. Com
`--telas`, a página inteira. As fotos saem em `.tmp/fotos/`.

As que fotografam e medem usam o Chrome do computador, com a tela no tamanho
pedido, e não um celular de verdade: mostram o arranjo da página, e não o toque,
o gesto do dedo nem as barras do navegador do celular. Todas rodam em Node, que
este computador não tem instalado (TAREFAS 1.11).

À mão, basta estreitar a janela do navegador: até 640 px de largura para ver o
celular, e entre 641 e 960 px para ver o tablet.

## Para quem for mexer

- **Medida ou arrumação nova de celular e de tablet entra no
  `celular/celular.css`,** no bloco da arte certa. Os blocos de celular do
  `css/style.css` continuam valendo como base: o tamanho do título do topo e dos
  títulos de seção, a variável `--cel`, que só existe até 640 px, e o celular
  deitado.
- **Cor só por variável** do `tema/tema.css`. Nenhuma cor nova escrita na folha,
  fora os nomes das cores do sistema no bloco do alto contraste do Windows, no
  fim dela.
- **Nada some.** Todo elemento do computador continua na página. No celular, o
  que desliza de lado mostra a ponta do cartão seguinte e tem uma aba ou um
  ponto para cada cartão.
- **Alvo de toque com 44 px ou mais,** também nas abas.
- **O que cresce com a tela usa a `--cel`,** na forma `calc(a + var(--cel) * b)`:
  `a` é o valor numa tela de 360 px e `a + b`, o de 640 px. Assim o título do
  topo, os títulos de seção e o preço dos planos chegam a 640 px no tamanho do
  tablet, sem salto de letra na virada.
- **Sem regra dentro de regra e sem endereço fora de `assets/`.** O gerador do
  pacote do site lê o arquivo, e para quando encontra uma das duas coisas. Um
  `@media` dentro do `@media` da folha pode: é assim que ela separa o celular do
  tablet.
- **A ordem dentro da folha:** primeiro o bloco do tablet, depois o do celular,
  cada um na ordem da página. Depois do bloco grande vêm duas condições só do
  celular: no toque, as fileiras deslizam sem a barra de rolagem; e no alto
  contraste do Windows, a aba e o ponto da vez ganham as cores de seleção do
  sistema, e o cartão de cada situação do problema ganha uma borda e um fio
  entre a situação e a solução, porque esse modo apaga os fundos.
- **A fileira com a altura do cartão da vez** leva `--altura: da-vez` na lista,
  e cada cartão dela leva `max-height: var(--altura-da-vez, none)` com
  `overflow: clip`, que corta o que passa da caixa. Quem escreve a
  `--altura-da-vez` é o `interface/celular.js`, que mede a altura que cada
  cartão teria sozinho: até o pé do último filho que ocupa lugar, mais o respiro
  e a borda de baixo. Hoje só a fileira dos planos é assim. Se a medida sair
  menor que o cartão, ele corta o próprio pé, e some texto do plano: mexeu no
  conteúdo de um plano ou no respiro do cartão, rodar
  `node scripts/celular/fileira.cjs --lista ".planos__lista"`.
- **Medida de cartão numa fileira se tira pelo lugar no layout** (`offsetLeft`,
  `offsetTop`), e não pela caixa na tela (`getBoundingClientRect`). Quando a
  janela muda de tamanho, o `interface/adaptacao.js` leva cada cartão ao lugar
  novo com um deslocamento animado, e no meio do caminho a caixa na tela ainda
  não diz onde o cartão fica. O `interface/celular.js` media pela caixa na tela
  no começo desta rodada: depois de alargar e estreitar a janela, a parte
  marcada podia ficar no plano errado. Passou a medir pelo layout, as paradas e
  a altura. Ele também confere de novo quando a letra da página termina de
  chegar, porque com outra letra as linhas quebram em outro lugar.
- **O `interface/celular.js` carrega antes do `interface/adaptacao.js`.** O
  `adaptacao.js` repõe no lugar o trecho que estava sendo lido quando a janela
  muda de tamanho. As abas e os pontos ocupam altura: precisam ser criados, ou
  tirados, antes dessa conta. Com a ordem trocada, a leitura sairia do lugar
  quando a janela cruzasse 640 px.
- **O `interface/celular.js` é o único arquivo de `interface/` que cria
  elementos.** Ele os tira quando a tela deixa de ser a do celular e quando a
  página é desligada, como o site da Homio faz ao trocar de página.
- **Fileira nova entra em três lugares:** no grupo "As fileiras" da folha, com a
  variável `--desliza`; na lista `FILEIRAS` do `interface/celular.js`; e nas
  duas ferramentas que guardam os nomes das fileiras, o
  `scripts/celular/fileira.cjs` e o passo 6 do `scripts/firefox/firefox.cjs`.
- **Os cartões de uma fileira já chegam acesos,** sem a entrada ao rolar. Os que
  estão para fora da tela, à direita, não podem esperar a entrada
  (`interface/revelar.js`) para aparecer. O que há dentro de cada cartão
  continua esperando ele chegar à vista. A parte roxa de cada situação do
  problema é exceção: tem regra própria para já vir à vista, porque é a ponta
  roxa do cartão seguinte que convida a deslizar.
- **No tablet, na Plataforma, quem se move ao aparecer é a linha,** que se
  desenha a partir do número. O número não cresce, como faz no computador: ali
  ele é a ponta da linha.
- **As ferramentas de conferência conhecem as fileiras:**
  - a conferência geral (`scripts/conferir/roteiro.js`, função
    `percorrerFileira`) passa cartão por cartão, como o dedo faria, e confere
    que cada um cabe inteiro na tela ao chegar, que a ponta do segundo aparece
    com a fileira no começo, que a aba ou o ponto marcado é o do próprio cartão
    e que nenhum cartão corta o próprio pé. Fileira sem aba e sem ponto é
    acusada. Nos planos ela confere também que a fileira abre no plano em
    destaque e que a altura acompanha o plano da vez, sem pé vazio de mais de
    3 px;
  - a sonda das larguras (`scripts/sonda/sonda3.cjs`) não acusa o cartão que
    espera o gesto dentro de uma fileira, nem o que há dentro dele, enquanto a
    fileira desliza de fato e cabe na janela. Texto que sai do próprio cartão
    continua sendo acusado;
  - os defeitos plantados (`scripts/conferir/plantados.cjs`) têm quatro provas
    disso. Duas são cobradas da sonda das larguras: a `o`, em que a fileira das
    frentes fica sem poder deslizar, e a `o2`, em que o nome de um plano fica
    mais largo que o cartão. A varredura não serve de prova aqui, porque deixa
    passar o que uma seção com corte lateral esconde. As outras duas são
    cobradas do `scripts/celular/fileira.cjs`: a `o3`, em que o plano da vez
    sai cortado no pé, e a `o4`, em que o plano em destaque volta a ter pé
    vazio. A cópia sem defeito, o controle, passa também pelo `fileira.cjs`;
  - a ferramenta dos navegadores (`scripts/navegadores/roteiro.cjs`) desliza
    cada fileira até os blocos que esperam o gesto antes de contar as entradas
    da página, e conta como "à vista" só o que tem área na tela, e não a ponta
    de um cartão. Ela guarda uma cópia da lista de blocos que o
    `interface/descanso.js` pausa fora da tela: mudou uma, mudar a outra;
  - a ferramenta do Firefox (`scripts/firefox/firefox.cjs`, passo 6) confere, só
    até 640 px, que as quatro fileiras deslizam, têm uma aba ou um ponto por
    cartão, que a marca acompanha até o último, que a foto do financeiro cobre
    a janela dela e que nenhum dos três planos fica com o pé cortado nem vazio;
  - a prova do pacote (`scripts/site-novo/provar.cjs`) foi adaptada num ponto
    só, a conferência de texto cortado em inglês, e nunca rodou com a arte
    (TAREFAS 2.8).
- **Depois de mexer,** valem os passos do [CLAUDE.md](../CLAUDE.md) para quem
  muda a página e o layout, mais `node scripts/celular/fileira.cjs`. O pacote
  precisa ser refeito (`node scripts/site-novo/gerar.cjs`), porque o
  `estilo.css` dele sai também desta folha, e o `interface/celular.js` vai junto
  como módulo.

**Pasta nova da página entra nas listas das ferramentas.** A pasta `celular`
entrou nas listas das ferramentas que copiam ou servem a página. Quem criar
outra pasta de página precisa pôr nas mesmas:

| Arquivo | Lista | Para que serve |
| --- | --- | --- |
| `scripts/idioma/ingles.cjs` | `PASTAS` | as pastas cujo endereço ganha `../` na página em inglês, que mora uma pasta abaixo |
| `scripts/idioma/copia.cjs` | `PASTAS` | o que vai para a cópia em que o `index.html` é o inglês |
| `scripts/conferir/plantados.cjs` | `DA_PAGINA` | o que vai para a cópia em que se planta um defeito |
| `scripts/navegadores/plantado.cjs` | `DA_PAGINA` | a mesma lista, na prova da rolagem que recua |
| `scripts/site-novo/gerar.cjs` | `FOLHAS` | as folhas de onde sai o `estilo.css` do pacote: as de `tema/`, `css/`, `interface/` e `celular/`. O gerador para se o `index.html` pedir uma lista de folhas diferente desta |
| `scripts/site-novo/js.cjs` | `FOLHA` | o nome de folha citado num comentário de `interface/`, que no pacote vira `estilo.css` |

**Arquivo novo de `interface/` entra em três lugares,** na mesma ordem: nos
`<script>` do `index.html`, em `PARTES` (`scripts/site-novo/gerar.cjs`) e em
`scripts/site-novo/moldes/index.js`. O gerador para se os três não disserem a
mesma coisa. Foi assim que o `celular.js` entrou.

## A régua de avaliação

A pesquisa fechou numa régua de 29 perguntas, para avaliar uma página no celular
e no tablet. Foi com ela que a primeira arte foi lida de novo, e é com ela que a
segunda é comparada acima. As perguntas vão copiadas como estão na pesquisa, com
o grupo de cada uma.

| Nº | Grupo | Pergunta |
| --- | --- | --- |
| 1 | Leitura | Nenhum texto abaixo de 12 px [30]? |
| 2 | Leitura | Linhas com até 75 caracteres, inclusive no tablet deitado [22] [46]? |
| 3 | Leitura | Altura de linha do corpo de 1,5 ou mais [28]? |
| 4 | Leitura | Com o espaçamento de texto da WCAG forçado, nada corta [9]? |
| 5 | Toque | Todo alvo tem 24 por 24 px ou folga equivalente [1]? |
| 6 | Toque | Botões e controles têm 44 por 44 px ou mais [2] [32]? |
| 7 | Toque | Há uns 8 px entre alvos vizinhos [20]? |
| 8 | Toque | Campos com fonte de 16 px, rótulo acima e uma coluna [23] [47]? |
| 9 | Toque | Cada campo abre o teclado certo [24]? |
| 10 | Navegação | A 320 px, a página não rola para o lado [3]? |
| 11 | Navegação | Nenhum elemento com foco fica todo coberto por barra fixa [10] [11]? |
| 12 | Navegação | A barra do pé respeita a área segura [27] e não cobre o teclado aberto [50]? |
| 13 | Navegação | Cada trilha lateral acaba em 3 a 4 gestos e mostra o próximo item cortado [40]? |
| 14 | Navegação | Nada se move sozinho por mais de 5 s sem pausa [7]? |
| 15 | Navegação | Na sanfona, a linha inteira é clicável [45]? |
| 16 | Hierarquia | O preço de cada plano aparece sem tocar nem rolar para o lado [52]? |
| 17 | Hierarquia | Planos empilhados ou em até 2 colunas [39] [52]? |
| 18 | Hierarquia | Mesmo conteúdo e mesmos títulos do computador [14]? |
| 19 | Hierarquia | O layout se sustenta de 600 a 839 px e de 840 em diante [34]? |
| 20 | Desempenho | Percentil 75 no celular: LCP até 2,5 s, INP até 200 ms, CLS até 0,1 [16] [17]? |
| 21 | Desempenho | Imagem do LCP no HTML, sem carga adiada [18], e toda imagem com `width` e `height` [19]? |
| 22 | Acessibilidade | Contraste de 4,5 para 1 no texto, 3 para 1 no texto grande [4] e nos componentes [12]? |
| 23 | Acessibilidade | Funciona em pé e deitada [5]? |
| 24 | Acessibilidade | Com "reduzir movimento" ligado, a animação não essencial para [6] [8]? |
| 25 | Acessibilidade | Zoom liberado, e texto até 200% sem perda [12] [13]? |
| 26 | Identidade visual | Tapando a marca, o texto só serve a este produto [63]? |
| 27 | Identidade visual | Há uma seção fora do centro, e os cartões não são todos iguais [61] [63]? |
| 28 | Identidade visual | Um só raio e um só estilo de ícone, sem gradiente roxo e azul [61] [62]? |
| 29 | Identidade visual | O produto real aparece [63]? |

Os termos da régua:

- **WCAG:** as diretrizes de acessibilidade para páginas da web, do W3C, o
  consórcio que cuida dos padrões da web.
- **Alvo:** a área que responde ao dedo, como um botão, um link ou a linha de
  uma pergunta.
- **Área segura:** a parte da tela que fica livre dos cantos arredondados, do
  recorte da câmera e das barras do sistema.
- **Trilha lateral:** uma fileira que desliza de lado, como as quatro do
  celular e o carrossel das ferramentas.
- **Sanfona:** a lista de perguntas que abrem e fecham.
- **LCP, INP e CLS:** três medidas do Google para a experiência de quem abre uma
  página. LCP é o tempo até o maior elemento da primeira tela aparecer. INP é a
  demora da página em responder a um toque ou a um clique. CLS é o quanto os
  blocos mudam de lugar sozinhos, sem ninguém pedir. "Percentil 75" quer dizer
  que 75% das visitas ficam dentro do limite.
- **Carga adiada:** a imagem que só é pedida quando chega perto da tela.

## As fontes

A pesquisa consultou 64 endereços, numerados. Aqui estão os 49 que a régua cita
ou que sustentam uma escolha desta página, com o número que cada um tem na
pesquisa: por isso a lista pula números. Seis deles entraram na lista com a
segunda rodada, por tratarem do que ela mudou: [25], [29], [53], [54], [55] e
[57]. O texto completo da pesquisa ficou numa pasta temporária da sessão de
trabalho, que pode ser apagada.

"Lida" quer dizer que a página foi aberta. "Via busca" quer dizer que só foi
visto o trecho devolvido pelo buscador: o número citado veio desse trecho.
"Título pelo endereço" quer dizer que o título escrito aqui foi tirado do
endereço, e não copiado da página. Das 49, 20 foram lidas e 29 só foram vistas
no trecho do buscador.

O que cada escolha tem por trás:

| Escolha | Fontes |
| --- | --- |
| A mesma página, no mesmo endereço | [14], lida. [15], via busca |
| Planos empilhados, sem rolar de lado: seguido no tablet, e não no celular desde a segunda rodada | [52] e [39], lidas |
| Depoimentos à vista, e não em carrossel: seguido no tablet, e não no celular desde a segunda rodada | [48] e [57], via busca |
| A fileira de lado, com o fim em 3 ou 4 gestos | [40], via busca |
| A rolagem de lado com encaixe: para lista curta, com botões em HTML | [3], [25] e [29], via busca |
| Começar com as dúvidas fechadas, que a página não segue | [38], lida |
| O tamanho do alvo de toque: 24 por 24 px de piso [1], 44 por 44 no nível AAA da WCAG, um degrau acima do AA [2], e cerca de 48 com 8 de folga no Google [20] | [1] e [2], via busca. [20], lida |
| O botão fixo no pé da tela: ficou de fora na primeira rodada e entrou na segunda, como atalho | [27], [41] e [50], lidas. [10], [11], [49], [53], [54], [55] e [56], via busca |
| O tamanho da letra: 12 px de piso e 11 pontos de mínimo na Apple | [30] e [32], lidas |
| Os sinais de modelo pronto ou de inteligência artificial | [61], [62] e [63], lidas. São opinião de designers |

### W3C (todas via busca)

- [1] Understanding Success Criterion 2.5.8: Target Size (Minimum). <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>
- [2] Understanding Success Criterion 2.5.5: Target Size (Enhanced). <https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html>
- [3] Understanding Success Criterion 1.4.10: Reflow. <https://www.w3.org/WAI/WCAG21/Understanding/reflow.html>
- [4] Understanding Success Criterion 1.4.3: Contrast (Minimum). <https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>
- [5] Understanding Success Criterion 1.3.4: Orientation. <https://www.w3.org/WAI/WCAG21/Understanding/orientation.html>
- [6] Understanding Success Criterion 2.3.3: Animation from Interactions (critério de nível AAA). <https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html>
- [7] Understanding Success Criterion 2.2.2: Pause, Stop, Hide. <https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide.html>
- [8] C39: Using the CSS prefers-reduced-motion query to prevent motion. <https://www.w3.org/WAI/WCAG21/Techniques/css/C39>
- [9] Understanding Success Criterion 1.4.12: Text Spacing. <https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html>
- [10] Understanding Success Criterion 2.4.11: Focus Not Obscured (Minimum). <https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html>
- [11] F110: Failure of Success Criterion 2.4.11 Focus Not Obscured (Minimum) due to a sticky footer or header completely hiding focused elements. <https://www.w3.org/WAI/WCAG22/Techniques/failures/F110.html>
- [12] Web Content Accessibility Guidelines (WCAG) 2.2, critérios 1.4.4 e 1.4.11. <https://www.w3.org/TR/WCAG22/>
- [13] Meta viewport allows for zoom (regra de teste; só o título foi visto). <https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/>

### Google: Search Central, web.dev e Chrome for Developers

- [14] Mobile-first Indexing Best Practices (lida). <https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing>
- [15] Announcing mobile first indexing for the whole web, de 2020 (via busca). <https://developers.google.com/search/blog/2020/03/announcing-mobile-first-indexing-for>
- [16] Web Vitals (via busca). <https://web.dev/articles/vitals>
- [17] How the Core Web Vitals metrics thresholds were defined (via busca). <https://web.dev/articles/defining-core-web-vitals-thresholds>
- [18] Optimize Largest Contentful Paint (lida; título pelo endereço). <https://web.dev/articles/optimize-lcp>
- [19] Optimize Cumulative Layout Shift (lida; título pelo endereço). <https://web.dev/articles/optimize-cls>
- [20] Accessible tap targets (lida). <https://web.dev/articles/accessible-tap-targets>
- [22] Typography, do curso Learn Responsive Design (lida). <https://web.dev/learn/design/typography>
- [23] Design basics, do curso Learn Forms (lida). <https://web.dev/learn/forms/design-basics>
- [24] Sign-in form best practices (via busca). <https://web.dev/articles/sign-in-form-best-practices>
- [25] Well-controlled scrolling with CSS Scroll Snap (via busca). <https://web.dev/articles/css-scroll-snap>
- [27] Adapt to the form factor, do Modern Web Guidance (lida). <https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation>
- [28] Typography, do Modern Web Guidance (lida). <https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography>
- [29] Build a carousel, do Modern Web Guidance (via busca). <https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/carousel>
- [30] Lighthouse, auditoria de tamanho de fonte legível (lida; título exato não anotado). Acusava a página com 40% ou mais do texto abaixo de 12 px; a própria página avisa que a auditoria saiu no Lighthouse 13. <https://developer.chrome.com/docs/lighthouse/seo/font-size>

### Apple e Android

- [32] Accessibility, das Human Interface Guidelines (lida). <https://developer.apple.com/design/human-interface-guidelines/accessibility>
- [34] Use window size classes (lida). <https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes>

### Nielsen Norman Group e Baymard

- [38] Accordions on Mobile, de 31/05/2015 (lida). <https://www.nngroup.com/articles/mobile-accordions/>
- [39] Mobile Tables: Comparisons and Other Data Tables, de 17/09/2017 (lida). <https://www.nngroup.com/articles/mobile-tables/>
- [40] Carousels on Mobile Devices (via busca). <https://www.nngroup.com/articles/mobile-carousels/>
- [41] Sticky Headers: 5 Ways to Make Them Better, de 04/04/2021 (lida). <https://www.nngroup.com/articles/sticky-headers/>
- [45] Strategic Design for FAQs, relatório em PDF (via busca). <https://media.nngroup.com/media/reports/free/Strategic_Design_for_Frequently_Asked_Questions.pdf>
- [46] Readability: The Optimal Line Length, de 10/05/2022 (lida). <https://baymard.com/blog/line-length-readability>
- [47] Field Label UX: Place Labels Above the Field (via busca). <https://baymard.com/blog/mobile-form-usability-label-position>
- [48] 10 UX Requirements for Homepage Carousels (via busca). <https://baymard.com/blog/homepage-carousel>
- [49] What is a Banner UI Element? Definition & Design Usage (via busca; a estimativa é de 15 a 20% da tela do celular tomada por uma faixa fixa). <https://baymard.com/blog/banner-ui>

### Smashing Magazine, A List Apart, UXmatters e testes de fornecedores

- [50] Designing Sticky Menus: UX Guidelines, de 12/05/2023 (lida). <https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/>
- [52] Designing Effective Pricing Plans UX, de 06/07/2022 (lida). <https://www.smashingmagazine.com/2022/07/designing-better-pricing-page/>
- [53] The Thumb Zone: Designing For Mobile Users, de 2016 (via busca). <https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/>
- [54] How We Hold Our Gadgets (via busca). <https://alistapart.com/article/how-we-hold-our-gadgets/>
- [55] Design for Fingers and Thumbs Instead of Touch, de 2013, e Design for Fingers, Touch and People, Part 3, de 2017 (via busca; a contestação à zona do polegar está num destes dois, o buscador não disse em qual). <https://www.uxmatters.com/mt/archives/2013/11/design-for-fingers-and-thumbs-instead-of-touch.php> e <https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php>
- [56] Dois testes de fornecedores sobre botão fixo (via busca; evidência fraca: um deles mediu mais cliques e 18% menos receita por visitante). <https://conversion-rate-experts.com/sticky-cta-win-report/> e <https://blendcommerce.com/blogs/ab-tests-shopify/better-placed-sticky-add-to-cart-product-page-conversion>
- [57] Is There Such A Thing As Too Much Social Proof?, de 2019 (via busca). <https://www.smashingmagazine.com/2019/09/too-much-social-proof/>

### Textos sobre aparência genérica ou de inteligência artificial

- [61] How to fix the AI-generated look in your frontend, de 18/05/2026 (lida; título pelo endereço). <https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh>
- [62] 60 signs of AI slop in UI design, de 18/12/2026 (lida). <https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design>
- [63] Artigo sobre site que não pareça gerado por inteligência artificial, de 21/08/2026, atualizado em 23/12/2026 (lida; título pelo endereço). <https://21st.dev/blog/website-not-look-ai-generated>

## Os limites da pesquisa

- **Foi feita em 25/12/2026, à tarde, com buscas genéricas.** A segunda rodada
  não pesquisou de novo: releu a mesma pesquisa.
- **Mais da metade das fontes desta lista só foi vista no trecho do buscador.**
  Todas as do W3C estão nesse grupo: os números da WCAG, como os 24 e os 44 px
  do alvo de toque, vieram do trecho, e não da página. Também só no trecho: a
  referência dos 3 ou 4 gestos da fileira [40], a da linha inteira clicável nas
  dúvidas [45], que a régua usa, a de que nada vital deve existir só num
  carrossel [48] e as da rolagem de lado com encaixe [25] [29].
- **Há conclusões que são de quem pesquisou,** e não frase de fonte. A pesquisa
  as marca como interpretação. Três pesam nesta página: a de fazer a camada do
  celular em CSS, no mesmo HTML e no mesmo endereço; a de que três depoimentos
  cabem empilhados; e a de que o texto corrido deve ter de 16 a 18 px.
- **Duas páginas não abriram.** O Material 3, que é o guia de desenho de
  interfaces do Google, não abriu na leitura direta, e uma página de antipadrões
  de desenho devolveu erro 410, o aviso de que ela foi tirada do ar.
- **O que a pesquisa não achou:** estudo do Nielsen Norman Group ou da Baymard
  sobre botão fixo no pé da tela, e número para o espaço entre seções e para a
  altura de linha de título.
- **Os textos sobre aparência de modelo pronto ou de inteligência artificial,
  [61], [62] e [63], são opinião de designers, sem teste com usuários.** Servem
  como lista de sinais a evitar. Não provam que uma página parece, ou não
  parece, feita por inteligência artificial. A primeira arte os seguiu de perto,
  e foi rejeitada por quem pediu o trabalho.

## Como foi conferido

### A segunda rodada

Durante o desenho, a arte nova foi olhada em foto e medida, com as ferramentas
da pasta `scripts/celular/`:

- **As pranchas da página inteira,** em 390 por 844: 13 telas, contra 21 da
  primeira arte. Também em 360 de largura: 15 telas.
- **As fotos das quatro fileiras, cartão por cartão,** em 390 px, e as das
  frentes também em 320 e em 430 px. Na última vez em que cada uma rodou, a
  ferramenta achou quatro, cinco, três e três cartões, com a aba ou o ponto do
  próprio cartão marcado em cada parada.
- **Medidas avulsas de peças,** em larguras de 320 a 540 px, e os dois botões do
  topo em nove larguras, até 640 px: lado a lado, cada um numa linha, de 360 px
  para cima, e um embaixo do outro em 320 e em 344 px.
- **A fileira dos planos com a altura da vez,** em 390 px: 533 px no Start,
  457 px no Core e 535 px no Max, e a página inteira com 9.255 px de altura,
  contra 9.334 px antes da mudança.
- **As animações que rodam fora da tela,** na largura de celular. Com a página
  parada na seção seguinte às Reservas diretas, 15 animações rodavam fora da
  tela: eram desenhos em laço dos cartões dessa seção. Depois que o desenho de
  cada cartão virou um bloco de descanso próprio, nenhuma. Parada na Plataforma,
  em 390 px, a ferramenta do peso ainda conta cerca de 38 animações rodando e
  35 fora da tela. Não são da arte nova: é o rodízio de cores do calendário do
  topo, que segue enquanto os últimos 25 px do calendário estão na tela, atrás
  do cabeçalho fixo. Uma cópia da página do commit de 24/12/2026, medida com a
  ferramenta nova (`animacoes.cjs`), deu 43 rodando e 40 fora
  ([decisão do movimento](movimento.md), "O que pausa fora da tela").

Isso é olhar e medir durante o trabalho, e não a rodada de conferência. A rodada
com a arte pronta (a conferência geral, a varredura, a sonda das larguras, os
casos, o peso, o Firefox e os defeitos plantados) está no
[ENTREGA.md](../ENTREGA.md), seção 8, "A segunda rodada da arte do celular", com
o que cada ferramenta deu e o que não rodou. Em resumo: a conferência geral deu
50 de 50, a varredura e a sonda das 83 larguras saíram limpas, os casos não
acusaram defeito, e os defeitos plantados deram 29 provas como deviam. O Chrome
imitando iPhone 12 Pro, Galaxy Z Fold 5 fechado e iPad Mini passou em todas as
conferências, com o computador ocupado, o que tira o valor dos quadros por
segundo. O Firefox falhou uma vez numa conferência, com o computador ocupado, e
passou na repetição. A medição no WebKit, que é o motor do Safari, foi
interrompida pelo mesmo motivo: a arte nova não foi vista nele (TAREFAS 0.10).

### A primeira rodada

Conferido em 25/12/2026, à tarde, com a primeira arte e a página servida desta
pasta. Os números desta parte são dela, e não valem para a arte nova do celular.
O navegador é o Chrome sem janela, a não ser onde a linha diz outro. As
ferramentas rodaram com o Node portátil (TAREFAS 1.11).

| Conferência | Como se roda | O que deu, na primeira rodada |
| --- | --- | --- |
| Página em inglês | `node scripts/idioma/ingles.cjs` | Em dia, com 562 textos |
| Pacote do site | `node scripts/site-novo/gerar.cjs` | 31 arquivos. Mudou um, o `estilo.css`, que passou a levar a arte |
| Conferência geral | `node scripts/conferir/conferir.cjs` | 50 de 50. No celular, os seis cartões cabiam inteiros na tela ao deslizar a fileira, e a ponta do segundo ficava à vista |
| Varredura | `node scripts/varrer/varrer.cjs` | Nove larguras, de 320 a 1920 px: nenhum achado de transbordo, contraste, toque ou foco |
| Sonda das larguras | `node scripts/sonda/sonda3.cjs larguras` | 83 larguras, de 1920 a 280 px: nenhuma com transbordo ou texto cortado, e nenhum salto de letra. A frente da Plataforma passava de 3 para 2 colunas em 960 px e de 2 para 1 em 640 px |
| Firefox 162, sem janela | `node scripts/firefox/firefox.cjs` | 78 de 78, em português e em inglês. Ele aceita `text-wrap: balance` e não aceita `pretty` |
| Casos | `node scripts/varrer/casos.cjs` | 23 medidas de 14 casos: 20 certas e as duas notas de sempre. O caso da rolagem num celular lento acusou 29 quadros lentos em 168, rodando junto com outras duas provas. Repetido sozinho, passou: 16 em 213 |
| Peso das animações | `node scripts/sonda/peso.cjs` e `node scripts/sonda/peso.cjs 390 4` | Com a página parada em cada seção: de 54 a 60 quadros por segundo em 1440 px, e de 59 a 60 em 390 px, com o processador quatro vezes mais lento. Parada na Plataforma, a ferramenta contava 36 e 43 animações fora da tela: é o calendário do topo dentro da folga de 50 px, como já estava no `ENTREGA.md`. Os 45 quadros por segundo rolando em 390 px não valem: o Firefox rodava junto |
| Defeitos plantados | `node scripts/conferir/plantados.cjs` | 25 provas, todas como deviam, com a prova `o`, que era nova |
| Chrome como iPhone 12 Pro | `node scripts/navegadores/navegadores.cjs chrome --aparelhos iphone-12-pro --sem-reduzir --sem-fotos` | 48 de 48. De 50 a 60 quadros por segundo em cada momento: 50 na entrada do topo, 58 rolando com o dedo e 60 rolando a página inteira |
| WebKit de teste, como iPhone 12 Pro e como iPad Mini | `node scripts/navegadores/navegadores.cjs webkit --aparelhos iphone-12-pro,ipad-mini --telas --sem-reduzir` | 8 de 8 em cada aparelho: nenhum erro de JavaScript e nenhuma parada com a página mais larga que a tela. É o motor do Safari na versão para Windows, e não o Safari. Os quadros por segundo dele não valem: ali ele desenha sem a placa de vídeo |
| Prova da ferramenta dos navegadores | `node scripts/navegadores/plantado.cjs` | As duas ferramentas acusaram a rolagem que recua, plantada numa cópia da página |

**A ferramenta dos navegadores foi ajustada no meio daquela rodada.** Na
primeira passada do WebKit ela acusou quatro dos seis cartões de Reservas como
"sem entrar": eram os que esperavam o gesto na fileira. O roteiro
(`scripts/navegadores/roteiro.cjs`) passou a deslizar a fileira até cada um
antes de contar as entradas da página. Repetida como iPhone 12 Pro, no WebKit e
no Chrome: as 66 entradas, com a nota de que quatro foram buscadas assim.

**As fotos olhadas.** As pranchas da primeira arte, em `.tmp/celular/`: 390 px
(`v3-390`), 320 px (`v3e-320`), 700 px (`v3m-700`) e 768 px (`v3t-768`). As de
700 e de 768 px continuam mostrando o tablet de hoje. As de 768 px são de antes
do último conserto da primeira arte, o do número da frente, que só aparecia no
celular. No Firefox, a Plataforma em 390 px, em português e em inglês. No WebKit
de teste, as folhas de fotos do iPhone 12 Pro (23 telas) e do iPad Mini (17
telas), tiradas depois dele.

### A régua, pergunta por pergunta, na primeira rodada

São 20 respostas "sim", 3 "não", 1 "em parte", 2 perguntas que não se aplicavam
à página e 3 sem resposta, por falta de teste ou de dado. As perguntas estão em
"A régua de avaliação", acima. As respostas valem para a primeira arte: no
tablet continuam valendo, e as que mudaram no celular estão em "A régua, de
novo".

| Nº | Resposta | Em que se apoia |
| --- | --- | --- |
| 1 | Não | Dentro dos desenhos das janelas há letras de 10 e 11 px, que vêm do desenho do computador (TAREFAS 1.21) |
| 2 | Sim | No tablet, a introdução das seções, os depoimentos e os perfis param em cerca de 70 letras por linha. O tablet deitado tem mais de 960 px e usa a arrumação do computador |
| 3 | Sim | O texto corrido tem entrelinha de 1,6, e a situação de cada balão passou a 1,5 |
| 4 | Sem resposta | Não foi testado |
| 5 | Sim | A varredura mede, no celular, a área de toque de link, botão, pergunta e controle, com mínimo de 44 px: nenhum achado. Ela deixa de fora o link no meio de uma frase, como a WCAG deixa |
| 6 | Sim | A mesma medida da pergunta 5 |
| 7 | Sim | Entre os dois botões do topo havia 2 px. Ficaram 8 px |
| 8 | Sim | O único campo da página é o controle da diária, com o rótulo acima, numa coluna |
| 9 | Não se aplica | Não há campo de digitar |
| 10 | Sim | Varredura em 320 px e sonda até 280 px: a página não rola para o lado |
| 11 | Sim, depois de um conserto | A única barra fixa era o cabeçalho. Link, botão e pergunta já paravam abaixo dele ao receber o foco. O controle da diária parava atrás dele, voltando com Shift+Tab: consertado e medido de novo (ponto 11 de "O que a leitura pela régua mudou") |
| 12 | Não se aplica | A página não tinha barra no pé |
| 13 | Não | A fileira dos seis cartões tinha cinco paradas num celular de 390 px, e o carrossel das ferramentas tem 12 fichas. As duas mostravam a ponta do item seguinte |
| 14 | Não | O carrossel das ferramentas, as cenas dos seis cartões e o calendário do topo andam sozinhos, sem botão de pausa. Param fora da tela e com "reduzir movimento", e o carrossel para com o dedo em cima (TAREFAS 1.19) |
| 15 | Sim | A pergunta inteira é o botão |
| 16 | Sim | Os três planos ficavam à vista, um embaixo do outro, com o preço ao lado do nome |
| 17 | Sim | Empilhados, no celular e no tablet |
| 18 | Sim | O HTML é o mesmo do computador |
| 19 | Sim | Fotos em 700 e em 768 px, e a sonda nas 83 larguras |
| 20 | Sem resposta | É medida de visitas reais, que a página com a arte ainda não tem |
| 21 | Sim | As quatro imagens da página têm `width` e `height`. Na primeira tela só há o logo, sem carga adiada. A única imagem com carga adiada é a tela do financeiro, que fica abaixo |
| 22 | Sim | A varredura mede o contraste nas nove larguras: nenhum achado |
| 23 | Sim | Em pé vale a arte. O celular deitado fica com a arrumação de 22/12/2026, e o tablet deitado, com a do computador |
| 24 | Sim | Com "reduzir movimento", a linha do número aparece pronta e os movimentos sem fim param |
| 25 | Sem resposta | O zoom está liberado: a página não o bloqueia. O texto a 200% não foi testado |
| 26 | Sim | Os textos são os do Aura e falam de hospedagem, reservas e repasses |
| 27 | Sim | A Plataforma saía pela borda da tela, alternando o lado. A conversa ia e vinha. Os depoimentos recuavam um para cada lado, e o primeiro era roxo cheio |
| 28 | Em parte | Três raios de canto, por regra, e um estilo de ícone. O degradê roxo continua em dois lugares que vêm do computador: o fio da legenda e a borda das fichas das ferramentas |
| 29 | Sim | As janelas mostram telas do sistema, e a frente 01 traz a tela real do financeiro |

### Depois do conserto do foco, na primeira rodada

O conserto do foco do controle da diária mudou uma palavra do `css/style.css`,
no fim da primeira rodada. Depois dele foram repetidos:

- a página em inglês: em dia, com 562 textos;
- a conferência geral: 50 de 50;
- o pacote do site: 31 arquivos, mudou o `estilo.css`;
- os casos de teclado (`menu-teclado`, `duvida-teclado` e `conta-teclado`):
  cinco medidas, nenhum defeito;
- o Firefox sem janela: 78 de 78.

As outras conferências da tabela são de antes dele. A mudança só diz onde a
rolagem para quando o controle recebe o foco: não mexe em largura, em cor nem em
movimento. A medida do defeito e do conserto foi feita por um comando avulso, e
ainda não há ferramenta na pasta que confira isso (TAREFAS 2.7).

### O que não foi conferido

- **Safari e celular de verdade.** Não há ferramenta aqui (TAREFAS 0.9). O
  WebKit de teste é o motor do Safari numa versão para Windows. Com a arte nova
  há mais a ver no aparelho: o deslizar das fileiras com o dedo, o atalho perto
  da barra do sistema e a letra menor.
- **A arte nova no WebKit de teste e no Firefox imitando celular.** A medição
  foi interrompida na noite de 25/12/2026, porque o computador estava ocupado
  por outros programas. O WebKit só viu a primeira arte (TAREFAS 0.10).
- **O Firefox com a janela aberta e o Firefox do Android.** Ele só foi visto
  sem janela.
- **As perguntas 4 e 25 da régua:** o espaçamento de texto da WCAG forçado e o
  texto a 200%.
- **O foco do teclado perto do atalho.** A regra existe na folha, e nenhuma
  ferramenta a mede (TAREFAS 2.7).
- **As fileiras e o atalho com um leitor de tela** (TAREFAS 0.4).
- **O pacote do site numa cópia do site da Homio**
  (`node scripts/site-novo/provar.cjs`). O pacote foi gerado, e não provado
  (TAREFAS 2.8).
- **Uma leitura independente da arte nova.** A primeira arte teve uma. A segunda
  foi revista só por quem a fez e a documentou.

O que mais ficou sem conferir na segunda rodada está no
[ENTREGA.md](../ENTREGA.md), seção 8.
