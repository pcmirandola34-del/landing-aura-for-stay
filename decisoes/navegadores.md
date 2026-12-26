# A página em nove navegadores: como se mede e o que a medida vale (24/12/2026)

**Pedido do usuário:** abrir a página publicada no Chrome, no Firefox, no Edge, no
Safari, no Brave, no Opera, no Vivaldi, no LibreWolf e no Zen, escolher o modelo
de celular nas ferramentas de desenvolvedor, ligar o marcador de quadros por
segundo e ver se as animações e as integrações rodam como devem. A resposta foi
uma ferramenta que faz isso sozinha, do mesmo jeito em todo navegador:
`node scripts/navegadores/navegadores.cjs`.

Os números da rodada de 24/12/2026 estão no [ENTREGA.md](../ENTREGA.md), seção 8,
em "Em nove navegadores". Este arquivo guarda as escolhas e o que cada número
quer dizer.

## Por automação, e não à mão

À mão seriam nove navegadores, quatro aparelhos e uns trinta momentos em cada
um: mais de mil leituras de um marcador que muda o tempo todo. A ferramenta segue
um roteiro só (`scripts/navegadores/roteiro.cjs`), conta os quadros do mesmo
jeito em todos, fotografa cada passo e deixa escrito o que viu. Quando a página
mudar, roda de novo.

O marcador de quadros por segundo das ferramentas de desenvolvedor só existe nos
navegadores feitos sobre o Chromium, que é o motor do Chrome. Por isso a contagem
é feita dentro da página, pedindo um quadro atrás do outro
(`requestAnimationFrame`): a mesma conta serve para todos. Nos do Chromium o
marcador do navegador também fica ligado nas fotos de cada seção. Ele marca
menos com a página parada, e está certo: o navegador só desenha quando algo muda.

## Os nove navegadores

Motor é a parte do navegador que desenha a página. Os nove usam três motores:

| Motor | Navegadores | De onde vêm |
| --- | --- | --- |
| Chromium | Chrome, Edge, Brave, Opera e Vivaldi | Chrome e Edge são os instalados no computador. Os outros três são baixados |
| Gecko | Firefox, LibreWolf e Zen | O Firefox é o instalado. Os outros dois são baixados |
| WebKit | o motor do Safari | Baixado, na versão que a Playwright distribui para Windows |

**O Safari não entra.** Ele só existe em aparelho da Apple. O que dá para abrir
no Windows é o WebKit, o motor dele: mostra se o Safari entende o HTML, o CSS e o
JavaScript da página, e não como ela roda num iPhone ou num Mac.

**Nada é instalado.** `node scripts/navegadores/baixar.cjs todos` traz os seis que
faltam para a pasta temporária do sistema, em `homio-stay-navegadores/`: cerca de
940 MB de download, que viram 2,6 GB no disco. Cada um vem do endereço oficial
dele, e o que dá para conferir é conferido antes de o navegador valer como
baixado (a soma de verificação do pacote, a assinatura digital do programa, ou as
duas: está no começo de cada receita, em `scripts/navegadores/receitas/`). O
navegador padrão do Windows não muda.

## Os aparelhos

Quatro, quando nada é pedido: o computador (1366 por 768), o iPhone 14 Pro Max
(430 por 932), o Pixel 7 (412 por 915) e o Samsung Galaxy S8+ (360 por 740). São
modelos da lista do "modo de dispositivo" das ferramentas de desenvolvedor do
Chrome. A ferramenta conhece mais seis, entre eles o iPad Mini e dois celulares
deitados (`--lista` mostra todos).

Em nenhum caso é o aparelho de verdade. É o navegador deste computador fazendo
de conta:

- **Nos do Chromium**, é o mesmo modo de dispositivo das ferramentas de
  desenvolvedor: tamanho, densidade da tela, toque e o texto com que o navegador
  se apresenta. A rolagem com o dedo é medida.
- **Nos do Gecko**, é a janela do navegador de computador no tamanho do celular,
  com as preferências de toque ligadas. A automação não tem toque neste motor: o
  que seria toque cai no mouse, e a rolagem com o dedo não é medida. Não é o
  Firefox do Android.
- **No WebKit**, é a imitação da Playwright. Só há o toque simples: o arrastar é
  feito com o mouse.

## O roteiro

