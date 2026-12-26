# A arte do celular e do tablet

Esta pasta guarda uma folha de estilo, o `celular.css`. Folha de estilo é o
arquivo que diz ao navegador como arrumar e desenhar cada bloco da página. A
página continua uma só: o HTML é o mesmo do computador, com todos os elementos e
no mesmo endereço. Aqui muda só a arrumação e o desenho de cada bloco quando a
tela é estreita. Foi um pedido do dono do projeto, de 25/12/2026.

A folha tem duas artes, uma para cada aparelho:

- **A do celular,** para telas de até 640 px de largura. Foi refeita na noite de
  25/12/2026, depois que o dono do projeto rejeitou a primeira: as peças ficaram
  menores e passaram a se compor lado a lado, em vez de formar uma coluna de
  blocos grandes.
- **A do tablet,** para telas de 641 a 960 px. É a da tarde de 25/12/2026, e não
  mudou.

O porquê de cada escolha, o que a pesquisa recomenda, onde a arte vai contra ela
e o que espera decisão estão em [decisoes/celular.md](../decisoes/celular.md).

## Quando a folha vale

- **Em tela de até 960 px de largura,** em pé, ou de até 960 px de largura com
  mais de 500 px de altura. Vale pelo tamanho da tela, e não pelo tipo de
  aparelho: uma janela de computador estreitada mostra a mesma arte.
- **Celular até 640 px, tablet de 641 a 960 px.** Cada arte tem o seu bloco
  dentro da folha, e uma não mexe na outra.
- **O celular deitado fica fora.** É a tela deitada com até 500 px de altura.
  Ele continua com a arrumação do `css/style.css`.
- **Só em tela.** Na impressão a folha não entra.
- **Depois das outras folhas.** O `index.html` liga esta folha depois do
  `css/style.css` e do `interface/interface.css`. Quando duas regras têm o mesmo
  peso, vale a que vem depois. Sem ela, a página volta ao celular de antes, que
  era a coluna do computador empilhada.

## O celular, bloco por bloco

| Bloco | Como fica, até 640 px |
| --- | --- |
| A página | As seções ficam mais juntas. O nome de cada seção, que fica acima do título (a tarja), vira uma linha pequena, em maiúsculas, com um traço na frente. A introdução fica um ponto menor |
| Topo | O bloco escuro acaba em curva. Os dois botões ficam lado a lado e dividem a linha. Em telas de até uns 350 px eles não cabem assim: o segundo desce, e cada um ocupa a linha toda. O calendário fica inteiro dentro da tela |
| Plataforma | As quatro frentes são cartões que deslizam de lado, com uma aba para cada uma. Em cada cartão: o número e o nome em cima, o texto e, no pé, a janela do desenho, de uma borda à outra. Os quatro cartões têm a mesma altura. A linha "Reserva ... Pós-estadia" vira a legenda das abas |
| Reservas diretas | O bloco escuro tem os quatro cantos arredondados. As duas vias da conta ficam lado a lado, cada uma na sua caixa, e a do site próprio leva o verde do valor. Na extranet, o texto e, embaixo, o desenho. Os seis cartões ficam numa grade, todos à vista: um largo, dois meios, um largo, dois meios |
| O problema | Um cartão por situação, deslizando de lado, com pontos embaixo. Em cima, em cinza, o número e a situação. Embaixo, em roxo cheio, a solução |
| Depoimentos | Os três deslizam de lado, com pontos embaixo. O texto é o mesmo do computador, palavra por palavra |
| Para quem | Os três perfis numa lista só, dentro de um cartão, com um fio entre eles. A situação de cada perfil é a etiqueta de cima |
| Ferramentas | As fichas ficam mais estreitas, para a seguinte aparecer mais. O texto de cada uma começa logo abaixo do título |
| Planos | No alto, três partes com o nome e o preço de cada plano: os três se comparam sem deslizar. Embaixo, os cartões deslizam de lado e abrem no Core. A fileira tem a altura do plano que está na tela, e não a do maior: o Core traz menos itens que os vizinhos e ficava com um vazio no pé do cartão. O selo "Mais escolhido" fica no canto do cartão. O onboarding tem borda tracejada, com o preço ao lado do texto |
| Dúvidas | A lista dentro de um cartão branco, com fios finos entre as perguntas |
| Agendar | O cartão fica centralizado, com um botão cheio e o segundo caminho só em letra |
| Atalho | Um botão "Agendar demonstração" flutua no pé da tela. Aparece depois do topo e some quando o cartão de agendar chega. Também some enquanto os cartões dos planos estão na tela, porque ali cada cartão tem o seu botão |

