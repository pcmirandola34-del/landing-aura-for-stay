# Homio Stay: resumo do dia 25/12/2026

Escrito em 25/12/2026, no fim da tarde (horário de Brasília), depois da primeira
arte do celular e do tablet, da avaliação independente, dos consertos que ela
pediu e da rodada final de conferências.

Completado à noite, depois da segunda rodada: o dono do projeto rejeitou a
primeira arte, e a do celular foi refeita. A decisão, com o porquê de cada
bloco, a régua de avaliação, as fontes e o que cada rodada conferiu, está em
`decisoes/celular.md`.

## Visão geral

A Homio Stay é o Aura for Stay (auraforstay.com.br), o sistema de gestão para
pousadas e aluguel por temporada, com nome novo. A landing page dela foi
construída em 23/12/2026 e medida em nove navegadores em 24/12/2026. Em
25/12/2026 o dono do projeto pediu uma pasta com uma interface separada para
quem chega pelo celular ou pelo tablet: uma arte diferente da do computador, com
todos os elementos da página, sem cara de modelo pronto, avaliada no fim pelo
que a internet diz e consertada na hora.

O dia teve duas rodadas. À tarde saiu a primeira arte, para o celular e para o
tablet, com pesquisa, avaliação independente e conferência. Perto das 18h30 o
dono do projeto olhou e rejeitou: pediu um desenho feito só para o celular,
composto, e não um bloco embaixo do outro, e com peças menores. À noite a arte
do celular foi refeita. A do tablet ficou como estava.

A entrega é a pasta `celular/`, com uma folha de estilo (o arquivo de CSS, que
diz como a página se desenha) que vale só em telas de até 960 px de largura. A
folha tem duas artes: a do celular, até 640 px, e a do tablet, de 641 a 960 px.
Desde a segunda rodada há também um arquivo de JavaScript, o
`interface/celular.js`, que cria no celular as peças que o HTML não tem. O HTML
é o mesmo do computador.

- **Pasta do projeto:** `landing-aura-for-stay`, na Área de Trabalho do
  computador do dono do projeto, dentro do OneDrive.
- **Repositório:** <https://github.com/pcmirandola34-del/landing-aura-for-stay>,
  público.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de
  build. Abre pelo Live Server do VS Code.
- **O que não foi feito, de propósito:** nada foi enviado ao repositório do site
  da Homio, e o ramo `pagina-homio-stay` não foi criado: a proibição do dono do
  projeto continua valendo.
- **Git e publicação:** na primeira rodada nada foi commitado. À noite, junto
  com o pedido de refazer a arte, o dono do projeto pediu que ela fosse gravada
  no GitHub ("commita no GitHub"), e perto das 22h45 confirmou: "commitar na
  main e enviar ao GitHub". O envio para a `main` do repositório desta página
  foi o último passo do dia, depois da conferência: um commit em cima do
  `0a28875` ("Último commit de 24/12"), com a arte do celular e do tablet e com
  as mudanças do fim da tarde de 24/12/2026, que também estavam só na pasta de
  trabalho. A Vercel publica sozinha o que chega à `main`: a página em
  <https://homiostay.vercel.app> passa a ser a nova. Ficaram fora do commit a
  pasta `projetos/` e o `scripts/documento-pdf.cjs`, que são de outra sessão.
- **Estado completo do projeto:** no `ENTREGA.md` e no `TAREFAS.md`. Este resumo
  conta o dia e aponta para eles.

## Linha do tempo do dia

Mais recente primeiro. As horas da segunda rodada são aproximadas, tiradas da
hora de gravação dos arquivos.

| Hora | Pedido ou passo | O que foi entregue |
| --- | --- | --- |
| ~22h45 em diante | "commitar na main e enviar ao GitHub" | A medição nos navegadores, que seguia em segundo plano, foi interrompida: o computador estava ocupado por outros programas, e assim a medida não vale. O Firefox, que tinha falhado uma vez numa conferência, foi repetido e passou. Os documentos receberam os resultados da rodada, e o trabalho do dia foi gravado num commit e enviado para a `main` |
| 21h03 a 22h45, com a arte pronta | Conferir a arte nova e pôr os documentos em dia | A rodada de conferências da segunda arte, com as ferramentas já adaptadas. O que cada uma deu está em "Como testar", abaixo. Os documentos foram reescritos para as duas artes |
| ~20h40 a 21h03 | Acertos feitos enquanto a arte era conferida | Uma ferramenta nova, que diz quais animações rodam em cada seção. O desenho em laço de cada cartão das Reservas diretas passou a parar quando sai da tela. A lista dos planos passou a ter a altura do plano que está na tela. As medidas da lista passaram a vir do lugar do cartão no layout. As ferramentas aprenderam a olhar o pé do cartão, com duas provas plantadas novas. A página em inglês e o pacote do site foram refeitos às 21h03 |
| ~20h20 a 20h40 | Ensinar as ferramentas de conferência a enxergar a arte nova, e começar a conferir | A conferência geral, a sonda das larguras, o Firefox e a ferramenta dos navegadores passaram a percorrer as quatro listas que deslizam de lado. Os defeitos plantados ganharam uma prova e mudaram outra. A prova do pacote foi adaptada num ponto |
| ~18h35 a 20h17 | Refazer a arte do celular, bloco por bloco, pelas fotos | O bloco do celular da folha, refeito: quatro listas que deslizam de lado, com abas e pontos, os seis cartões numa grade e o atalho de agendar. O arquivo novo `interface/celular.js`. Três ferramentas para o trabalho: `fileira.cjs`, `medir.cjs` e `regras.cjs`. Fotos a cada versão, em 390, 360, 320 e 430 px. A página em inglês refeita, com os mesmos 562 textos, e o pacote do site com 32 arquivos |
| ~18h33 | "Melhora isso" e "commita no GitHub". Em seguida: "é apenas para mobile", "Não é você nivelar tudo um atrás do outro, é você fazer um design bonito para o celular", "você pode diminuir o tamanho também" | A leitura do pedido: a primeira arte foi rejeitada. Refazer só o celular, compondo as peças lado a lado, em tamanhos menores, e gravar no GitHub depois de conferir |
| ~17h47 a 18h03 | Fechar a primeira rodada e conferir a base de cada resposta da régua | A prova da ferramenta dos navegadores, que acusou o defeito plantado. Um defeito de teclado achado, medido e consertado: o controle da diária recebia o foco atrás do cabeçalho. Depois dele, repetidos a conferência (50 de 50), os casos de teclado e o Firefox (78 de 78), e o pacote refeito. Os documentos em dia |
| ~17h30 a 17h47 | Abrir a arte como celular nos motores do Safari e do Chrome | WebKit de teste como iPhone 12 Pro e como iPad Mini, e Chrome como iPhone 12 Pro. A ferramenta acusou quatro cartões da fileira como "sem entrar"; ensinada a deslizar a fileira, foi repetida: 8 de 8 e 48 de 48 |
| Depois das 17h22 | Conferir de novo, com a folha final da primeira rodada | A página em inglês e o pacote do site refeitos, e a rodada final de conferências da primeira arte. Os números estão em "Como testar", abaixo |
| ~17h13 a 17h22 | Consertar o que a avaliação apontou | A Plataforma sem moldura, com a linha do número e a janela saindo pela borda da tela; as dúvidas de volta à lista com fios; a fileira que desliza só no celular; e os defeitos pontuais (lista em "O que foi construído"). Fotos novas em 390, 320, 700 e 768 px de largura |
| ~17h10 | "avalie seu trabalho com base no que a internet diz" | Uma leitura independente: um agente que não participou do desenho leu as fotos e o código e respondeu, uma a uma, as 29 perguntas da régua tirada da pesquisa. Não rodou nada. O veredito: "todos os elementos" cumprido por inteiro; "totalmente diferente" cumprido no meio da página e não no topo; "menos alinhado" cumprido em parte |
| ~17h09 | Provar as ferramentas que mudaram | A prova dos defeitos plantados: das 26 provas, 25 saíram como deviam. A que falhou era a prova nova, com a varredura, que não enxerga aquele defeito. A prova ficou com a sonda das larguras, que acusa, e foi repetida: como devia |
| ~16h47 a 17h | A rodada de conferências da primeira versão | Varredura limpa em nove larguras; sonda das 83 larguras sem transbordo, depois de ensinada a não acusar a fileira; conferência geral com 50 de 50, depois de o roteiro aprender a deslizar a fileira; Firefox com 78 de 78; e a rolagem num celular lento medida com e sem a arte |
| Tarde | Desenhar a arte, bloco por bloco, e retocar pelas fotos | A folha `celular/celular.css`, ligada no `index.html`. As fotos mostraram o que retocar: os desenhos que não chegavam à borda, um título quebrando com uma palavra só, a aba de um perfil em duas linhas em 320 px, o tablet |
| Tarde | Ligar a pasta nova às ferramentas | A página em inglês, as cópias de prova e o gerador do pacote do site passaram a levar a pasta `celular/`. Entrou a ferramenta das pranchas, `scripts/celular/prancha.cjs` |
| Tarde | "Se você precisar pesquisar na internet" | Uma pesquisa com 64 fontes (W3C, Google, Apple, Android, Nielsen Norman Group, Baymard e outras), que virou uma régua de 29 perguntas e uma lista dos sinais que fazem uma página parecer modelo pronto |
| ~16h18 | "Hoje você vai montar uma pasta dentro dos nossos arquivos, onde a gente vai ter uma interface separada para usuários que acessarem nosso site pelo mobile", "um design totalmente diferente", "não é para tirar nenhum dado", "Não pode ficar aquele negócio muito alinhado" | A leitura do pedido: uma arte própria para celular e tablet, com tudo o que o computador mostra, em cerca de duas horas, para o dono olhar e desenhar por cima o que não gostar |

