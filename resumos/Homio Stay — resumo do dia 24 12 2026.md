# Homio Stay: resumo do dia 24/12/2026

Escrito em 24/12/2026, no fim da manhã (horário de Brasília), depois da mudança
da seção do problema e da rodada de conferências. Os números da rodada estão no
`ENTREGA.md`, seção 8.

Completado à noite, depois da medição da página publicada em nove navegadores
(`decisoes/navegadores.md`).

## Visão geral

A Homio Stay é o Aura for Stay (auraforstay.com.br), o sistema de gestão para
pousadas e aluguel por temporada, com nome novo. A landing page dela foi
construída em 23/12/2026. Em 24/12/2026 chegou o primeiro retorno de quem viu a
página: a seção "O problema" estava confusa, porque mostrava as cinco situações
e os três depoimentos ao mesmo tempo. Ela foi refeita para mostrar um problema e
uma solução por vez. À noite, a página publicada foi medida em nove navegadores,
como computador e como celular: nenhuma conferência falhou.

- **Pasta do projeto:** `C:\Users\paulo\OneDrive\Desktop\landing-aura-for-stay`.
- **Repositório:** <https://github.com/pcmirandola34-del/landing-aura-for-stay>,
  público.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de
  build. Abre pelo Live Server do VS Code.
- **O que não foi feito, de propósito:** nada foi enviado ao repositório do site
  da Homio, e o ramo `pagina-homio-stay` não foi criado. A proibição do dono do
  projeto continua valendo. A página está publicada em
  <https://homiostay.vercel.app>, pelo dono do projeto: a Vercel serve o que está
  na `main`. As mudanças feitas até o meio da tarde estão lá. As do fim da tarde
  (as cenas dos seis cartões, o título mais curto do problema e a conta que
  começa em R$ 1.000) ainda não.
- **Estado completo do projeto:** no `ENTREGA.md` e no `TAREFAS.md`. Este resumo
  conta o dia e aponta para eles.

## Linha do tempo do dia

Mais recente primeiro:

| Hora | Pedido ou passo | O que foi entregue |
| --- | --- | --- |
| Noite | "commita no github pra noix" e, mais tarde, "você comita lá no GitHub com o nome de último commit de 24/12" | A ferramenta de medição gravada na `main` (commit `1423fcd`) e, num segundo commit, com o nome pedido ("Último commit de 24/12"), os retoques dela, a rodada de tela em tela e os documentos. Só `scripts/` e documentos: a página publicada não mudou |
| Noite | Olhar a página inteira, de tela em tela, e tirar a dúvida da última foto do WebKit | O modo `--telas` e 276 fotos lidas uma a uma: nenhum defeito no computador, e um leve no WebKit como celular, o preço "R$ 97" partido em duas linhas. E um achado: no WebKit a rolagem recua sozinha alguns pixels quando um bloco entra na tela, e no Firefox também, em passos menores. A prova virou ferramenta, `node scripts/navegadores/roda.cjs` |
| Noite | Abrir a página da Vercel em nove navegadores, com o modelo de celular e o marcador de quadros por segundo, e ver se as animações e as integrações rodam certo | Uma ferramenta que faz isso por automação (`scripts/navegadores/`). Nove navegadores, quatro aparelhos em cada um: nenhuma conferência falhou. Os do Chromium rolam a 59 ou 60 quadros por segundo, e o Firefox, com a janela aberta, também. As 24 saídas da página responderam (`decisoes/navegadores.md`) |
| Tarde | Controle da diária | Começa em R$ 1.000 e vai até R$ 4.000. O botão desliza e volta para mostrar que se mexe. Feito depois do commit |
| Tarde | Encurtar o título do problema | Ficou "Gerir no improviso cansa.", a pedido. Feito depois do commit |
| Tarde | Animar os seis cartões de Reservas diretas | Uma cena por cartão, sempre em movimento, em voltas de 2,4 a 6,8 s, já com os ajustes pedidos depois da primeira versão, no lugar do "+40", do "48 h" e dos ícones. 60 quadros por segundo (`decisoes/movimento.md`). Feito depois do commit |
| Tarde | Gravar esta versão no GitHub | Commit na `main`. A bateria completa de conferências ainda estava rodando na hora |
| Tarde | A troca dos canais do calendário estava seca | Um canal se apaga enquanto o outro acende, com nomes e cartões. Na legenda, o destaque desliza de um canal ao outro e volta ao primeiro. Volta de 3,9 s, de 59 a 60 quadros por segundo (`decisoes/movimento.md`) |
| Tarde | Tirar o losango e a bolinha dos tópicos e subtópicos, com letra maior | Os nomes dos tópicos cresceram, na Montserrat, colados no título, que também cresceu (`decisoes/tipografia.md`) |
| Tarde | A arte da Homio com "Stay" na letra do Aura | Ficou no cabeçalho da prévia. No site da Homio só aparece se o cabeçalho de lá mudar, com liberação |
| Tarde | Dar nome às reservas vazias do calendário e acertar o alinhamento | Sete nomes de exemplo novos, todos na mesma margem, e o cartão "Reserva direta" na borda do painel |
| Tarde | "Tá muito travado" | O calendário inclinava a 32 a 36 quadros por segundo e passou a 57, medido com o mouse andando e com um jogo aberto. O pisca deixou de criar uma camada por reserva (`decisoes/movimento.md`) |
| Tarde | O calendário do topo: canais piscando em sequência, reserva apontada pelo mouse, letra nítida, sem o destaque da Júlia e sem a faixa roxa | Rodízio de 4,5 s, resposta ao mouse, e a causa da letra embaçada resolvida: em repouso não há 3D, e a inclinação com o mouse é desenhada no dobro do tamanho. Letra maior e calendário mais largo (`decisoes/movimento.md`) |
| Tarde | Tirar a frase abaixo dos depoimentos e a linha do preço no topo | As duas saíram, em português e em inglês, e a conferência deu 52 de 52 |
| Fim da manhã | Fechar a mudança | Os documentos (este resumo, ENTREGA, TAREFAS e a decisão nova), a página em inglês e o pacote do site refeitos, e a rodada de conferências |
| Manhã | Acertar as ferramentas | A conferência passou a exigir os cinco pares completos, e um defeito plantado novo prova que ela acusa um problema sem solução |
| Manhã | Refazer a seção | Cinco pares, um por linha: a situação à esquerda, o número no meio e a solução à direita, num cartão. Os depoimentos desceram para depois dos pares, lado a lado |
| ~11h10 | "essa sessão aqui está confusa", "faz um problema e uma solução por vez, ao invés de fazer tudo ao mesmo tempo", "vai ficar mais legível" | A leitura do pedido: a estrutura da Plataforma como modelo, com liberdade para aplicar o que fizesse sentido |

## O que foi construído

| Parte | O que tem | Arte e movimento |
| --- | --- | --- |
| A legenda | "No improviso" de um lado e "Com a Homio Stay" do outro, em cima dos pares | A mesma linha de "Reserva" e "Pós-estadia" da Plataforma. O segundo rótulo começa onde começa a coluna das soluções |
| Os cinco pares | A situação do improviso, como o Aura a escreve, e ao lado a ferramenta que a resolve: o nome dela e uma frase | O número sobre o fio, como na Plataforma. A solução chega um instante depois da situação |
| O fecho | "Cada uma dessas situações custa tempo, dinheiro e energia. A Homio Stay foi desenvolvida por quem opera na prática." | Sem mudança de texto. Fica entre os pares e os depoimentos |
| Os depoimentos | Os três do Aura, palavra por palavra, e a nota do nome anterior | Lado a lado no computador, com quem fala alinhado no pé do cartão. Um embaixo do outro no tablet e no celular |

As cinco soluções, na ordem: gestão financeira; respostas automáticas com IA;
calendário e channel manager; extranet do proprietário; housekeeping e
manutenção. A frase de cada uma e de onde ela vem estão em
`decisoes/problema-e-solucao.md`.

## Regras e decisões novas