Em telas de até 380 px, o valor do quadro de receita da extranet encolhe um
ponto, e o atalho sai do meio e vai para a esquerda, para não encostar no botão
de voltar ao topo. Em telas com menos de 320 px, como a capa de um celular
dobrável, os valores da conta encolhem para caber lado a lado, e o preço do
onboarding desce para a linha de baixo do texto.

## O tablet, de 641 a 960 px

O topo acaba em curva. A Plataforma fica sem moldura: cada frente abre com uma
linha fina que leva o número, e a janela do desenho sai pela borda da tela, ora
de um lado, ora do outro. O bloco das Reservas diretas ganha os quatro cantos
arredondados, e os seis cartões ficam dois por linha. O problema vira uma
conversa, com a situação num balão à esquerda e a solução respondendo à
direita. Os três depoimentos ficam um embaixo do outro, o primeiro em roxo
cheio e os outros dois recuados, um para cada lado. Até 860 px os perfis viram
pastas, com a aba em roxo. O onboarding tem borda tracejada. As dúvidas ficam
como no computador.

## O que o JavaScript cria no celular

Algumas peças da arte do celular não estão no HTML: são criadas na hora por um
arquivo de JavaScript, o `interface/celular.js`.

- **As abas:** um botão para cada cartão de uma lista que desliza, com o nome do
  cartão. Tocar na aba leva a lista até o cartão dela. Ficam em cima das frentes
  da Plataforma.
- **As partes:** as mesmas abas, com a mesma largura, lado a lado numa caixa só.
  Ficam em cima dos planos, com o nome e o preço de cada um.
- **Os pontos:** um ponto para cada cartão, embaixo da lista, só para mostrar
  onde se está. Ficam nas situações do problema e nos depoimentos. Nessas duas
  listas o teclado entra na própria lista, e as setas a deslizam.
- **O atalho de agendar,** que flutua no pé da tela.

O mesmo arquivo cuida de uma medida, que não é uma peça: **a altura da fileira
dos planos.** Ele mede a altura que cada plano teria sozinho e escreve na lista
a do plano que está na tela. Indo de um plano ao vizinho, a altura vai de uma à
outra junto com o dedo.

Como funciona:

- **Quem decide é a folha de estilo.** A lista que desliza leva a variável
  `--desliza`, com o valor `abas`, `partes` ou `pontos`, e o botão de voltar ao
  topo leva `--atalho: sim`. A lista dos planos leva também `--altura: da-vez`,
  que pede a altura do cartão da vez. O JavaScript lê essas variáveis e cria o
  que elas pedem. Sem a variável (no computador, no tablet, no celular deitado e
  na impressão), nada é criado, e o que já existia sai da página: girar o
  celular ou alargar a janela desfaz tudo.
- **A marca acompanha.** Deslizando com o dedo, a aba ou o ponto do cartão da
  vez acompanha a lista.
- **A altura da vez é uma variável,** a `--altura-da-vez`, que o JavaScript
  escreve na lista dos planos. Cada cartão tem essa altura como teto
  (`max-height`) e corta o que passar dela: enquanto está de lado, o plano mais
  alto fica cortado no pé. O JavaScript confere a medida de novo quando a tela
  muda de tamanho e quando a letra da página termina de chegar, porque com outra
  letra as linhas quebram em outro lugar.
- **Não há texto novo.** O nome de cada aba e o texto do atalho são copiados da
  própria página. Na página em inglês, saem em inglês.
- **Sem JavaScript** as listas deslizam do mesmo jeito, com a barra de rolagem
  do navegador, e não há abas, pontos nem atalho. A variável da altura não
  existe, e os três planos ficam com a altura do maior.
- **Fora da arte do celular,** uma regra do `interface/interface.css` mantém as
  abas, os pontos e o atalho escondidos.