## O que foi construído

A folha vale em telas de até 960 px de largura, em pé, e também nas deitadas com
mais de 500 px de altura. O celular deitado fica de fora e continua com a
arrumação de `css/style.css`, acertada em 22/12/2026. Sem a folha, a página
volta ao celular de antes, que era a coluna do computador empilhada. Acima de
960 px nada muda.

**À noite: o celular refeito, até 640 px.** A primeira arte punha cada bloco na
largura inteira da tela, um embaixo do outro: a página somava cerca de 15.000 px
de altura, ou 21 telas num celular de 390 por 844. A arte nova tem 13 telas no
mesmo tamanho.

| Bloco | Como fica no celular |
| --- | --- |
| A página | As seções ficam mais juntas. O nome de cada seção, que fica acima do título, vira uma linha pequena, em maiúsculas, com um traço na frente. A introdução fica um ponto menor |
| Topo | O bloco escuro acaba em curva. Os dois botões ficam lado a lado e dividem a linha. Em telas de até uns 350 px eles não cabem assim: o segundo desce. O calendário fica inteiro dentro da tela |
| Plataforma | As quatro frentes são cartões que deslizam de lado, com uma aba para cada uma. Em cada cartão: o número e o nome em cima, o texto e, no pé, a janela do desenho, de uma borda à outra. Os quatro cartões têm a mesma altura |
| Reservas diretas | O bloco escuro tem os quatro cantos arredondados. As duas vias da conta ficam lado a lado, para se comparar de relance, e a do site próprio leva o verde do valor. Os seis cartões ficam numa grade, todos à vista, sem gesto: um largo, dois meios, um largo, dois meios |
| O problema | Um cartão por situação, deslizando de lado, com pontos embaixo. Em cima, em cinza, o número e a situação. Embaixo, em roxo cheio, a solução |
| Depoimentos | Os três deslizam de lado, com pontos embaixo. O texto é o mesmo do computador, palavra por palavra |
| Para quem | Os três perfis numa lista só, dentro de um cartão, com um fio entre eles |
| Ferramentas | As fichas ficam mais estreitas, para a seguinte aparecer mais |
| Planos | No alto, três partes com o nome e o preço de cada plano: os três se comparam sem deslizar. Embaixo, os cartões deslizam de lado e abrem no Core. A lista tem a altura do plano que está na tela. O onboarding tem borda tracejada, com o preço ao lado do texto |
| Dúvidas | A lista dentro de um cartão branco, com fios finos entre as perguntas |
| Agendar | O cartão fica centralizado, com um botão cheio e o segundo caminho só em letra |
| Atalho | Um botão "Agendar demonstração" flutua no pé da tela. Aparece depois do topo, some enquanto os cartões dos planos estão na tela e some de vez quando o cartão de agendar chega |

Em telas de até 380 px, o atalho sai do meio e vai para a esquerda, para não
encostar no botão de voltar ao topo. Em telas com menos de 320 px, como a capa
de um celular dobrável, os valores da conta encolhem e o preço do onboarding
desce para a linha de baixo do texto.

**O que o JavaScript cria no celular.** Quatro peças não estão no HTML: as abas
(um botão para cada cartão, com o nome dele, em cima das frentes), as partes (as
mesmas abas, lado a lado numa caixa, em cima dos planos, com o nome e o preço),
os pontos (um para cada cartão, embaixo das situações do problema e dos
depoimentos, só para mostrar onde se está) e o atalho de agendar. Quem as cria é
o `interface/celular.js`, e quem pede é a folha de estilo, por variáveis de CSS.
Sem a variável (no computador, no tablet, no celular deitado e na impressão)
nada é criado, e o que já existia sai da página. Não há texto novo: o que as
peças dizem é copiado da própria página, e sai em inglês na página em inglês.
Sem JavaScript as listas deslizam do mesmo jeito, com a barra de rolagem do
navegador.

**A lista dos planos com a altura do plano da vez.** Numa lista que desliza,
todo cartão fica com a altura do maior. O Core, que abre a lista, traz menos
itens que os vizinhos e ficava com uns 80 px de vazio no pé do cartão. A lista
passou a ter a altura do plano que está na tela: em 390 px, 533 px no Start,
457 px no Core e 535 px no Max. O mesmo arquivo de JavaScript mede cada plano e
escreve a altura. Indo de um plano ao vizinho, ela vai de uma à outra junto com
o dedo, e o que fica embaixo da lista sobe e desce com ela. Sem JavaScript os
três ficam com a altura do maior.

**O que mais mudou na página, à noite.** O desenho em laço de cada cartão das
Reservas diretas passou a ser um bloco próprio do descanso, que é o que pausa as
animações fora da tela (`interface/descanso.js`). E a folha ganhou um bloco para
o alto contraste do Windows, em que a aba e o ponto da vez, que se marcam pelo
fundo, usam as cores do próprio sistema.

**As ferramentas.** Entraram quatro em `scripts/celular/`, além da prancha da
tarde: `fileira.cjs`, que fotografa e confere os cartões de cada lista, um por
um; `medir.cjs`, que mede uma peça em várias larguras; `regras.cjs`, que mostra
o que as folhas de estilo já dizem de um bloco; e `animacoes.cjs`, que diz quais
animações rodam em cada seção. As ferramentas de conferência aprenderam a
percorrer as listas (o detalhe está em "Arquivos novos", abaixo).

**À tarde: a primeira arte, que hoje vale no tablet.** A tabela conta como a
primeira rodada deixou cada bloco, e o que disso vale hoje.

