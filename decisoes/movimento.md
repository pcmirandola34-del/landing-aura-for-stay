# Movimento: pouco, suave, com mola no que imita objeto (23/12/2026)

**Pedido do usuário:** página rápida e fluida, "o mais rápido e menos apelativo",
com um pouco de física em JavaScript. O sistema de interface (`interface/`) veio da
landing irmã, a Homio Stones, com as regras que ela pagou para aprender. Aqui
entraram duas peças novas, o mapa de reservas do topo e a conta da comissão.

## A regra

- **Nada troca de uma vez.** Cor, posição e layout passam de um estado para o
  outro. Curvas e tempos são os do site da Homio: `cubic-bezier(0.16, 1, 0.3, 1)`,
  entradas de 0,9 s subindo 32 px, resposta ao mouse de 0,3 a 0,45 s.
- **Movimento ligado a uma ação de quem usa** (rolar, passar o mouse, arrastar,
  clicar) ou à chegada de um bloco na tela. O que anda sozinho é pequeno: um
  ponto que pulsa, o pisca do mapa, o carrossel que passa devagar. A exceção, a pedido
  do dono do projeto, são as cenas dos seis cartões de Reservas diretas.
- **O que imita um objeto se mexe com mola** (`interface/fisica.js`), e não com
  curva de tempo fixo. Se o alvo muda no meio do caminho, o movimento segue de
  onde está, com o impulso que tinha, sem recomeçar.
- **O valor final já está escrito no HTML.** A conta da comissão (R$ 1.000, R$ 850, R$ 150) está na página como
  texto. O movimento passa por cima. Sem JavaScript, nada fica em zero.
- **Animação sem fim só mexe em `transform` e `opacity`**, e para quando o bloco
  dela sai da tela ([por quê](pagina-leve.md)).
- **Recarregar volta ao topo; voltar pelo navegador retoma a leitura.**
- **Redimensionar não dá tranco:** o trecho lido fica no lugar e os blocos que
  mudam de coluna deslizam até o lugar novo (`interface/adaptacao.js`).

## As molas

Uma mola tem dois números. A rigidez diz quanto ela puxa: mais rigidez, chega
mais rápido. O amortecimento diz quanto o atrito freia: com pouco, ela passa do
ponto e balança antes de parar.

| Onde | O que a mola move | Rigidez | Amortecimento | Como fica |
| --- | --- | --- | --- | --- |
| Calendário do topo (`interface/mapa.js`) | a inclinação do painel atrás do mouse, em dois eixos, até 13 graus para os lados e 8 na altura | 90 | 16 | passa de leve do ponto e assenta; ao sair do topo, o painel volta a ficar de frente |
| Conta da comissão (`interface/conta.js`) | os quatro valores em reais e o tamanho das duas barras | 170 | 26 | os números rolam e as barras crescem ou encolhem com o impulso do gesto; assenta a menos de meio real do alvo |
| Conta da comissão, na primeira vez na tela | as barras crescendo do zero até a diária | 60 | 15 | uma vez só, 350 ms depois de o cartão aparecer |
| Carrossel das ferramentas (`interface/vitrine.js`) | o passo de uma ficha, pelas setas da página e do teclado | 110 | 21 | para alinhada com a página; cliques seguidos se somam |
| Dúvidas (`interface/duvidas.js`) | a altura da resposta, abrindo e fechando | 190 | 27 | outro clique no meio do caminho inverte o movimento sem salto |

Todas as molas andam num laço só, medido por tempo, em passos de 1/240 de
segundo. Por isso o movimento é igual em telas de 60 e de 144 Hz. O laço para
sozinho quando todas chegam, e uma aba que volta do segundo plano não vira um
salto (o maior quadro contado é de 64 ms).

## Peça por peça

**Calendário de reservas (topo).** O painel entra, as reservas assentam uma a uma
e, depois, os canais se revezam, uma volta a cada 3,9 s: site próprio, Airbnb e
Booking, a legenda junto com as reservas de cada um. Um se apaga enquanto o seguinte
acende, numa passagem de 0,85 s, e os nomes e cartões dos outros canais recuam um pouco
(pedido de 24/12/2026: a troca estava seca). Na legenda, no alto do calendário, o
destaque é um só: desliza de um canal ao outro e, do Booking, volta deslizando ao
site próprio. Com o mouse
dentro da grade, o revezamento sai de cena e pisca só a reserva apontada, com o
canal dela. Com "reduzir movimento" não há revezamento, e a reserva apontada só
acende. A prova é `node scripts/sonda/calendario.cjs`.