Em cada navegador e em cada aparelho a ferramenta abre a página e faz, na ordem:
espera a entrada do topo e confere o básico (a página respondeu, o sistema de
interface ligou, as duas famílias de letra chegaram, nada passa da largura da
tela), para em cada uma das nove seções (medindo a chegada e depois a seção
parada), rola a página inteira, rola com o dedo onde há toque, vai aos planos
pelo botão, volta ao topo pelo botão do canto, passeia o mouse sobre o
calendário, arrasta o controle da conta da comissão e confere os valores, abre e
fecha uma dúvida, deixa o carrossel andar sozinho, passa uma ficha pela seta e
arrasta a fileira, abre o submenu (no celular, o menu), confere para onde apontam
os botões dos planos e do cartão de agendar e troca o idioma, ida e volta. Em
cada momento conta os quadros por segundo e confere se o movimento chegou aonde
devia. No fim diz se houve erro de JavaScript, arquivo que não carregou ou
animação rodando fora da tela.

São 52 conferências no computador e 48 ou 49 no celular (49 onde há toque), na
página publicada em 24/12/2026. Depois vem uma rodada com "reduzir movimento"
ligado, que é a preferência do sistema de quem não quer animação: 7 conferências
de que a página fica à vista e parada.

As fotos do roteiro mostram cada passo e a primeira tela de cada seção. Para ver
a página inteira, `--telas` faz outra rodada, mais curta: desce de tela em tela,
do topo ao rodapé. Em cada parada conta os quadros por segundo na chegada, espera
o que está à vista terminar de entrar, conta de novo com a tela parada e
fotografa. Antes de cada foto lê a rolagem e, se a página não está onde foi
posta, anota a parada.

Desde 25/12/2026, antes de contar as entradas da página, as duas rodadas
deslizam cada fileira que desliza de lado até os blocos que esperam o gesto
nela: eles ficam para fora da tela, à direita, e descer a página não os traz. O
relatório diz quantos foram buscados assim. Na primeira arte do celular, da
tarde de 25/12/2026, eram quatro dos seis cartões das Reservas diretas. Na arte
refeita à noite, os seis cartões ficam numa grade, e as fileiras são outras
quatro: as frentes da Plataforma, as situações do problema, os depoimentos e os
planos ([decisão](celular.md)). Com elas, a conta de "à vista" passou a valer
pela área do elemento na tela, contando a largura: a ponta do cartão seguinte,
que aparece na borda, não conta como vista.

A roda do mouse tem ferramenta própria, `node scripts/navegadores/roda.cjs`:
desce a página girando a roda, no tamanho de computador, e conta os passos para
trás que ninguém pediu. O porquê dela está em "A rolagem que recua sozinha",
abaixo.

À parte, `node scripts/navegadores/saidas.cjs` pede cada endereço de fora da
página (o checkout do Aura, a agenda da Homio, os links do cabeçalho e do rodapé)
e diz o que respondeu. Não clica, não preenche e não compra. O endereço do
WhatsApp não é pedido, porque leva o número e a mensagem: dele só se confere a
forma.

## O que a medida vale

O computador das medições é um notebook com processador de dois núcleos (Intel
Core i7-7500U), placa de vídeo integrada e tela de 60 quadros por segundo: 60 é o
teto. Os números servem para comparar navegadores e versões da página neste
computador, e não como número absoluto.

| Onde | Vale | Não vale |
| --- | --- | --- |
| Chrome, Edge, Brave, Opera e Vivaldi | As conferências e os quadros por segundo, no computador e imitando celular | Como celular de verdade: o processador e a placa são os deste computador |
| Firefox e Zen, no tamanho de celular | As conferências e os quadros por segundo | O toque e a rolagem com o dedo, que a automação não faz neste motor |
| Firefox e Zen, no tamanho de computador | As conferências. Os quadros por segundo, só com a janela aberta (`--janela`) | Os quadros por segundo sem janela |
| LibreWolf | As conferências | Os quadros por segundo e a rodada de "reduzir movimento" |
| WebKit | As conferências: o motor do Safari entende a página | Os quadros por segundo, o 3D, o toque e tudo o que é do aparelho da Apple |

Os porquês, vistos em 24/12/2026:

- **Firefox e Zen sem janela.** No tamanho de computador os dois fizeram de 17 a
  49 quadros por segundo nos movimentos pesados (o calendário com o mouse, o
  carrossel, a rolagem). Com a janela aberta, nos mesmos momentos, 59 ou 60. Ao
  que tudo indica, sem janela este motor desenha pelo processador, sem a placa
  de vídeo. No tamanho de celular a diferença não aparece. Quem usa o Firefox vê a
  página com janela: é essa a medida que conta.
