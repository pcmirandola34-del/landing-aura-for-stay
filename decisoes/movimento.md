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
  ponto que pulsa, o pisca do mapa, o carrossel que passa devagar.
- **O que imita um objeto se mexe com mola** (`interface/fisica.js`), e não com
  curva de tempo fixo. Se o alvo muda no meio do caminho, o movimento segue de
  onde está, com o impulso que tinha, sem recomeçar.
- **O valor final já está escrito no HTML.** Os números que contam ("+40" e
  "48 h") e a conta da comissão (R$ 500, R$ 425, R$ 75) estão na página como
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

## O que pausa fora da tela

As animações sem fim (o pisca do mapa, os pontos que pulsam na Plataforma e na
extranet, a luz atrás do botão de agendar) só andam enquanto o bloco delas está
na tela. Fora dela o bloco ganha a classe `em-descanso`, que pausa tudo dentro
dele; na volta, cada uma continua de onde estava. A lista dos blocos está em
`BLOCOS`, no `interface/descanso.js`: animação sem fim nova, em bloco novo, entra
lá. O carrossel só anda com a seção na tela e a aba à vista.

Para conferir: `node scripts/sonda/peso.cjs`, coluna "anim", que mostra quantas
animações rodam e quantas delas estão fora da tela.

## Reduzir movimento

Quem liga "reduzir movimento" no sistema vê tudo parado e à vista: nenhuma
entrada, os números no valor final, o calendário sem o rodízio, a conta trocando os
valores direto, as dúvidas abrindo de uma vez. O carrossel não anda sozinho e
vira uma rolagem comum, de lado, com encaixe.

## Sem JavaScript

A classe `js` no `<html>` é o que liga os estados escondidos. Sem ela, tudo
aparece parado e visível:

- os números e a conta da comissão no valor final, com o controle da diária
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
- `node scripts/sonda/sonda3.cjs entrada,contagem`: a entrada do topo e os
  números que contam, quadro a quadro.
- `node scripts/sonda/peso.cjs`: quadros por segundo e trabalho por seção.

Estas ferramentas medem tempo: rodar com o computador livre, no máximo três
testes juntos. Se um item de movimento falhar com a máquina ocupada, repetir
antes de mexer no código.