- **A ordem de carga importa.** O `interface/celular.js` carrega antes do
  `interface/adaptacao.js` ([ENTREGA.md](../ENTREGA.md), seção 6).

## Como ver

- **`node scripts/celular/prancha.cjs`** fotografa a página tela por tela, em
  390 por 844, e junta as telas em pranchas, que são imagens com várias telas
  lado a lado. Para o tablet em pé: `--largura 768 --altura 1024`.
- **`node scripts/celular/fileira.cjs`** fotografa, um por um, os cartões de
  cada lista que desliza. A prancha não os alcança: ela rola a página para
  baixo e só vê o cartão que está à vista. A ferramenta junta os cartões de
  cada lista numa imagem e diz quantos achou, a altura deles e qual aba ou
  ponto ficou marcado em cada parada. Confere também o pé do cartão da vez: se
  o conteúdo passa da caixa do cartão (pé cortado) e, na fileira dos planos, se
  a caixa passa mais de 3 px do fim do conteúdo (pé vazio). Sai com código 1 se
  a marca não for a do próprio cartão, se um cartão sair cortado ou se a
  fileira dos planos deixar pé vazio. Com `--lista ".frentes"`, só aquela
  lista.
- **`node scripts/celular/medir.cjs ".hero__acoes .btn" --larguras 320,360,390,430`**
  mede uma peça em várias larguras de tela: a largura e a altura da caixa, o
  tamanho da letra, em quantas linhas o texto ficou e se ele passa da caixa.
  Serve para acertar a arte sem adivinhar. Só lê.
- **`node scripts/celular/regras.cjs ".frente"`** mostra todas as regras de CSS
  que citam um seletor, nas quatro folhas da página, com a linha e a condição
  de tela de cada uma. Seletor é o nome com que o CSS aponta um elemento. Serve
  para ver o que as outras folhas já dizem de um bloco antes de mexer nele. Não
  abre o navegador.
- **`node scripts/celular/animacoes.cjs`** para em cada seção da página, em
  390 px de largura, e diz quais animações estão rodando, com o nome de cada uma
  e a peça em que ela roda: na tela, fora da tela ou de lado, que é o caso do
  cartão de uma lista que espera o gesto. Serve para achar de onde vem a
  animação que roda sem ninguém ver, quando a ferramenta do peso
  (`scripts/sonda/peso.cjs`) acusa uma. Só lê.
- **`node scripts/foto.cjs --largura 390 --altura 844`** fotografa a primeira
  tela nesse tamanho. Com `--seletor "#planos"`, uma seção. Com `--telas`, a
  página inteira. As fotos saem em `.tmp/fotos/`.
- **À mão:** estreitar a janela do navegador até 640 px de largura ou menos para
  ver o celular, e entre 641 e 960 px para ver o tablet.

As outras opções de cada ferramenta estão no começo do arquivo dela. As duas que
fotografam, a prancha e a fileira, gravam em `.tmp/celular/`. Todas rodam em
Node. Fora a `regras.cjs`, usam o Chrome do computador, com a tela no tamanho
pedido. Não são um celular de verdade: mostram o arranjo da página, e não o
toque, o gesto do dedo nem as barras do navegador do celular.

## Regras para mexer

- **Medida ou arrumação nova de celular e de tablet entra aqui,** no bloco da
  arte certa. Os blocos de celular do `css/style.css` continuam valendo como
  base: o tamanho do título do topo e dos títulos de seção, a variável `--cel` e
  o celular deitado.
- **Cor só por variável** do `tema/tema.css`. Nenhuma cor nova escrita aqui. A
  única exceção são as cores do próprio sistema, no bloco do alto contraste do
  Windows, no fim da folha: ali o navegador troca as cores da página pelas que a
  pessoa escolheu no computador, e a folha usa os nomes dessas cores.
- **Nada some.** Todo elemento do computador continua na página. No celular, o
  que desliza de lado mostra a ponta do cartão seguinte e tem uma aba ou um
  ponto para cada cartão.
- **Alvo de toque com 44 px ou mais,** também nas abas. Alvo de toque é a área
  que responde ao dedo.
- **O que cresce com a tela usa a variável `--cel`,** na forma
  `calc(a + var(--cel) * b)`: `a` é o valor numa tela de 360 px e `a + b`, o de
  640 px. É assim que o título do topo, os títulos de seção e o preço dos
  planos chegam a 640 px no tamanho do tablet, e a página não dá salto de letra
  na virada. A `--cel` só existe até 640 px.