| Bloco | Como ficou na primeira rodada | O que vale hoje |
| --- | --- | --- |
| A página | O respiro de cima e de baixo de cada seção cresce com a tela e para em 64 px. No tablet, a introdução de cada seção para em cerca de 70 letras por linha | No tablet. No celular as seções ficaram mais juntas |
| Topo | O bloco escuro acaba arredondado. No celular, um botão cheio e, embaixo, o segundo caminho só em letra, com o calendário saindo pela borda direita da tela | O arredondado, nas duas artes. O resto foi trocado no celular |
| Plataforma | Sem moldura: o texto fica direto na página, e só o desenho é janela. Cada frente abre com uma linha fina que leva o número (01 a 04) e segue até a borda da tela. A janela do desenho sai pela mesma borda: a direita nas frentes ímpares, a esquerda nas pares. Ao aparecer, a linha se desenha a partir do número. No tablet, o texto fica de um lado e a janela do outro | No tablet. No celular virou quatro cartões que deslizam |
| Reservas diretas | O bloco escuro com os quatro cantos arredondados. No celular, as duas vias da conta em caixas e os seis cartões numa fileira que deslizava de lado. No tablet, os seis ficam dois por linha | O bloco, nas duas artes. Os dois por linha, no tablet. No celular a fileira virou uma grade |
| O problema | Uma conversa: a situação é o balão da esquerda, cinza, com o número no alto; a solução responde logo abaixo, à direita, em cartão branco de borda roxa | No tablet |
| Depoimentos | Os três à vista, um embaixo do outro. O primeiro em roxo cheio, com a letra branca; os outros dois recuados, um para cada lado | No tablet |
| Para quem | Os perfis como pastas: a situação de cada um é a aba, em roxo, cada aba um pouco mais para a direita que a de cima | No tablet, até 860 px |
| Ferramentas | Com uma ficha por tela, o texto de cada ficha começa logo abaixo do título | Continua no celular, com as fichas mais estreitas |
| Planos | O onboarding com borda tracejada, sem o peso de um plano. No celular, os três planos empilhados, com o preço ao lado do nome e o selo do Core como faixa de cima do cartão | O onboarding tracejado, nas duas artes. O resto foi trocado no celular |
| Dúvidas | Como no computador: uma lista com fios, sem caixa | No tablet. No celular a lista ganhou um cartão em volta |
| Agendar | No celular, o cartão mais perto das bordas, o texto à esquerda e os botões da largura do cartão | Trocado no celular |

Consertado por causa da avaliação independente, entre 17h13 e 17h22. O que era
só do celular foi trocado à noite pela arte nova:

- a Plataforma perdeu o cartão e o número grande e vazado, que saía com os
  contornos dos algarismos se cruzando;
- as dúvidas, que a primeira versão tinha posto em cartões, voltaram à lista;
- a fileira que desliza deixou de valer no tablet, onde cabem dois cartões por
  linha;
- o espaço entre os dois botões do topo passou de 2 px para 8 px, para o dedo
  não pegar o vizinho;
- no tablet, o chamado de manutenção da frente 03 passou a usar a arrumação
  compacta que o computador já dava até 520 px, e o vazio entre duas seções
  caiu de quase 190 px para 128 px;
- em 320 px, "Lembrete de check-in" e "Pesquisa pós-estadia" voltaram a caber
  numa linha, porque as janelas ficaram mais largas sem o cartão em volta. Até
  380 px, a explicação de cada via da conta descia para a linha de baixo do nome
  e o valor do quadro de receita encolhia um ponto;
- o buraco entre o título e o texto das fichas das ferramentas saiu;
- os balões da conversa ficaram mais estreitos (80% e 85% da largura, eram 88% e
  90%), a situação ganhou entrelinha de 1,5, e os recuos dos depoimentos
  cresceram, para o vai e vem se perceber;
- as pílulas de "Para quem" voltaram a ficar retas: tortas em pouco mais de um
  grau, liam como imprecisão.

Consertado no fim da primeira rodada, perto das 17h55, quando a resposta de cada
pergunta da régua foi conferida: o foco do teclado no controle da diária, na
conta da comissão. O cabeçalho fica fixo no alto da tela, e uma regra do
`css/style.css` já mandava o navegador parar abaixo dele o link, o botão ou a
pergunta que recebe o foco. O controle tinha ficado de fora: voltando com
Shift+Tab, recebia o foco inteiro atrás do cabeçalho. Vale para todas as
larguras, e não só para o celular. Entrou na regra, com uma palavra, e passou a
parar a 100 px do alto da tela, à vista.

O que a avaliação independente apontou e não foi feito na primeira rodada, com o
que aconteceu depois:

- **O carrossel das ferramentas anda sozinho também no toque** e só para com o
  dedo em cima. As cenas dos seis cartões e o calendário do topo também rodam
  sem pausa. É movimento que já existia antes deste dia, está registrado como
  decisão em `decisoes/movimento.md` ("Doze fichas que passam de lado
  sozinhas") e pede JavaScript: continua para o dono do projeto decidir
  (TAREFAS 1.19). Com "reduzir movimento" ligado no aparelho, nada disso anda.
- **A fileira dos seis cartões não recebia foco de teclado no Safari.** À noite
  a fileira deixou de existir. As duas listas novas que só têm pontos recebem o
  foco do teclado, e falta dar nome a elas para o leitor de tela (TAREFAS 2.5).
- **A barra fixa no pé da tela, com o botão de agendar.** À tarde ficou de fora,
  porque a pesquisa não achou estudo de peso a favor. À noite entrou, como um
  atalho pequeno, por escolha do desenho: fica para o dono do projeto aprovar ou
  tirar (TAREFAS 1.17).
- **A primeira tela mudou pouco.** À noite os dois botões ficaram lado a lado e
  o calendário passou a caber inteiro na tela, mas a composição continua a do
  computador. Mudar mais é desenho a combinar com o dono (TAREFAS 1.20).
- **As letras de 10 e 11 px dentro dos desenhos das janelas.** São do desenho do
  computador: crescer pede redesenhar as janelas. Desde a noite a arte do
  celular também escreve letra de 11 px, em cinco lugares (TAREFAS 1.21).
- **O atributo `sizes` da imagem do financeiro,** que descreve ao navegador a
  largura antiga dela no tablet e, desde a noite, também no celular
  (TAREFAS 2.6).
- **A fileira das Reservas sem setas,** enquanto o carrossel das ferramentas tem.
  A fileira deixou de existir à noite. As quatro listas novas não têm setas: têm
  abas ou pontos.

## Regras e decisões novas

| Regra ou decisão | Por quê |
| --- | --- |
| A arte do celular é uma folha a mais no mesmo HTML, e não uma página separada | O Google recomenda o mesmo HTML no mesmo endereço para todo aparelho, por ser o caminho que dá menos manutenção. A regra do projeto já pedia "mesmo HTML". E a tradução, as conferências e o pacote do site continuam saindo de um lugar só (`decisoes/celular.md`) |
| A condição de largura (`@media`) fica dentro do arquivo, e não na linha que o chama | O gerador do pacote do site descarta o atributo `media` dessa linha |
| Nada some: todo elemento do computador aparece no celular. O que desliza de lado mostra a ponta do cartão seguinte e tem uma aba ou um ponto para cada cartão | Pedido do dono: "não é para tirar nenhum dado". A ponta e a marca dizem que há mais cartões |
| São duas artes, e uma não mexe na outra: a do celular, até 640 px, e a do tablet, de 641 a 960 px | Pedido da noite: "é apenas para mobile". A arte do tablet é a da tarde, e não foi olhada de novo por ele |
| No celular, compor em vez de empilhar, com peças menores | Pedido da noite: "Não é você nivelar tudo um atrás do outro" e "você pode diminuir o tamanho também". A primeira arte era uma coluna de blocos da largura da tela |
| No celular, os planos e os depoimentos deslizam de lado. À tarde a regra era a contrária | Empilhados, eram boa parte da coluna que foi rejeitada. A pesquisa recomenda empilhar. O que compensa: as três partes no alto mostram o nome e o preço dos três planos sem deslizar, a lista abre no Core, e o primeiro depoimento aparece inteiro. Fica para o dono decidir (TAREFAS 1.22) |
| No celular, os seis cartões das Reservas diretas ficam numa grade, todos à vista | À tarde eram a única fileira, com cinco paradas num celular de 390 px. A referência fala em chegar ao fim em 3 ou 4 gestos |
| O que o HTML não tem, o JavaScript cria só no celular, e só quando a folha de estilo pede | A regra do projeto pede o mesmo HTML. A folha pede por variáveis de CSS (`--desliza`, `--altura` e `--atalho`). Sem a variável, nada é criado, e o que existia sai da página |
| O arquivo que cria ou tira elemento carrega antes do `interface/adaptacao.js` | O `adaptacao.js` repõe no lugar o trecho que estava sendo lido quando a janela muda de tamanho. As abas e os pontos ocupam altura: têm de entrar ou sair antes dessa conta |
| A lista dos planos tem a altura do plano que está na tela | Com os três na altura do maior, o Core ficava com uns 80 px de vazio no pé do cartão |
| Medida de cartão numa lista que desliza se tira pelo lugar no layout, e não pela caixa na tela | Quando a janela muda de tamanho, o `adaptacao.js` desloca os cartões, e no meio do caminho a caixa na tela não diz onde o cartão fica |
| O bloco do descanso é o menor que contém a animação | No celular, o cartão das Reservas diretas é bem mais alto que o desenho dele: com o cartão como bloco, o desenho seguia rodando fora da tela |
| O atalho de agendar entrou por escolha do desenho, para o dono aprovar ou tirar | No celular o botão do cabeçalho fica dentro do menu. A pesquisa não achou estudo de peso a favor de botão fixo no pé, só testes de fornecedores, com resultado misto (TAREFAS 1.17) |
| "A letra de leitura não muda de tamanho" e "a arte não soma caixa" valem só no tablet | Eram regras da tarde. À noite o dono pediu peças menores e um desenho composto, e a arte nova do celular é feita de cartões, com a letra menor |
| Raios de canto. No tablet, três: 28 px nos blocos de seção, 20 px nos cartões e 16 px nas caixas de dentro e nas janelas. No celular, 28 e 20 px, e as caixas de dentro com o canto menor que o da caixa de fora | À tarde a primeira versão tinha cinco medidas espalhadas. No celular, a caixa dentro de caixa pede o canto menor |
| Cor só por variável de `tema/tema.css`, com uma exceção: o alto contraste do Windows | A regra do projeto: nenhuma cor nova escrita na folha. No alto contraste, o navegador troca as cores pelas do sistema, e a folha usa os nomes delas |
| O celular deitado fica fora da arte | A arrumação dele foi acertada em 22/12/2026 |
| Ferramenta que acusa o que não é defeito se conserta, e o conserto se prova com um defeito plantado | À tarde a sonda e a conferência acusavam os cartões que esperam o gesto na fileira, e ganharam a prova `o`. À noite entraram a `o2`, a `o3` e a `o4`: texto vazando do cartão, plano cortado no pé e plano com pé vazio |

## Arquivos novos

| Arquivo ou pasta | O que é |
| --- | --- |
| `celular/celular.css` | a arte do celular e do tablet. O cabeçalho diz o que muda em cada bloco e as regras da folha. O bloco do celular foi refeito à noite |
| `celular/LEIA-ME.md` | quando a folha vale, como ver e as regras para mexer |
| `interface/celular.js` | da noite. Só no celular: cria as abas, as partes, os pontos e o atalho de agendar, e escreve a altura da lista dos planos. É o único arquivo de `interface/` que cria elementos |
| `decisoes/celular.md` | a decisão, o porquê de cada bloco nas duas rodadas, onde a arte nova vai contra a pesquisa, o que ficou de fora, a régua de 29 perguntas e as fontes |
| `scripts/celular/prancha.cjs` | fotografa a página de tela em tela, numa largura de celular ou de tablet, e junta as telas lado a lado em pranchas. Grava em `.tmp/celular/` |
| `scripts/celular/fileira.cjs` | da noite. Fotografa, um por um, os cartões das listas que deslizam de lado, que a prancha não alcança. Confere a aba ou o ponto marcado em cada parada e o pé de cada cartão |
| `scripts/celular/medir.cjs` | da noite. Mede uma peça em várias larguras de tela: a caixa, a letra, as linhas do texto |
| `scripts/celular/regras.cjs` | da noite. Mostra todas as regras de CSS que citam um bloco, nas quatro folhas da página. Não abre o navegador |
| `scripts/celular/animacoes.cjs` | da noite. Diz quais animações rodam em cada seção, e em que peça: na tela, fora dela ou de lado |
| `resumos/Homio Stay — resumo do dia 25 12 2026.md` | este resumo |

Arquivos que mudaram à tarde: `index.html` (duas linhas no começo, que chamam a
folha nova), `en/index.html` e `site-novo/arquivos/components/homio-stay/estilo.css`
(gerados de novo), as listas de pastas das ferramentas
(`scripts/idioma/ingles.cjs`, `scripts/idioma/copia.cjs`,
`scripts/navegadores/plantado.cjs`, `scripts/site-novo/gerar.cjs`,
`scripts/site-novo/js.cjs` e `scripts/site-novo/css.cjs`), as ferramentas de
conferência (`scripts/conferir/roteiro.js`, `scripts/sonda/sonda3.cjs`,
`scripts/navegadores/roteiro.cjs` e `scripts/conferir/plantados.cjs`, que também
ganhou a pasta nova na lista dela), o `css/style.css` (uma palavra numa regra,
a do foco do controle da diária, e duas linhas no comentário do começo), dois
comentários (o do começo do `.vercelignore` e um do
`scripts/desenhos/desenhos.cjs`) e os documentos.

Arquivos que mudaram à noite: `celular/celular.css` (o bloco do celular, o das
telas com menos de 320 px e, no fim, o do toque e o do alto contraste),
`index.html` (a linha que carrega o `interface/celular.js`),
`interface/interface.css` (a regra que mantém as abas, os pontos e o atalho
escondidos fora da arte do celular), `interface/descanso.js` (um bloco a mais na
lista) e `interface/nucleo.js` (um comentário). Gerados de novo: `en/index.html`
e a pasta `site-novo/arquivos/`, que passou a ter 32 arquivos, com o
`interface/celular.js`. Nas ferramentas: `scripts/site-novo/gerar.cjs` e
`scripts/site-novo/moldes/index.js`, que ganharam o arquivo novo;
`scripts/site-novo/provar.cjs`; `scripts/conferir/roteiro.js`;
`scripts/conferir/plantados.cjs`; `scripts/sonda/sonda3.cjs`;
`scripts/navegadores/roteiro.cjs`; e `scripts/firefox/firefox.cjs`. E os
documentos: `ENTREGA.md`, `TAREFAS.md`, `README.md`, `scripts/LEIA-ME.md`,
`site-novo/LEIA-ME.md`, `celular/LEIA-ME.md` e, em `decisoes/`, `celular.md`,
`problema-e-solucao.md`, `movimento.md`, `pagina-leve.md` e `navegadores.md`.

O que mudou nas ferramentas de conferência, nas duas rodadas:

- `scripts/conferir/roteiro.js`: conta colunas por faixas que não se sobrepõem
  (antes contava bordas esquerdas, e os recuos dos depoimentos pareciam duas
  colunas). Um filho que vai de ponta a ponta é uma linha, e não uma coluna: sem
  isso, a grade das Reservas diretas no celular saía como "1 por linha". Desde a
  noite, percorre as quatro listas que deslizam, cartão por cartão, e confere
  que cada cartão cabe inteiro na tela, que a ponta do segundo aparece, que a
  aba ou o ponto marcado é o do próprio cartão e que nenhum corta o próprio pé.
  Nos planos, também que a lista abre no Core e que a altura acompanha o plano
  da vez.
- `scripts/sonda/sonda3.cjs`: a mesma contagem de colunas, e não acusa o cartão
  que espera o gesto dentro de uma lista que desliza. Texto que vaza do próprio
  cartão continua sendo acusado.
- `scripts/conferir/plantados.cjs`: são vinte defeitos e 29 provas. Quatro
  defeitos são das listas: `o` (a lista das frentes sem poder deslizar) e `o2`
  (o nome de um plano mais largo que o cartão), cobrados da sonda das larguras;
  e `o3` (o plano da vez cortado no pé) e `o4` (o plano em destaque com pé
  vazio), cobrados do `fileira.cjs`. A cópia sem defeito passa por cinco
  ferramentas.
- `scripts/navegadores/roteiro.cjs`, o roteiro da medição em vários navegadores:
  antes de contar as entradas da página, desliza cada lista até os blocos que
  esperam o gesto nela, e escreve quantos buscou assim. Desde a noite, conta
  como "à vista" só o que tem área na tela, e não a ponta de um cartão, e a
  cópia que ele guarda da lista de blocos do descanso ganhou o bloco novo.
- `scripts/firefox/firefox.cjs`: ganhou um passo só do celular. Confere que as
  quatro listas deslizam, que há uma aba ou um ponto por cartão, que a marca
  acompanha até o último, que a foto do financeiro cobre a janela dela e que
  nenhum dos três planos fica com o pé cortado nem vazio.
- `scripts/site-novo/provar.cjs`, a prova do pacote: foi adaptada num ponto, a
  conferência de texto cortado em inglês. Nunca rodou com a arte do celular
  (TAREFAS 2.8).

## Problemas encontrados e como foram resolvidos

Na segunda rodada, à noite:

| Problema | Causa | Como ficou |
| --- | --- | --- |
| A primeira arte foi rejeitada pelo dono do projeto | Cada bloco ocupava a largura inteira da tela, um embaixo do outro, com letra e botões grandes: 21 telas num celular de 390 por 844. Ela tinha seguido de perto a pesquisa e a lista de sinais de modelo pronto | O celular foi refeito, com peças menores, compostas lado a lado: 13 telas no mesmo tamanho. Onde a arte nova vai contra a pesquisa está escrito, ponto por ponto, em `decisoes/celular.md` |
| A leitura saía do lugar quando a janela cruzava 640 px | O `interface/celular.js` carregava depois do `interface/adaptacao.js`: o trecho lido era reposto antes de as abas e os pontos entrarem na página | O `celular.js` carrega antes |
| Os cartões que esperam o gesto, à direita, ficavam apagados | A entrada ao rolar só acende o que chega à tela, e esses cartões só chegam com o gesto | A folha acende de saída os cartões das quatro listas. O que há dentro de cada um continua esperando ele chegar à vista |
| Nas frentes, a janela do desenho ficava estreita, com uma faixa branca ao lado | No computador os dois lados da frente se alinham pelo alto, e a regra era herdada pela coluna do celular. A suspeita na hora foi o tamanho do desenho, e não era | A folha pede que cada parte vá de uma borda à outra (`align-items: stretch`) |
| A tela do financeiro não cobria a janela dela | No celular a janela é mais alta que no computador e muda de altura com a tela | A foto cresce com a janela, pelas medidas da própria janela (`cqh` e `cqw`), com o corte sempre no mesmo ponto |
| A parte roxa de um cartão do problema começava 14 px abaixo das outras | A altura mínima de uma caixa conta o respiro dela, e a conta não tinha os 14 px do respiro de baixo | A conta passou a ser `calc(5.4em + 14px)` |
| Com o menu do celular aberto, o atalho continuava recebendo toque | O menu deixa o resto da página sem foco e sem toque, numa lista feita quando a página carrega. O atalho nasce depois e não entrava nela | O atalho copia o estado do vizinho, o botão de voltar ao topo, e acompanha cada mudança. No site da Homio o menu é outro, e isso não foi visto lá |
| O atalho encostava no botão de voltar ao topo, nas telas estreitas | Os dois ficam no pé da tela | Até 380 px o atalho vai para a esquerda |
| A ferramenta dos navegadores contava como vista a ponta do cartão seguinte | Ela contava "à vista" só pela altura, e a ponta está na altura da tela | Passou a contar pela área: 15% do elemento na tela, contando a largura |
| A conferência dizia "1 por linha" na grade dos seis cartões | Os dois cartões largos vão de ponta a ponta, e a conta de colunas os tomava por uma coluna por cima dos outros | Um filho que vai de ponta a ponta passou a contar como linha |
| A prancha não mostrava os cartões que esperam o gesto | Ela rola a página para baixo e só fotografa o cartão que está à vista em cada lista | Entrou o `scripts/celular/fileira.cjs`, que vai até cada cartão |
| O Core ficava com uns 80 px de vazio no pé do cartão | Numa lista que desliza, todo cartão fica com a altura do maior, e o Core traz menos itens | A lista passou a ter a altura do plano que está na tela. A página, em 390 px, passou de 9.334 para 9.255 px de altura |
| Depois de alargar e estreitar a janela, a parte marcada no alto dos planos podia não ser a do plano à vista | O `celular.js` media as paradas da lista pela caixa do cartão na tela, que o `adaptacao.js` desloca enquanto a janela muda de tamanho | Passou a medir pelo lugar do cartão no layout |
| Com a página parada na seção seguinte às Reservas diretas, 15 animações rodavam fora da tela | O descanso pausava o cartão inteiro, e no celular o cartão é bem mais alto que o desenho em laço dele: com só a beirada do cartão à vista, o desenho seguia rodando | O desenho de cada cartão virou um bloco próprio do descanso. Medido de novo: nenhuma |
| A ferramenta do peso conta cerca de 38 animações rodando e 35 fora da tela, parada na Plataforma, em 390 px | É o rodízio de cores do calendário do topo: os últimos 25 px do calendário ainda estão na tela, atrás do cabeçalho fixo, e o descanso não sabe do cabeçalho. Não veio da arte nova: uma cópia da página do commit de 24/12/2026 deu 43 e 40 | Ficou como estava. Virou uma melhoria possível (TAREFAS 2.9) |
| Uma rodada da prancha travou por mais de meia hora, sem escrever nada | Não se achou a causa | Parada e repetida: saiu em menos de um minuto |
| Um script que trocava um trecho de várias linhas não achava o trecho no `interface/nucleo.js` | Nesta pasta convivem dois fins de linha: o do Windows, nos arquivos que ninguém regravou desde que o git os entregou, e o comum, nos regravados | Trocar com a ferramenta de edição, ou olhar o fim de linha do arquivo antes |

Na primeira rodada, à tarde:

| Problema | Causa | Como ficou |
| --- | --- | --- |
| Os desenhos da Plataforma não chegavam à borda | O `css/style.css` fixa a largura da caixa do desenho em 100%, e a margem negativa não alargava a caixa | A folha solta a largura (`width: auto`). Hoje vale no tablet |
| Na primeira versão, um título da Plataforma quebrava com uma palavra só ao lado do número | O equilíbrio de linhas do CSS (`text-wrap: balance`) com o número flutuando ao lado | Trocado por `pretty`. Depois o Firefox avisou que ainda não aceita `pretty`, e entrou `wrap` antes dele. Na versão final o número saiu do lado do título, e a troca deixou de ser necessária |
| Uma etiqueta em caixa alta acima dos títulos, acrescentada na primeira versão | A pesquisa cita o selo acima do título como sinal de modelo pronto | Removida à tarde. No celular, voltou à noite: o nome de cada seção em letra pequena, em maiúsculas |
| A aba do terceiro perfil saía em duas linhas em 320 px | O degrau das abas era fixo | O degrau acompanha a largura da tela. No celular os perfis deixaram de ser pastas à noite |
| No tablet, linhas de 76 letras ou mais nos depoimentos e nos perfis | O cartão é largo | Teto de cerca de 70 letras por linha |
| A sonda das 83 larguras acusou texto "fora" em 35 larguras | Eram os cartões da fileira, que esperam o gesto fora da tela | A sonda passou a não acusar o que está dentro da fileira que desliza. Repetida: nenhum achado |
| A conferência geral deu 48 de 50 | Contava só os cartões já à vista, sem deslizar a fileira, e contava colunas pela borda esquerda | O roteiro passou a deslizar a fileira e a contar colunas por faixas. Repetida: 50 de 50 |
| O caso da rolagem num celular lento deu defeito | A máquina estava ocupada. Repetido sozinho, passou. Medido com a arte, sem ela e com cada bloco desligado, variou de 15 a 31 quadros lentos entre rodadas iguais, para um limite de uns 19 | A primeira arte não pesava de forma mensurável: quem oscila na beira do limite é o próprio teste, nesta máquina, neste dia. O código não foi mexido por isso (TAREFAS 0.6) |
| A prova nova "o" não foi acusada pela varredura | A varredura deixa passar o que sai da janela quando um bloco de fora corta a sobra, e a seção de Reservas corta o que sai pelos lados dela | A prova ficou só com a sonda das larguras, que acusa, e a ferramenta explica o motivo num comentário. Repetida: como devia |
| O número grande e vazado saía com os contornos dos algarismos cruzados | Letra apertada com contorno, numa fonte variável. E número grande e vazado é figura de modelo pronto | O número virou a ponta de uma linha fina, pequeno e cheio |
| A primeira versão tinha somado caixas: um cartão em cada frente e em cada dúvida | Na Plataforma eram três níveis: cartão, janela e cartõezinhos | Plataforma sem moldura e dúvidas em lista. Virou regra da folha, que hoje vale só no tablet |
| No celular, o número da frente saiu no meio da tela e sem a linha | O `css/style.css` centraliza o número (`justify-self: center`), e o Chrome deste computador aplicou isso também fora de grade: a caixa encolhia até o número, e a linha ficava sem lugar | A folha pede a largura inteira (`justify-self: stretch`). No tablet já estava assim |
| No tablet, o chamado de manutenção partia o título em duas linhas | Três colunas numa janela de uns 320 px | As regras que o computador dá até 520 px foram repetidas no tablet |
| Em 320 px, rótulos partidos no hífen dentro das janelas | Dentro do cartão a janela perdia a moldura e o respiro dele | Sem o cartão, a janela ficou cerca de 36 px mais larga, pela conta das medidas da folha, e os rótulos couberam numa linha na foto |
| A sonda das larguras passou a dizer "1 coluna" para a frente da Plataforma no tablet | Ela contava a linha do número, que vai de ponta a ponta, como se fosse uma coluna por cima do texto e do desenho | A conta deixa de fora o filho que atravessa os outros. Repetida: 3 para 2 colunas em 960 px e 2 para 1 em 640 px, e nenhum transbordo |
| O WebKit de teste acusou quatro dos seis cartões de Reservas como "sem entrar" | Os quatro ficavam para fora da tela, na fileira, e só entravam com o gesto: descer a página não os trazia. Era a ferramenta que esperava o que a página não promete | A ferramenta dos navegadores passou a deslizar a fileira até cada um antes de contar as entradas. Repetida como iPhone 12 Pro, no WebKit e no Chrome: as 66 entradas, com a nota de que quatro foram buscadas assim |
| Voltando com Shift+Tab, o controle da diária recebia o foco atrás do cabeçalho | A regra do `css/style.css` que segura o foco abaixo do cabeçalho fixo valia para link, botão e pergunta, e o controle tinha ficado de fora. Medido no Chrome em 1366, 768 e 390 px: o controle parava de 0 a 44 px do alto, e o cabeçalho vai até 83 px | O controle entrou na regra. Medido de novo nas três larguras: para a 100 px do alto, à vista |
| Um comando que apagava uma pasta temporária foi barrado | Trava de segurança do Claude Code: o alvo da remoção vinha de outro comando | Nada rodou na hora. As duas pastas de teste, cópias da página para medir a rolagem, foram apagadas às 17h24, com o caminho escrito por extenso |
| O aviso de fim do teste do Firefox dizia "saída 1" | A saída era de um filtro posto no fim da linha de comando, e não da ferramenta | A ferramenta tinha saído com 0. Vale conferir a saída da ferramenta antes de acreditar no aviso |

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 4. O que mudou neste dia, pelo
Live Server:

- **Celular:** estreitar a janela do navegador para 640 px ou menos, ou abrir as
  ferramentas de desenvolvedor (F12) e escolher um modelo de celular. Rolar do
  topo ao fim e olhar bloco por bloco, pela tabela do celular em "O que foi
  construído".
- **As quatro listas que deslizam:** nas frentes da Plataforma, nas situações do
  problema, nos depoimentos e nos planos, arrastar os cartões de lado. A ponta
  do cartão seguinte fica à vista, a lista para sempre com um cartão alinhado, e
  a aba ou o ponto da vez acompanha. Tocar numa aba leva ao cartão dela.
- **Os planos:** a lista abre no Core. Passando de um plano ao vizinho, a altura
  da lista acompanha o dedo, e nenhum plano fica com vazio no pé nem sai
  cortado.
- **O atalho:** "Agendar demonstração" aparece no pé da tela depois do topo,
  some enquanto os cartões dos planos estão na tela e some de vez quando o
  cartão de agendar chega.
- **Girar o celular:** as abas, os pontos e o atalho somem, e a página volta à
  arrumação do celular deitado.
- **Tablet:** a mesma coisa entre 641 e 960 px de largura. A Plataforma fica em
  duas colunas, sem moldura, e os seis cartões de Reservas, dois por linha. Não
  há listas que deslizam, abas, pontos nem atalho.
- **Computador:** acima de 960 px nada muda.
- **Inglês:** clicar em "EN" no menu. A arte é a mesma.

Com o Node (neste computador, o portátil da pasta temporária), a partir da raiz
do projeto:

- `node scripts/celular/prancha.cjs` fotografa a página inteira em 390 por 844
  e grava as pranchas em `.tmp/celular/`. Com `--largura 768 --altura 1024` sai
  o tablet, e com `--arquivo en/index.html --nome ingles`, o inglês.
- `node scripts/celular/fileira.cjs` fotografa cada cartão das quatro listas e
  confere a marca e o pé de cada um.
- `node scripts/celular/medir.cjs ".hero__acoes .btn" --larguras 320,360,390,430`
  mede uma peça em várias larguras.
- `node scripts/celular/animacoes.cjs` diz quais animações rodam em cada seção.

As fotos mais recentes que há em `.tmp/celular/`, tiradas entre 21h00 e 21h02:
`v10-390` (a página em 390 px, 13 telas), `v10-tablet-768` (o tablet, 16 telas)
e `v10-390-fileira`, com os cartões de cada lista. As da primeira arte continuam
lá, com os nomes `v3-390` (21 telas), `v3e-320`, `v3m-700` e `v3t-768`. A pasta
`.tmp/` fica fora do git.

**O que a rodada de conferência da segunda arte deu.** Feita das 21h03 às
21h23, com a página como foi gravada, uma ferramenta por vez. Depois dela nenhum
arquivo da página mudou.

- página em inglês: já estava em dia, com 562 textos. Pacote do site: 32
  arquivos, dos quais mudaram três;
- conferência geral: 50 de 50 itens. No celular, os cartões das quatro listas
  passam inteiros pela tela, nenhum com o pé cortado, e a lista dos planos
  acompanha o plano da vez (533, 457 e 535 px);
- casos: nenhum defeito e as duas notas de sempre, em 23 medidas de 14 casos;
- peso das animações, na largura de celular e com o processador quatro vezes
  mais lento: nenhuma animação rodando fora da tela, de 58 a 60 quadros por
  segundo com a página parada e 45 rolando. Em 1440 px, 60 quadros por segundo;
- varredura em nove larguras, de 320 a 1920 px: limpa. Sonda das 83 larguras:
  nenhuma com transbordo ou texto cortado;
- botão de idioma: 27 de 27. Defeitos plantados: 29 provas, todas como deviam;
- Firefox sem janela, em três rodadas. Na primeira, tudo certo até a etapa das
  fotos, em que a ferramenta parou por um erro do Firefox, e não da página. Na
  segunda, com o computador ocupado por outros programas, 83 de 84: falhou uma
  vez a marca dos depoimentos, no português em 390 px. Na terceira, só o
  português, 41 de 41. Fica como falha de medida com a máquina ocupada;
- Chrome imitando aparelhos, também com o computador ocupado: iPhone 12 Pro com
  49 de 49, Galaxy Z Fold 5 fechado com 49 de 49, iPad Mini com 48 de 48 e
  "reduzir movimento" com 7 de 7. Como computador, 48 de 50: dois passos pararam
  porque a ferramenta perdeu a página. Os quadros por segundo dessa medição não
  valem;
- não rodaram: a arte nova no WebKit, que é o motor do Safari, e no Firefox
  imitando celular, nem a prova da ferramenta dos navegadores. A medição começou
  às 22h45 e foi interrompida, porque com o computador ocupado ela não vale e
  levaria mais de uma hora (TAREFAS 0.10).

**O que se viu durante o desenho da segunda arte.** Isto é olhar e medir
enquanto a arte era feita, em versões que ainda mudaram depois, e não a rodada
de conferência:

- pranchas da página inteira em 390 por 844: 13 telas, contra 21 da primeira
  arte. A primeira foto tinha 9.377 px de altura, contra cerca de 15.000 px. Em
  360 por 780, 15 telas;
- os cartões das quatro listas, em 390 px: quatro frentes, cinco situações, três
  depoimentos e três planos, com a aba ou o ponto do próprio cartão marcado em
  cada parada. As frentes, também em 320 e em 430 px;
- os dois botões do topo em nove larguras, até 640 px: lado a lado, cada um
  numa linha, de 360 px para cima, e um embaixo do outro em 320 e em 344 px;
- a lista dos planos com a altura da vez, em 390 px: 533, 457 e 535 px;
- as animações fora da tela, na largura de celular: de 15 para nenhuma, com a
  página parada na seção seguinte às Reservas diretas;
- a página em inglês refeita com os mesmos 562 textos, e o pacote do site com
  32 arquivos.

**O que a rodada final da primeira arte tinha dado,** à tarde. Estes números
são dela: não valem para a arte nova do celular.

- página em inglês: já estava em dia, com 562 textos;
- pacote do site: refeito às 17h22, com 31 arquivos, dos quais mudou um, o
  `estilo.css`, e de novo às 17h59, depois do conserto do foco: mudou o mesmo
  arquivo;
- conferência geral: 50 de 50 itens. No celular, os seis cartões de Reservas
  cabiam inteiros na tela ao deslizar a fileira, e a ponta do segundo ficava à
  vista;
- varredura em nove larguras, de 320 a 1920 px: limpa, nenhum achado;
- sonda das 83 larguras, de 1920 a 280 px: nenhuma com transbordo ou texto
  cortado, e nenhum salto de letra. A frente da Plataforma passava de 3 para 2
  colunas em 960 px e de 2 para 1 em 640 px;
- Firefox sem janela: 78 de 78, em português e em inglês. O aviso continua: este
  Firefox aceita `balance` e não aceita `pretty`;
- peso das animações, na largura de celular e com o processador quatro vezes
  mais lento: de 59 a 60 quadros por segundo com a página parada em cada seção.
  As 43 animações que a ferramenta contava fora da tela, parada na Plataforma,
  são o calendário do topo, como já estava no `ENTREGA.md`;
- casos: 20 medidas certas e as duas notas de sempre. O caso da rolagem num
  celular lento acusou 29 quadros lentos em 168 quando rodou junto com outras
  duas provas. Repetido sozinho, passou: 16 em 213, para um limite de um em cada
  dez;
- defeitos plantados, a prova inteira: 25 provas, todas como deviam;
- WebKit de teste, que é o motor do Safari, como iPhone 12 Pro e como iPad Mini,
  de tela em tela: nenhum erro de JavaScript e nenhuma parada com a página mais
  larga que a tela. Na primeira passada a ferramenta acusou quatro dos seis
  cartões de Reservas como "sem entrar": eram os que esperavam o gesto na
  fileira. Ensinada a deslizar a fileira antes de contar, foi repetida como
  iPhone 12 Pro: 8 de 8. Como iPad Mini já tinha dado 8 de 8, porque no tablet
  não há fileira. Os quadros por segundo deste WebKit não valem: no Windows ele
  desenha sem a placa de vídeo;
- Chrome como iPhone 12 Pro, no roteiro inteiro da medição em vários
  navegadores: 48 de 48. De 50 a 60 quadros por segundo em cada momento: 50 na
  entrada do topo, 58 rolando com o dedo e 60 rolando a página inteira, sem
  nenhum momento marcado como medido com o processador disputado;
- a prova da ferramenta dos navegadores (`scripts/navegadores/plantado.cjs`),
  repetida porque a rodada de tela em tela foi mexida: as duas ferramentas
  acusaram a rolagem que recua, plantada numa cópia da página;
- depois do conserto do foco do controle da diária, repetidos às 17h56: página
  em inglês em dia, conferência geral com 50 de 50, os três casos de teclado
  sem defeito e o Firefox com 78 de 78.

O detalhe das duas rodadas fica no `ENTREGA.md`, seção 8, e em
`decisoes/celular.md`, "Como foi conferido".

**Ainda não conferido:** Safari, iPhone e Android de verdade, que não têm
ferramenta aqui: o dono do projeto ainda não viu a arte nova pronta num
aparelho. O Firefox só é visto sem janela. A prova do pacote numa cópia do site
da Homio (`scripts/site-novo/provar.cjs`) não rodou em nenhuma das duas
rodadas: o pacote foi gerado, e não provado. A arte nova não teve uma leitura
independente, como a primeira teve: a régua foi revista só por quem fez e
documentou. Ninguém mediu o foco do teclado perto do atalho, o atalho perto da
barra do sistema de um celular, nem se a lista dos planos, ao mudar de altura,
pesa na medida de estabilidade da página. Duas perguntas da régua continuam sem
teste: o espaçamento de texto da WCAG forçado e o texto a 200%. O leitor de tela
não foi ouvido. A arte nova não foi vista no WebKit de teste, que é o motor do
Safari, nem no Firefox imitando celular: a medição foi interrompida, com o
computador ocupado (TAREFAS 0.10). E nenhuma medida da arte foi feita no
endereço publicado.

## Pendências

Numeradas como no `TAREFAS.md`.

### Deste dia

- 0.9 Ver a arte nova num celular e num Safari de verdade: o dono do projeto
  rolar a página do topo ao fim e dizer, ou desenhar, o que não ficou bom. Quem
  pediu a arte ainda não a viu pronta.
- A 1.16 fechou no fim da noite: o que estava só na pasta de trabalho foi
  gravado e enviado para a `main`. Sobra, dentro da 0.9, abrir o endereço
  publicado no celular e ver se a arte chegou.
- 0.10 Repetir, com o computador livre, as medições que foram interrompidas: a
  arte nova no WebKit e no Firefox imitando celular, a prova da ferramenta dos
  navegadores e os quadros por segundo no Chrome.
- 1.17 Olhar o atalho de agendar que flutua no pé da tela e dizer se ele fica.
- 1.22 Decidir se os planos e os depoimentos continuam, no celular, deslizando
  de lado, ou voltam a ficar um embaixo do outro, como a pesquisa recomenda.
- 1.19 Decidir se o carrossel das ferramentas continua andando sozinho no toque.
- 1.20 Decidir se a primeira tela do celular ganha um desenho novo.
- 1.21 Decidir o que fazer com as letras pequenas: as de 10 e 11 px de dentro
  dos desenhos das janelas e as de 11 px que a arte nova escreve.
- 2.5 Dar nome, para o leitor de tela, às duas listas que recebem o foco do
  teclado: as situações do problema e os depoimentos.
- 2.6 Acertar o atributo `sizes` da imagem do financeiro.
- 2.7 Pôr nos casos a conferência de que nada recebe o foco do teclado atrás de
  um elemento fixo: o cabeçalho, no alto, e o atalho, no pé. Falta também
  conferir o comportamento do atalho.
- 2.8 Rodar a prova do pacote com a arte do celular, numa cópia do site da
  Homio, na pasta temporária do sistema.
- 2.9 Melhoria possível, sem compromisso: o descanso contar com o cabeçalho
  fixo, para o calendário do topo parar quando só sobra dele o que o cabeçalho
  cobre.
- A 1.18, aberta à tarde, saiu à noite: os seis cartões das Reservas diretas
  deixaram de deslizar de lado.
- A primeira pergunta das dúvidas continua aberta ao chegar. A conferência
  espera assim, por decisão antiga, e a referência da pesquisa recomenda todas
  fechadas: fica para o dono decidir.
- Dois avisos para o dono do projeto, que não viraram tarefa numerada. O
  `CLAUDE.md` não cita as ferramentas de `scripts/celular/` nem a regra de que
  medida de celular e de tablet entra em `celular/celular.css`: quem muda esse
  arquivo é ele. E o `.vercelignore` não deixa de fora a pasta `projetos/`,
  criada em outra sessão e ainda sem commit: se ela for gravada como está, sobe
  para a Vercel junto com a página.

### As de antes, que continuam

- 1.11 Instalar o Node no computador.
- 1.1 A fonte da frase dos 70%, ou a troca dela.
- 1.12 e 1.3 Aprovar a legenda e as cinco soluções do problema, e o inglês.
- 1.2, 1.4 a 1.8 e 1.15 Rótulos de exemplo, fotos dos depoimentos, email,
  prints, a barra "AURA powered by Homio", o domínio de exemplo e a tela do
  financeiro em inglês.
- 1.9 Liberar o ramo `pagina-homio-stay`.
- 2.3 A rolagem que recua no WebKit e no Firefox, e 2.4, segurar "R$" e o número
  na mesma linha.
- 0.1 a 0.6 e 0.8 Firefox de gente e do Android, Safari, celulares de verdade,
  leitor de tela, papel, a rolagem no celular lento e o olhar do dono na página
  inteira.

## Para retomar (nota para o Claude)

- Comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`.
- **Não crie o ramo `pagina-homio-stay` nem envie nada ao `Homio-CRM/sitenovo`**
  sem a liberação explícita do dono do projeto.
- Git: o dono do projeto pediu, na noite de 25/12/2026, o envio da arte do
  celular para a `main` desta página, e o envio foi feito. Confira com
  `git log`: a `main` tem de estar um commit à frente do `0a28875`. A Vercel
  serve a `main`: enviar a página para lá muda o que está publicado em
  <https://homiostay.vercel.app>. Enviar só `scripts/` e documentos não muda.
  Commit novo, só quando ele pedir. A pasta `projetos/` e o
  `scripts/documento-pdf.cjs` são de outra sessão e ficaram sem commit.
- Medida de tempo só vale com o computador livre. Na noite de 25/12/2026 ele
  estava ocupado por outros programas: o Firefox falhou uma vez e passou na
  repetição, e a medição no WebKit foi interrompida (TAREFAS 0.10).
- O Node continua sem instalar. O portátil de 23/12/2026 ainda existia em
  25/12/2026, na pasta temporária; confira antes de prometer rodar uma
  ferramenta.
- A primeira arte do celular foi rejeitada: uma coluna de blocos da largura da
  tela, um embaixo do outro. O dono quer o celular composto, com peças menores.
  Ele ainda não viu a arte nova pronta: espere retoque.
- A arte é `celular/celular.css`, com dois blocos, o do tablet e o do celular, e
  o `interface/celular.js`. O cabeçalho da folha manda: leia antes de mexer. A
  decisão está em `decisoes/celular.md`.
- Armadilhas da arte do celular (ENTREGA.md, seção 6, "Do celular e do tablet"):
  o `celular.js` carrega antes do `adaptacao.js`; cartão de lista que desliza
  já chega aceso; medida de cartão se tira pelo layout, e não pela caixa na
  tela; a lista dos planos tem a altura do plano da vez, e medida errada corta o
  pé do cartão.
- Armadilhas da folha: a condição `@media` fica dentro do arquivo; o gerador do
  pacote não aceita regra dentro de regra; o Firefox não aceita
  `text-wrap: pretty`.
- "A arte não soma caixa" vale só no tablet. No celular as dúvidas têm moldura
  em volta da lista inteira. Moldura em cada pergunta teria de ser sombra, e não
  borda: o `interface/duvidas.js` mede a altura da caixa.
- Lista nova que desliza entra em três lugares: na folha, com a variável
  `--desliza`; na lista `FILEIRAS` do `interface/celular.js`; e nas ferramentas
  que guardam os nomes das listas (`scripts/celular/fileira.cjs` e o passo 6 do
  `scripts/firefox/firefox.cjs`).
- Nas conferências: o roteiro percorre as quatro listas; a sonda não acusa o
  cartão que espera o gesto; a varredura não vê o que uma seção com `overflow`
  corta. As provas são os defeitos plantados `o`, `o2`, `o3` e `o4`. Mexeu numa
  ferramenta: `node scripts/conferir/plantados.cjs`.
- A ferramenta dos navegadores (`scripts/navegadores/roteiro.cjs`) desliza as
  listas antes de contar as entradas da página e guarda uma cópia da lista de
  blocos do descanso. Mexeu nela: rodar `node scripts/navegadores/plantado.cjs`.
- Quem recebe o foco do teclado para abaixo do cabeçalho fixo por uma regra do
  `css/style.css` (`scroll-margin`) e, no celular, acima do atalho, por uma
  regra da folha (`scroll-margin-bottom`). Controle novo na página entra na
  primeira. Nenhuma ferramenta confere a segunda (TAREFAS 2.7).
- Para ver a página no celular e no tablet: `node scripts/celular/prancha.cjs`.
  Para ver os cartões que esperam o gesto: `node scripts/celular/fileira.cjs`.
- Na largura de celular, parada na Plataforma, a ferramenta do peso conta cerca
  de 38 animações, 35 fora da tela: é o calendário do topo atrás do cabeçalho, e
  não a arte (TAREFAS 2.9). Para saber de que peça vem uma animação:
  `node scripts/celular/animacoes.cjs`.
- O caso da rolagem num celular lento oscila na beira do limite nesta máquina.
  Falhou: repetir sozinho antes de mexer no código.
- A prova do pacote (`scripts/site-novo/provar.cjs`) nunca rodou com a arte do
  celular. Antes de confiar nela em 390 e em 320 px, ler o TAREFAS 2.8.
- Uma trava de segurança barra a remoção de pasta cujo alvo vem de outro
  comando. Não contornar: escrever o caminho por extenso, ou avisar o usuário.
- Resumo do dia: escrever o `.md` em `resumos/` com este mesmo roteiro.

## Glossário

Termos deste resumo, em ordem alfabética. O glossário completo está no resumo de
23/12/2026.

| Termo | O que é |
| --- | --- |
| Aba | No celular, o botão com o nome de um cartão, em cima de uma lista que desliza: tocar nele leva ao cartão. No tablet, a etiqueta roxa no alto de cada perfil de "Para quem", como a aba de uma pasta de papel |
| Alto contraste do Windows | O modo em que o sistema troca as cores das páginas pelas que a pessoa escolheu, e apaga os fundos |
| Altura da vez | A altura do cartão que está na tela, numa lista que desliza. A lista dos planos tem essa altura, e não a do cartão mais alto |
| Arte | O desenho e a arrumação de um bloco: o que fica onde, com que forma e com que respiro |
| Atalho | O botão "Agendar demonstração" que flutua no pé da tela do celular e leva ao cartão de agendar |
| Avaliação independente | A leitura da primeira arte feita por um agente que não participou do desenho, só com as fotos, o código e a régua |
| Balão | A caixa de uma fala, como em conversa de celular. No tablet, na seção do problema, a situação é um balão e a solução responde |
| Defeito plantado | Um erro posto de propósito numa cópia da página, para ver se a ferramenta de conferência acusa |
| Descanso | A pausa das animações sem fim quando o bloco delas sai da tela (`interface/descanso.js`) |
| Fileira, ou lista que desliza | Cartões lado a lado, que se arrastam com o dedo, um por vez. A ponta do cartão seguinte fica à vista, para se saber que há mais |
| Folha de estilo | O arquivo de CSS, que diz como a página se desenha. A do celular entra depois das outras e vale só em telas de até 960 px |
| Frente | Cada uma das quatro partes da Plataforma, numeradas de 01 a 04 |
| Grade | Cartões arrumados em linhas e colunas, todos à vista. A dos seis cartões das Reservas diretas, no celular, tem cartões largos e meios |
| Janela | O desenho de cada frente: um quadro com barra de título, como uma tela do sistema |
| Linha de leitura | Quantas letras cabem numa linha de texto. Linha comprida cansa a leitura: no tablet a folha segura em cerca de 70 |
| Modelo pronto | A página que parece saída de um molde, igual a tantas outras: tudo centralizado, cartões iguais em fila, selo acima do título |
| Parte | Cada um dos três botões lado a lado, em cima dos planos, com o nome e o preço de um plano |
| Pé do cartão | A parte de baixo do cartão. Cortado: o conteúdo passa da caixa. Vazio: a caixa passa do fim do conteúdo |
| Ponto | A marca pequena embaixo de uma lista que desliza, uma para cada cartão. Só mostra onde se está: não é botão |
| Prancha | Uma imagem com várias telas do celular lado a lado, para se olhar a página inteira em poucas imagens |
| Régua | As 29 perguntas tiradas da pesquisa, com que a arte foi avaliada |
| Respiro | O espaço vazio em volta de um bloco |
| Sair pela borda | O desenho continuar até a beira da tela, sem margem daquele lado, como uma folha que passa do papel |
| Sonda das larguras | A ferramenta que abre a página em 83 larguras, de 1920 a 280 px, e acusa o que passa da tela ou muda de tamanho aos saltos |
| Transbordo | Algo que passa da largura da tela e faz a página rolar de lado |
| Variável de CSS | Um nome que guarda um valor, escrito na folha de estilo. A folha do celular usa três para pedir ao JavaScript o que criar |
| Varredura | A ferramenta que confere transbordo, contraste, área de toque e foco em nove larguras |
| `@media` | A condição do CSS que faz um grupo de regras valer só em certas telas |
| `.tmp/` | Pasta do que as ferramentas geram (fotos, relatórios), fora do git |