| Regra ou decisão | Por quê |
| --- | --- |
| A seção do problema mostra um problema e uma solução por vez, em pares | Pedido de revisão de 24/12/2026: os dois lados ao mesmo tempo confundiam (`decisoes/problema-e-solucao.md`) |
| A frase de cada solução é a do Aura, encurtada, e já existe em outro ponto da página | Nada inventado: a regra de `decisoes/dados-do-aura.md` continua valendo |
| "Um por vez" é feito pela rolagem, e não por abas ou botões | Sem JavaScript a página se lê inteira, e botão esconderia quatro dos cinco pares |
| O fio e o número dos pares são cópia dos da Plataforma | Mudou um, mudar o outro (está nas armadilhas do `ENTREGA.md`) |
| A página em vários navegadores se mede por automação, com o mesmo roteiro em todos | À mão seriam mais de mil leituras de um marcador que muda o tempo todo, e não daria para repetir (`decisoes/navegadores.md`) |
| Enquanto um navegador mede, nada mais roda no computador | Um comando junto derrubou dois momentos de uma medida para 6 e 11 quadros por segundo. Repetidos com a máquina livre, deram 53 e 59 |
| Navegador de teste não se instala: vai para a pasta temporária do sistema | O computador de quem usa não muda, e `baixar.cjs --apagar` tira tudo |
| O Firefox se mede com a janela aberta | Sem janela, no tamanho de computador, ele desenha de 17 a 49 quadros por segundo onde com janela faz 59 ou 60 |
| A rolagem que recua no WebKit e no Firefox fica medida e escrita, e a página não é mexida | O pedido era medir e relatar. O conserto é uma linha de CSS, já provada na página aberta, mas muda a página: fica para decisão (TAREFAS 2.3) |

## Arquivos novos

| Arquivo ou pasta | O que é |
| --- | --- |
| `decisoes/problema-e-solucao.md` | o pedido, o antes e o depois, o porquê e a tabela das cinco soluções com a origem de cada frase |
| `resumos/Homio Stay — resumo do dia 24 12 2026.md` | este resumo |
| `scripts/navegadores/` | a medição em vários navegadores: `navegadores.cjs` (a rodada), `roteiro.cjs` (o que se faz com a página), `roda.cjs` (a roda do mouse e a rolagem que recua), `plantado.cjs` (a prova de que as duas acusam um recuo), `saidas.cjs` (os endereços de fora), `baixar.cjs` e `receitas/` (como trazer cada navegador) e `motores/` (como comandar cada motor) |
| `decisoes/navegadores.md` | como se mede, o que cada número vale e o que fica no computador |

Arquivos que mudaram: `index.html` e `css/style.css` (a seção), `en/index.html`
e `site-novo/arquivos/` (gerados de novo), `scripts/site-novo/textos.cjs` (os
textos novos, com o inglês), `scripts/conferir/roteiro.js`,
`scripts/conferir/conferir.cjs`, `scripts/conferir/plantados.cjs` e
`scripts/sonda/sonda3.cjs` (as ferramentas), e os documentos.

## Problemas encontrados e como foram resolvidos