- **Lista nova que desliza entra em três lugares:** no grupo "As fileiras" desta
  folha, com a variável `--desliza`; na lista `FILEIRAS` do
  `interface/celular.js`; e nas duas ferramentas que guardam os nomes das
  listas, o `scripts/celular/fileira.cjs` e o passo 6 do
  `scripts/firefox/firefox.cjs`. A conferência geral percorre cada lista dentro
  do item da seção dela (`percorrerFileira`, em `scripts/conferir/roteiro.js`).
- **Cartão de lista que desliza já chega aceso,** sem a entrada ao rolar. Os que
  estão para fora da tela, à direita, não podem esperar a entrada
  (`interface/revelar.js`) para aparecer. O que há dentro do cartão continua
  esperando ele chegar à vista. Peça de dentro que precisa aparecer antes disso,
  como a parte roxa de cada situação do problema, ganha uma regra própria.
- **Duas regras da primeira rodada deixaram de valer no celular:** "a letra de
  leitura não muda de tamanho" e "a arte não soma caixa". O dono do projeto
  pediu peças menores e um desenho composto, e a arte nova do celular é feita de
  cartões. As duas continuam descrevendo a arte do tablet, que não mudou.
- **Raios de canto.** Raio é o arredondamento do canto. No celular: 28 px nos
  blocos de seção e 20 px nos cartões. As caixas de dentro têm o canto menor que
  o da caixa de fora (18, 16, 14 e 10 px), e as pílulas são redondas. No tablet
  valem os três da primeira rodada, 28, 20 e 16 px, mais a aba das pastas
  (12 px) e o canto do balão que aponta para quem fala (6 px).
- **Sem regra dentro de regra e sem endereço fora de `assets/`.** O gerador do
  pacote do site da Homio lê este arquivo, e para quando encontra uma das duas
  coisas. Uma condição de tela (`@media`) dentro da condição da folha pode: é
  assim que ela separa o celular do tablet.
- **A condição de tela fica dentro do arquivo,** e não no atributo `media` da
  linha do HTML que liga a folha. O gerador junta todas as folhas num arquivo
  só, e o atributo se perderia.
- **A ordem dentro da folha:** primeiro o bloco do tablet, depois o do celular,
  cada um na ordem da página. Depois do bloco grande vêm duas condições só do
  celular: no toque, as listas deslizam sem a barra de rolagem; e no alto
  contraste do Windows, a aba e o ponto da vez ganham as cores de seleção do
  sistema, e o cartão de cada situação do problema ganha uma borda e um fio
  entre a situação e a solução, porque esse modo apaga os fundos.
- **Medida de cartão numa lista que desliza se tira pelo lugar no layout**
  (`offsetLeft`, `offsetTop`), e não pela caixa na tela. Quando a janela muda
  de tamanho, o `interface/adaptacao.js` leva cada cartão ao lugar novo com um
  deslocamento animado, e no meio do caminho a caixa na tela ainda não diz onde
  o cartão fica. O `interface/celular.js` mede assim as paradas da lista e a
  altura de cada plano.
- **Fileira com a altura do cartão da vez** leva `--altura: da-vez` na lista, e
  os cartões dela levam `max-height: var(--altura-da-vez, none)` com
  `overflow: clip`. Hoje só a dos planos é assim. Mexeu no conteúdo de um plano
  ou no respiro do cartão: rodar `node scripts/celular/fileira.cjs --lista
  ".planos__lista"`, que acusa pé cortado e pé vazio.
- **Depois de mexer:** as conferências de quem muda a página e o layout, que
  estão no [CLAUDE.md](../CLAUDE.md), `node scripts/celular/fileira.cjs`, para
  ver os cartões que a prancha não alcança, e `node scripts/site-novo/gerar.cjs`,
  que refaz o pacote do site da Homio.

## Para onde vai

Na Vercel, desta pasta sobe só o `celular.css`: este LEIA-ME fica no git. No
pacote do site da Homio a folha entra no `estilo.css`, junto com as outras três,
e o `interface/celular.js` vira um módulo, como os outros arquivos de
`interface/`.