**O que saiu do calendário em 24/12/2026,** a pedido do dono do projeto, que via a
letra embaçada e a queria nítida como a do texto ao lado: a inclinação de repouso, o
sobe e desce, o paralaxe da rolagem, o
roxo cheio na reserva da Júlia e a faixa roxa do dia de hoje. A letra subiu de 11
para 13 px (12 em telas menores) e o calendário ganhou largura.

**A inclinação com o mouse** saiu junto e voltou no mesmo dia, a pedido dele, com a
condição de manter a nitidez. O painel fica de frente em repouso e vira atrás do
mouse, com mola. É montado no dobro do tamanho e mostrado pela metade, e assim a
letra não embaça. Em repouso o 3D é desligado.

**O peso dela.** A primeira versão travava. Medido em 24/12/2026 com
`node scripts/sonda/fps.cjs`, em 1366 px, com um jogo aberto e o processador
acima de 80%, em quadros por segundo com o mouse no topo e sobre as reservas:

| Versão | No topo | Nas reservas | Camadas |
| --- | --- | --- | --- |
| A do 3D antigo, sem pisca | 60 | 60 | 15 |
| A que travava | 32 a 36 | 32 a 34 | 56 |
| A atual | 57 | 57 | 16 |

O que mudou: o pisca deixou de ser uma camada animada por reserva e virou troca de
cor na barra, dada por um relógio só; o giro é escrito uma vez por quadro, direto
no painel; o dobro do tamanho fica ligado o tempo todo, e não só ao inclinar; e
saiu a sombra borrada do painel, quase invisível no fundo escuro. Enquanto o painel
gira, o rodízio troca de cor sem passar pelos tons do meio, que o redesenhavam no
meio do movimento.

**Conta da comissão.** O controle deslizante responde na hora (o trilho e o valor
que o leitor de tela ouve). Os valores e as barras vão atrás dele, com a mola. As
barras usam só `transform`. A parte da agência (a OTA) é 15% da diária,
arredondada para o real, e o dono fica com o resto: assim as duas partes somam
sempre a diária (em R$ 150, R$ 23 e R$ 127). Com "reduzir movimento", os valores
trocam direto.

**O convite do controle da diária (24/12/2026).** O dono do projeto pediu algo que mostrasse
que o controle se mexe, sem mudar os valores e sem exagero. O botão desliza de R$ 1.000 até a altura de
R$ 2.000 e volta, a cada 4 s, e a parte roxa do trilho estica com ele. Para no primeiro uso, com o mouse em cima,
fora da tela e com "reduzir movimento". A primeira versão tinha duas setas no botão e um
balanço de 6 px: o dono do projeto não gostou das setas e pediu o movimento mais longo. No
mesmo dia a conta passou a começar em R$ 1.000 e o controle a ir até R$ 4.000. Ele sugeriu
de R$ 3.000 a R$ 5.000; com R$ 4.000 a régua das barras segue em quatro partes iguais. É a
única animação sem fim que não usa só `transform` e `opacity`: o trilho é redesenhado, uma
faixa de 6 px de altura, enquanto o botão anda.

**Os seis cartões de Reservas diretas (24/12/2026).** Cada um tem uma cena que o
ilustra e se repete sem parar, por escolha do dono do projeto, em voltas de 2,4 a 6,8 s. Ele viu
a primeira versão, mais curta, e pediu os ajustes que a tabela já traz:

| Cartão | A cena | Volta |
| --- | --- | --- |
| Channel manager | Pontos vão sempre dos canais ao calendário, entram nele e somem; o dia de cada canal acende na chegada | 2,4 s |
| 48 horas | O ponteiro dá duas voltas, os dois dias, e a chave liga em verde | 2,8 s |
| Site próprio | O cursor clica em "Reservar" e o visto entra; clica de novo e ele sai; o cursor some e volta | 5 s |
| Migração | As linhas passam do sistema antigo para o novo, e um visto verde confirma | 3,2 s |
| Suporte | Uma conversa: três pontos, a mensagem é enviada, três pontos do outro lado, a resposta; cada fala sobe apagando até sumir | 6,8 s |
| Sem fidelidade | O cadeado abre, os dias do mês esmaecem e o visto é carimbado; tudo se desfaz devagar | 4,6 s |

O HTML traz o quadro final, e é ele que aparece sem JavaScript ou com "reduzir
movimento". Os "+40" e "48 h" grandes saíram, e com eles a contagem de números do
`interface/revelar.js`; os dois continuam no texto. Medido em 24/12/2026: 60 quadros por
segundo com 35 peças andando, em 1366 px e em 390 px com o processador 4 vezes mais
lento, igual à versão sem as cenas.