- **LibreWolf.** Ele traz ligada uma proteção contra impressão digital, que é o
  nome da técnica de reconhecer um visitante pelos detalhes do aparelho. Por causa
  dela a página recebe um relógio que anda de 16,67 em 16,67 ms, o tempo de um
  quadro, e a contagem deixa de ser confiável: marcou 60 onde o Firefox, que tem o
  mesmo motor, marcou 17. A mesma proteção esconde da página o pedido de "reduzir
  movimento": quem usa LibreWolf vê a página com movimento, mesmo tendo pedido
  menos. Ela também diz à página que o ponteiro é sempre um mouse, e por isso no
  tamanho de celular ele faz as 52 conferências do computador. A página não tem
  como saber de nada disso, e não é defeito dela.
- **WebKit.** A versão para Windows é aberta com a composição pela placa de vídeo
  desligada: todo quadro é desenhado pelo processador. Rolando a página, fez 22
  quadros por segundo no tamanho de computador e de 5 a 8 no de celular. Ao que
  tudo indica pelo mesmo motivo, a inclinação em 3D do
  calendário, que a página aplica (a medida confirma), não aparece desenhada nas
  fotos. Num iPhone ou num Mac a conta é outra, e só o aparelho responde.
- **Máquina ocupada.** A ferramenta olha o processador antes de cada aparelho,
  espera até um minuto se ele estiver acima de 30% e marca com asterisco o momento
  medido com mais de 70% em uso. Medida com asterisco não vale sem repetir.
- **Foto no meio de um movimento.** A foto é um instante. O submenu a meia
  opacidade, o destaque da legenda do calendário entre dois canais e um número da
  conta um passo antes do fim são o movimento pego no meio, e não defeito: a
  medida e a foto seguinte tiram a dúvida.
- **O que na foto é da ferramenta.** Com `--janela`, a seta do mouse de verdade,
  se estiver parada sobre a janela, realça o que está embaixo dela (um cartão,
  uma ficha, uma pergunta): aconteceu em quatro fotos do Firefox. As fotos do
  Firefox trazem uma tira branca de uns 17 px na borda direita, que é o lugar da
  barra de rolagem. As do Chrome como Pixel 7 repetem na última fileira de
  pixels o que está na primeira, porque a tela desse aparelho não dá um número
  inteiro de pixels na foto. O nome da foto de tela em tela é o da seção que
  está no meio da tela, como ele está escrito no HTML: `depoimento` é a seção do
  problema e dos depoimentos, e `resultados`, a das ferramentas. E o pé de uma
  foto pode sair vazio, porque o bloco seguinte só entra depois de avançar um
  pouco para dentro da tela.
- **Animação fora da tela.** A página promete parar as animações sem fim quando
  o bloco delas sai da tela, com 50 px de folga (`interface/descanso.js`), e é
  isso que a conferência cobra. Movimento curto, com começo e fim, que toca com o
  elemento ainda fora da tela não pesa e não é falha: a ferramenta anota, porque
  quem estava olhando não viu. Foi assim que apareceu a dica da seta do carrossel
  no celular. A anotação depende de onde a rolagem parou: não aparecer não quer
  dizer que o movimento sempre toca à vista. A ferramenta mede pelo bloco, e para
  isso guarda uma cópia da lista de blocos do descanso (`m.BLOCOS`, em
  `scripts/navegadores/roteiro.cjs`). Em 25/12/2026 a lista ganhou o desenho de
  cada cartão das Reservas diretas (`.dif__sinal`), e a cópia também: mudou uma,
  mudar a outra.

## A rolagem que recua sozinha

Achado de 24/12/2026, que as conferências não acusam. No WebKit, a página anda
alguns pixels para trás, sem ninguém pedir, enquanto se desce por ela. No
Firefox também, em passos menores e só descendo depressa. No Chrome não
acontece.

**Como apareceu.** Na rodada de tela em tela, a última foto do WebKit mostrava o
rodapé 32 px mais baixo que a do Chrome. A ferramenta tinha rolado até o fim da
página e, um segundo e meio depois, a página estava 32 px acima (62 px na versão
desta pasta). A primeira suspeita foi a janela do WebKit de teste, e estava
errada: numa página em branco, em quatro tamanhos de tela, a rolagem chega ao fim
e fica.