| Problema | Causa | Como ficou |
| --- | --- | --- |
| A seção do problema confundia | Cinco situações e três depoimentos lado a lado, sem ligação entre uma situação e o depoimento vizinho | Cada situação ganhou a solução dela, na mesma linha, e os depoimentos foram para depois |
| No celular, a tarja de dentro do cartão ganhava o respiro das tarjas de bloco | Uma regra da seção valia para toda tarja dela | A regra passou a valer só para as duas tarjas de bloco |
| No celular, o nome de ferramenta com duas linhas deixava o losango no meio das duas | A tarja alinha o losango pelo meio | Na tarja do cartão o losango fica na primeira linha |
| Em telas de 300 e 280 px a página passava da largura | A legenda "No improviso / Com a Homio Stay" não cabia numa linha. Quem achou foi a sonda das 83 larguras | Em telas de até 380 px a legenda quebra em duas linhas. Repetida, a sonda não acusou nada |
| No celular deitado, o segundo rótulo da legenda não começava onde começa a coluna das soluções | A medida do rótulo era a do computador, e no celular deitado o número ocupa menos espaço | Medida própria para o celular deitado |
| O defeito plantado novo não era acusado | Ele escondia o cartão da solução pelo CSS, e a prova das ferramentas roda a conferência no modo de leitura, que não abre a página para olhar | O item "Estrutura" passou a exigir os cinco pares completos no HTML, e o defeito passou a tirar a frase da solução. Acusou. O cartão escondido pelo CSS foi provado à parte, com a conferência completa |
| Na cópia de prova do site, `npm run tipos` e `npm run build` saíam com erro sem dizer nada | Não investigada. Na véspera funcionavam | Os mesmos passos rodaram direto pelo Node e passaram (estão no `site-novo/LEIA-ME.md`) |
| O instalador do pacote recusou a atualização na cópia de prova | O registro de instalação fica vazio de propósito, e sem ele o instalador trata os arquivos antigos como editados no site | Rodado com `--por-cima`, só na cópia descartável. O registro voltou ao vazio |
| Um comando que juntava um script descartável e a remoção dele foi barrado | Trava de segurança do Claude Code para remoção de arquivos | Nada rodou. As trocas foram feitas pela ferramenta de edição, sem script |
| O Edge não abria pela automação e ficava aberto, sem janela e sem dono | O Puppeteer, a biblioteca que comanda o navegador, desistia em menos de um segundo neste computador | A ferramenta chama o Edge direto e se liga a ele pela porta de comando. Quatro Edges que tinham ficado para trás foram encerrados, um a um, pelo número do processo |
| O Firefox e o Zen marcavam de 17 a 36 quadros por segundo no calendário e no carrossel | Sem janela, no tamanho de computador, este motor desenha devagar | Medidos com a janela aberta: 60. O resumo da ferramenta avisa |
| O LibreWolf marcava 60 em tudo e não passava na rodada de "reduzir movimento" | A proteção contra impressão digital dele entrega à página um relógio aos saltos e esconde o pedido de reduzir movimento | Os quadros por segundo dele não contam, e a rodada vira uma nota, sem falha |
| No Chrome, como iPhone, o toque em "Conhecer os planos" se perdeu | A página ainda rolava por inércia depois da rolagem com o dedo, e um toque nessa hora só para a rolagem | O roteiro espera a página parar antes de tocar |
| No WebKit, parte das entradas não acontecia e o carrossel parecia parado | A menos de 10 quadros por segundo um bloco passa pela tela entre dois quadros, e o carrossel conta no máximo 0,05 s por quadro | O roteiro confere tela por tela antes de acusar, e o piso do carrossel acompanha os quadros por segundo |
| Dois momentos de uma medida caíram para 6 e 11 quadros por segundo | Um comando de terminal rodou junto com a medição | Repetidos com a máquina livre: 53 e 59. A ferramenta passou a esperar a máquina acalmar e a marcar o que mediu com ela ocupada |
| As fotos mostravam só a primeira tela de cada seção | O roteiro fotografa cada passo, e não a página inteira | Entrou o modo `--telas`, que desce a página de tela em tela |
| A conferência das animações acusava a dica da seta do carrossel | Ela cobrava de todo movimento o que a página só promete das animações sem fim: parar fora da tela | Movimento curto que toca fora da tela virou nota no relatório, e não falha |
| A última foto de tela em tela do WebKit mostrava o rodapé 32 px mais baixo que a do Chrome | A primeira suspeita, a janela do WebKit de teste, estava errada: numa página em branco a rolagem chega ao fim. Quem recua é a âncora de rolagem do navegador, que segue o bloco que está entrando na tela | A rodada de tela em tela passou a ler a rolagem na hora da foto e a anotar a parada fora do lugar. A roda do mouse ganhou ferramenta, com a prova: com a âncora desligada, o recuo some |

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 4. O que mudou neste dia, pelo
Live Server:

- **Problema e solução:** rolar até "Gerir no improviso cansa".
  Cada par chega com o número, a situação à esquerda e, logo depois, o cartão da
  solução à direita. São cinco.
- **Depoimentos:** logo abaixo do fecho, os três lado a lado.
- **Celular:** o número fica à esquerda, e a solução, embaixo da situação.
- **Inglês:** clicar em "EN" no menu, com a seção na tela. Ela continua na mesma
  seção, com os pares em inglês.
- **Ctrl+P:** os cinco pares saem com a solução à vista.

Com o Node (neste computador, o portátil da pasta temporária), a partir da raiz
do projeto: `node scripts/conferir/conferir.cjs`, e para ver a seção,
`node scripts/foto.cjs --seletor "#depoimento"`.

**O que a rodada deu,** com o código final, no Chrome e no Firefox sem janela:
conferência com 52 de 52 itens; varredura em nove larguras sem achado, em
português e em inglês; 83 larguras sem transbordo e sem salto de letra, nos dois
idiomas; 25 medidas de casos sem defeito, com as duas notas de sempre; 60
quadros por segundo nas nove seções e rolando; Firefox com 70 de 70; e o pacote
do site, numa cópia descartável, com 143 conferências certas. O detalhe está no
`ENTREGA.md`, seção 8, "A rodada de 24/12/2026".

**Ainda não conferido:** Safari, iPhone e Android de verdade, leitor de tela e
impressão em papel, como no resto da página. O Firefox com janela foi medido à
noite.

**À noite, a página publicada em nove navegadores:**
`node scripts/navegadores/navegadores.cjs --site https://homiostay.vercel.app/`,
um navegador por vez e sem rodar mais nada junto. Leva de 2 a 3 minutos por
navegador e aparelho. O resultado fica em
`.tmp/navegadores/homiostay.vercel.app/resumo.txt`, e os números de 24/12/2026,
no `ENTREGA.md`, seção 8, "Em nove navegadores".

**A roda do mouse:**
`node scripts/navegadores/roda.cjs --site https://homiostay.vercel.app/` desce a
página no Chrome, no Firefox e no WebKit e conta os passos para trás que ninguém
pediu. Cerca de 1 minuto e meio por navegador. Se o recuo acontece no Safari de
verdade, só o aparelho diz.

## Pendências

Numeradas como no `TAREFAS.md`.

### Deste dia

- 0.8 Quem pediu a mudança ver como a seção ficou.
- 1.12 Aprovar a legenda e as cinco soluções. Três pontos a olhar: o par 02
  junta duas ferramentas do plano Max; o 03 cita o channel manager, que é um
  módulo adicional; o 04 responde ao "sócio" com a extranet do proprietário.
- 1.3 Aprovar o inglês desses textos.
- 1.16 Decidir quando as mudanças do fim da tarde vão para a `main`, que é o que
  a Vercel publica.
- 0.8 Olhar os pontos de acabamento que as fotos dos nove navegadores mostraram
  (`ENTREGA.md`, seção 8, "Em nove navegadores").
- 2.3 Decidir o que fazer com a rolagem que recua no WebKit e no Firefox. Há uma
  saída de uma linha de CSS, provada na página aberta.
- 2.4 Segurar "R$" e o número na mesma linha.

### As de antes, que continuam

- 1.11 Instalar o Node no computador.
- 1.1 A fonte da frase dos 70%, ou a troca dela.
- 1.2, 1.4 a 1.8 e 1.15 Rótulos de exemplo, fotos dos depoimentos, email,
  prints, a barra "AURA powered by Homio", o domínio de exemplo e a tela do
  financeiro em inglês.
- 1.9 Liberar o ramo `pagina-homio-stay`. A 1.10 fechou: a página está na Vercel.
- 0.1 a 0.6 Firefox de gente e do Android, Safari, celulares de verdade, leitor
  de tela, papel e a rolagem no celular lento.

## Para retomar (nota para o Claude)

- Comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`.
- **Não crie o ramo `pagina-homio-stay` nem envie nada ao `Homio-CRM/sitenovo`**
  sem a liberação explícita do dono do projeto. Não publique na Vercel.
- As mudanças de 24/12/2026 estão na `main`. Commit novo só quando o usuário
  pedir.
- O Node continua sem instalar. O portátil de 23/12/2026 ainda existia em
  24/12/2026, na pasta temporária; confira antes de prometer rodar uma
  ferramenta.
- A seção do problema é feita de pares (`.pares`, `.par`, `.par__dor` e
  `.par__saida`). O fio e o número copiam os da Plataforma.
- Texto novo de solução só entra se o Aura publica, e vai também para
  `scripts/site-novo/textos.cjs` e para a tabela de
  `decisoes/problema-e-solucao.md`.
- Resumo do dia: escrever o `.md` em `resumos/` com este mesmo roteiro.
- A Vercel serve a `main`: enviar a página para lá muda o que está publicado em
  <https://homiostay.vercel.app>. Enviar só `scripts/` e documentos não muda.
- Medir em vários navegadores: `node scripts/navegadores/navegadores.cjs`, um
  navegador por vez, sem rodar outro comando nem gravar arquivo na pasta enquanto
  ele mede. Os navegadores baixados ficam na pasta temporária do sistema
  (`homio-stay-navegadores/`), que pode ter sido apagada: `baixar.cjs todos` traz
  de novo.
- Firefox e Zen no tamanho de computador só valem com `--janela`. LibreWolf e
  WebKit não valem para quadros por segundo (`decisoes/navegadores.md`).
- No WebKit, e em passos menores no Firefox, a rolagem recua sozinha alguns
  pixels quando um bloco entra na tela. Não é a página que rola: é a âncora de
  rolagem do navegador. Quem conta é
  `node scripts/navegadores/roda.cjs`, e a história está em
  `decisoes/navegadores.md`, "A rolagem que recua sozinha". A página não foi
  mexida por causa disso (TAREFAS 2.3).

## Glossário

Termos deste resumo, em ordem alfabética. O glossário completo está no resumo de
23/12/2026.

| Termo | O que é |
| --- | --- |
| Âncora de rolagem | O recurso do navegador que segura no lugar o trecho que se está lendo quando algo muda de tamanho acima dele. No CSS, a propriedade `overflow-anchor` |
| Channel manager | O módulo que sincroniza calendário e tarifas com os canais de venda, como Airbnb e Booking |
| Defeito plantado | Um erro posto de propósito numa cópia da página, para ver se a ferramenta de conferência acusa |
| Extranet do proprietário | A área em que o dono do imóvel acompanha ocupação, receita e repasses |
| Fecho | A frase que encerra a lista de situações e faz a passagem para os depoimentos |
| Fio | A linha vertical que liga um número ao seguinte, na Plataforma e nos pares |
| Housekeeping | A rotina de limpeza e arrumação das unidades |
| Legenda | A linha em cima dos pares que diz o que é cada lado: "No improviso" e "Com a Homio Stay" |
| Motor | A parte do navegador que desenha a página. Chrome, Edge, Brave, Opera e Vivaldi usam o Chromium; Firefox, LibreWolf e Zen, o Gecko; o Safari, o WebKit |
| Navegador portátil | O que roda de dentro de uma pasta, sem instalação: é como a medição traz os navegadores que o computador não tem |
| Par | Uma situação do improviso e a ferramenta que a resolve, na mesma linha |
| Quadros por segundo | Quantas vezes por segundo o navegador redesenha a tela. Sessenta é o teto desta tela: bem abaixo disso o movimento parece travado |
| Reduzir movimento | A preferência do sistema de quem não quer animação. A página a respeita: mostra tudo parado |
| Sem janela | O navegador rodando só para o teste, sem nada aparecer na tela |
| Tarja | O rótulo curto, em caixa alta, com um losango na frente |
| WebKit | O motor do Safari. No Windows só existe uma versão de teste dele, que desenha sem a placa de vídeo |
| `.tmp/` | Pasta do que as ferramentas geram (fotos, relatórios), fora do git |