**Carrossel.** Doze fichas que passam de lado sozinhas, em laço, uma ficha a cada
11 segundos, para dar tempo de ler. Para com o mouse em cima, com o foco do
teclado e enquanto o dedo segura. Depois de um toque, de arrastar ou de girar a
roda para o lado, espera 1 s e volta a andar; depois de uma seta, espera 6 s. Na
velocidade constante, quem leva a fileira é a placa de vídeo, e o JavaScript só
acorda quando uma ficha sai ou entra. Não há cópias: a ficha que some à esquerda
vai para o fim da fila e volta pela direita.

**Dúvidas.** Cada pergunta é um `<details>` do navegador. Com JavaScript, a caixa
cresce até a altura da resposta, com mola. Sem ele, abre e fecha de uma vez, do
mesmo jeito.

**Entradas.** Quem tem `data-revelar` aparece ao entrar na tela, com um pequeno
atraso entre vizinhos. Os desenhos da Plataforma e das fichas se montam em
sequência quando chegam. Nada entra nos 6% de baixo da janela.

**Passar o mouse.** Os cartões de perfil e de plano sobem um pouco, as pílulas do
fecho sobem e o visto se escreve de novo, a linha em volta da ficha fica roxa.
Tudo com `transform`, que não empurra os vizinhos.

## No celular e no tablet (25/12/2026)

A arte do celular e do tablet (`celular/celular.css`, [decisão](celular.md)) muda alguns
movimentos, só em tela de até 960 px de largura. O dia teve duas rodadas, e a arte do
celular foi refeita na segunda.

No tablet, de 641 a 960 px:

- **Plataforma.** O número de cada frente não cresce ao aparecer, como faz no
  computador. Ali ele é a ponta de uma linha fina, e quem se move é a linha, que se
  desenha a partir do número em 1,1 s. O fio que ligava um número ao seguinte não existe.

No celular, até 640 px:

- **Quatro listas deslizam de lado, um cartão por vez:** as frentes da Plataforma, as
  situações do problema, os depoimentos e os planos. Quem anda é o dedo. A lista não anda
  sozinha, e sempre para com um cartão alinhado: quem faz isso é o navegador, sem
  JavaScript. Os cartões já chegam acesos, sem a entrada: os que estão para fora da tela,
  à direita, não podem esperar a chegada para aparecer. O que há dentro de cada cartão
  continua entrando quando ele chega à vista.
- **As abas e os pontos** mostram o cartão da vez. Tocar numa aba leva a lista até o
  cartão dela, com a rolagem suave do navegador. A aba da vez troca de cor em 0,3 s, e o
  ponto da vez estica de 6 para 20 px em 0,35 s.
- **A lista dos planos muda de altura junto com o dedo.** Ela tem a altura do plano que
  está na tela, e não a do maior: o Core, que abre a lista, traz menos itens e ficava com
  um vazio no pé do cartão. Indo de um plano ao vizinho, a altura vai de uma à outra na
  proporção do caminho já andado. Não é animação com tempo próprio: é uma conta refeita a
  cada quadro da rolagem da lista, que o `interface/celular.js` escreve na variável
  `--altura-da-vez`. O que fica embaixo dos planos sobe e desce junto. Em 390 px, medido
  durante o desenho: 533 px no Start, 457 px no Core e 535 px no Max. Sem JavaScript os
  três ficam com a altura do maior.
- **O número de cada frente e de cada situação** não cresce ao aparecer, como no tablet:
  ali ele é só uma etiqueta no canto do cartão.
- **O atalho de agendar,** no pé da tela, entra subindo 16 px, com mola, e sai apagando.
  Aparece depois do topo, some enquanto os cartões dos planos estão na tela e some de vez
  quando o cartão de agendar chega.
- **Os seis cartões das Reservas diretas** ficam numa grade, todos à vista, e entram ao
  rolar, como no computador. Na primeira rodada eles deslizavam de lado: isso deixou de
  valer na segunda.

Com "reduzir movimento", pelo corte geral do `css/style.css`: a linha do tablet aparece
pronta, o atalho aparece e some de uma vez, e as abas e os pontos trocam sem transição.
O toque na aba leva ao cartão de uma vez, sem a rolagem suave (`interface/celular.js`).
A altura da lista dos planos continua acompanhando a lista, porque depende de onde ela
está, e não de um tempo: no toque numa parte, a lista vai ao plano de uma vez, e a altura
também.

O carrossel das ferramentas continua como era, andando sozinho também no toque
(TAREFAS 1.19). Com a arte nova, o celular tem dois jeitos de deslizar de lado: as quatro
listas, que esperam o dedo, e o carrossel, que não espera.