**Quem move.** Não é a página. Com uma escuta ligada desde antes de ela
carregar, não apareceu nenhum comando de rolagem dela nem mudança de tamanho da
janela: só a rolagem andando para trás. Quem move é a âncora de rolagem do
navegador (no CSS, a propriedade `overflow-anchor`). Ela existe para o trecho que
se está lendo não pular quando algo muda de tamanho acima dele: o navegador
escolhe um bloco da tela como âncora e, se esse bloco sair do lugar, corrige a
rolagem para segurá-lo. Nesta página os blocos entram subindo de 20 a 32 px (os
`[data-revelar]`, com `translate`). Este WebKit toma como âncora o bloco que
está entrando e, para segurá-lo no lugar, empurra o resto da página para baixo.

**A prova.** `node scripts/navegadores/roda.cjs` desce a página com a roda do
mouse, devagar (100 px a cada 100 ms) e depressa (300 px a cada 40 ms), e conta
cada passo para trás. Só gira a roda para baixo: todo passo para cima é do
navegador ou da página. No tamanho de computador, sem janela, em 24/12/2026:

| O que foi aberto | Chrome 159 | Firefox 162 | WebKit 27.2 |
| --- | --- | --- | --- |
| A página publicada, primeira medida | nenhum recuo | devagar, nenhum; depressa, 9 recuos de 2 a 7 px | devagar, 1 recuo de 2 px; depressa, 20 recuos de 2 a 16 px |
| A página publicada, segunda medida | nenhum recuo | devagar, nenhum; depressa, 7 recuos de 2 a 6 px | devagar, 1 recuo de 2 px; depressa, 19 recuos de 2 a 17 px |
| A versão desta pasta | nenhum recuo | nenhum recuo | devagar, 2 recuos de 2 px; depressa, 21 recuos de 2 a 32 px |
| A publicada, com a âncora de rolagem desligada (`--sem-ancora`) | não medido | nenhum recuo | nenhum recuo, em duas medidas |
| A publicada, com a âncora desligada só nos blocos que entram (`--css`) | não medido | nenhum recuo | nenhum recuo, em duas medidas |
| Uma página em branco, parada (`--controle`) | nenhum recuo | nenhum recuo | nenhum recuo |

Com a janela aberta (`--janela`), o Firefox repetiu o da página publicada:
devagar, nenhum recuo; depressa, 8 recuos de 2 a 3 px. Numa descida depressa do
WebKit os recuos somam perto de 100 px. A ferramenta também para a cada
3.000 px, por uns 3 s, e olha se a página se mexe sozinha: no WebKit, descendo
depressa, ela andou para trás em uma de cinco paradas em cada medida da
publicada (16 px numa, 17 px na outra) e em duas de cinco na versão desta pasta
(5 e 32 px).

As três últimas linhas são os controles. A página em branco diz que a ferramenta
não inventa recuo: nela a roda desce limpa nos três motores. A âncora desligada
diz quem move: sem ela o recuo some, no WebKit e no Firefox. E a regra só nos
blocos que entram diz onde está a âncora: basta tirar esses blocos, e o que há
dentro deles, da escolha do navegador para o WebKit e o Firefox descerem sem
recuar.

**O que vale para quem visita.** A ferramenta mede a posição da rolagem, e não o
que o olho vê. No WebKit dá para dizer que se vê, porque a foto do fim da página
mostra o rodapé fora do lugar. No Firefox os passos são de poucos pixels e só
aparecem descendo depressa: se alguém percebe, ninguém conferiu. O Chrome não
recua, e os outros quatro navegadores do mesmo motor (Edge, Brave, Opera e
Vivaldi) não foram medidos com a roda.

O WebKit de teste é mais novo que o Safari que as pessoas usam. As tabelas
públicas de compatibilidade (Can I Use, com os dados da MDN), lidas em
24/12/2026, dizem que o Safari distribuído, até a versão 26.5, não tem
`overflow-anchor`: o recurso está nas versões de teste do motor. Se é assim, quem
abre a página num iPhone hoje não vê o recuo, e ele chega quando o recurso chegar
ao Safari. Só o aparelho confirma (TAREFAS 0.2).

**O que dá para fazer na página.** Nada foi mudado: o pedido era medir. Duas
saídas foram provadas na página aberta, sem mexer em arquivo. Desligar a âncora
na página toda (`overflow-anchor: none` no `html` e no `body`) tira o recuo e,
junto, a proteção que ela dá em todos os navegadores. Desligar só nos blocos que
entram (`[data-revelar] { overflow-anchor: none; }`, uma linha de CSS) tirou o
recuo no WebKit, em duas medidas, e no Firefox, em uma, e deixa a âncora valendo
no que não está dentro desses blocos. Fica para decisão (TAREFAS 2.3). Antes,
vale olhar com os olhos: no Firefox, girando a roda depressa, e no Safari de
verdade.