## O que pausa fora da tela

As animações sem fim (o pisca do mapa, as cenas dos seis cartões, os pontos que pulsam na Plataforma e na
extranet, a luz atrás do botão de agendar) só andam enquanto o bloco delas está
na tela. Fora dela o bloco ganha a classe `em-descanso`, que pausa tudo dentro
dele; na volta, cada uma continua de onde estava. A lista dos blocos está em
`BLOCOS`, no `interface/descanso.js`: animação sem fim nova, em bloco novo, entra
lá. O carrossel só anda com a seção na tela e a aba à vista.

O bloco é o menor que contém a animação, e não a seção inteira. Há bloco dentro de bloco,
e basta um dos dois estar fora da tela para a animação parar. Em 25/12/2026 entrou na
lista o desenho de cada cartão das Reservas diretas (`.dif__sinal`), além do cartão
(`.dif`). O motivo: no celular o cartão é bem mais alto que o desenho em laço dele. Com o
bloco sendo o cartão inteiro, o desenho seguia rodando fora da tela enquanto só a beirada
do cartão estava à vista. Medido na largura de celular, com a página parada na seção
seguinte: 15 animações rodando fora da tela antes da troca, e nenhuma depois. A mesma lista de blocos
está copiada no `scripts/navegadores/roteiro.cjs`, a ferramenta da medição em vários
navegadores: mudou uma, mudar a outra.

**O que continua rodando sem ninguém ver.** Com a página parada na Plataforma, em 390 px,
a ferramenta do peso conta cerca de 38 animações rodando, 35 delas fora da tela. É o
rodízio de cores do calendário do topo. Os últimos 25 px do calendário ainda estão na
tela, atrás do cabeçalho fixo, e o descanso só pausa o bloco que saiu da tela, com 50 px
de folga: ele não sabe que o cabeçalho cobre aquele pedaço. Não veio da arte do celular.
Uma cópia da página do commit de 24/12/2026, medida em 25/12/2026 com a ferramenta nova,
deu 43 rodando e 40 fora. Ficou como estava. Fazer o descanso contar com o cabeçalho é
uma melhoria possível, sem compromisso (TAREFAS 2.9).

Para conferir: `node scripts/sonda/peso.cjs`, coluna "anim", que mostra quantas
animações rodam e quantas delas estão fora da tela. Para saber quais são, e em que
peça: `node scripts/celular/animacoes.cjs`, de 25/12/2026. Ela separa também o que roda
"de lado", no cartão que espera o gesto numa lista que desliza: ele está na altura da
tela, e por isso o `peso.cjs` não o conta como fora dela.

## Reduzir movimento

Quem liga "reduzir movimento" no sistema vê tudo parado e à vista: nenhuma
entrada, as cenas dos cartões no quadro final, o calendário sem o rodízio, a conta trocando os
valores direto, as dúvidas abrindo de uma vez. O carrossel não anda sozinho e
vira uma rolagem comum, de lado, com encaixe.

## Sem JavaScript

A classe `js` no `<html>` é o que liga os estados escondidos. Sem ela, tudo
aparece parado e visível:

- as cenas dos cartões no quadro final e a conta da comissão com os valores, com o controle da diária
  escondido;
- o carrossel como uma rolagem de lado, sem as setas;
- as dúvidas abrindo e fechando pelo próprio navegador;
- os dois botões do topo levando às seções.

Se o sistema de interface falhar no meio do caminho (um arquivo que não carregou,
um erro), a página tira a classe `js` sozinha depois de 1 s e mostra tudo. Quem
avisa que deu certo é o `interface/chegada.js`, o último arquivo do sistema.

## No site da Homio

Lá se troca de página sem recarregar. Por isso todo arquivo de `interface/`
escuta, espera e observa pelas funções do `interface/nucleo.js`, que se desfazem
sozinhas, e devolve o que escreveu nos elementos quando o visitante sai da
landing ([arquitetura](site-da-homio.md)).

## Como conferir

- `node scripts/conferir/conferir.cjs`: a entrada do topo, o mouse no mapa, a
  conta, o carrossel, as dúvidas, a janela mudando de tamanho, "reduzir
  movimento" e sem JavaScript.
- `node scripts/sonda/sonda3.cjs entrada`: a entrada do topo, quadro a quadro.
- `node scripts/sonda/peso.cjs`: quadros por segundo e trabalho por seção.

Estas ferramentas medem tempo: rodar com o computador livre, no máximo três
testes juntos. Se um item de movimento falhar com a máquina ocupada, repetir
antes de mexer no código.