**Como a ferramenta se prova.** `--controle` troca a página por uma em branco,
comprida e parada: recuo nela seria do navegador comandado por automação.
`node scripts/navegadores/plantado.cjs` faz o contrário: planta numa cópia da
página um recuo de 40 px depois de cada rolagem e vê se a roda do mouse e a
rodada de tela em tela acusam, no Chrome, que sozinho não recua. Em 24/12/2026
as duas acusaram: a roda contou o recuo de 40 px em todas as paradas e saiu com
código 1, e a rodada de tela em tela anotou as paradas fora do lugar, na rodada
e no resumo. A prova leva perto de 7 minutos e meio, porque com o recuo plantado
a descida depressa não acha a página parada no fim e gira a roda até o limite
de 800 giros.

A rodada de tela em tela também passou a olhar: lê a rolagem logo antes de cada
foto e, se a página não está onde foi posta, anota a parada (no resumo, "Paradas
em que a página não ficou onde a rolagem foi pedida"). Com salto direto o recuo
do WebKit é intermitente: apareceu em duas de três passagens pela última tela.
Com a roda do mouse, no WebKit, apareceu em todas as descidas.

## O que fica no computador

Navegador de teste não é instalado, mas alguns escrevem fora da pasta deles só de
rodar. Visto em 24/12/2026, no Windows:

| O quê | Quem | O que a ferramenta faz |
| --- | --- | --- |
| A pasta `homio-stay-navegadores/`, na pasta temporária do sistema: os seis navegadores (2,6 GB) e as fotos | `baixar.cjs` e a medição | `node scripts/navegadores/baixar.cjs --apagar` apaga tudo |
| Atalho no menu Iniciar | Zen e LibreWolf, a cada abertura | Apaga depois de cada rodada |
| Uma chave no registro do usuário (`HKCU\Software\`, com o nome do navegador) | Brave, Opera, Vivaldi, Zen e LibreWolf | Nada: fica. Não é instalação e nada depende dela |
| Pastas vazias em `%APPDATA%` e `%LOCALAPPDATA%`, e arquivos de controle em `C:\ProgramData\Mozilla-...` | Zen e LibreWolf | Nada: ficam |
| Um aviso de uso, sem dado pessoal, enviado à Brave a cada abertura com perfil novo | Brave | Nada: é do navegador |

O detalhe de cada um está nas notas da receita dele, que saem no fim do
`resumo.txt` de cada rodada. Apagar chave de registro é decisão de quem usa o
computador: a ferramenta não mexe nisso.

## Como rodar

```sh
npm ci --prefix scripts/navegadores                  # uma vez: o que comanda o WebKit
node scripts/navegadores/baixar.cjs todos            # uma vez: os navegadores que faltam
node scripts/navegadores/navegadores.cjs --lista     # o que há neste computador
node scripts/navegadores/navegadores.cjs --site https://homiostay.vercel.app/
node scripts/navegadores/navegadores.cjs firefox,zen --aparelhos computador --janela
node scripts/navegadores/navegadores.cjs chrome,firefox,webkit --aparelhos computador,pixel-7 --telas
node scripts/navegadores/saidas.cjs --site https://homiostay.vercel.app/
node scripts/navegadores/roda.cjs --site https://homiostay.vercel.app/
node scripts/navegadores/plantado.cjs                # depois de mexer na roda ou na rodada de tela em tela
```

Sem `--site`, a página medida é a desta pasta. O que sai fica em
`.tmp/navegadores/`, e o `resumo.txt` de lá põe os navegadores lado a lado. Um
navegador por vez, com o computador livre, sem rodar outro comando nem gravar
arquivo na pasta enquanto ele mede: ela fica no OneDrive, que trabalha a cada
gravação. Cada navegador leva de 2 a 3 minutos por aparelho, e a rodada de
`--telas`, perto de 1 minuto e meio. A roda do mouse leva perto de 1 minuto e
meio por navegador, e a prova com o defeito plantado, perto de 7 minutos e meio.

## O que esta medição não responde

- Como a página roda num iPhone, num Android ou num Mac de verdade.
- O Safari: só o motor dele foi aberto.
- O Firefox do Android.
- Se a rolagem recua no Safari de verdade, e como ela é com o dedo. A roda do
  mouse só foi medida no tamanho de computador, num navegador de cada motor, e a
  automação não faz gesto de dedo no WebKit nem no Firefox.
- O olhar de gente: a ferramenta confere posição, valor e quadro, e não se ficou
  bonito. As fotos existem para alguém olhar.
