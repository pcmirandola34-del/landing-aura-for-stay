# Homio Stay: resumo do dia 23/12/2026

Escrito em 23/12/2026, por volta das 16h40 (horário de Brasília), e completado
no fim do dia, depois do conserto do botão de idioma e da rodada final das
conferências, e de novo à noite, com o Firefox e a tela do financeiro em inglês.
Os números dessas rodadas estão no `ENTREGA.md`, seção 8.

## Visão geral

A Homio Stay é o Aura for Stay (auraforstay.com.br), o sistema de gestão para
pousadas e aluguel por temporada, com nome novo. Em 23/12/2026 ela ganhou uma
landing page, construída do zero num dia: nove seções, com o conteúdo que o Aura
publica e o desenho do site da Homio, no modelo da landing irmã, a Homio Stones.
A página vai morar dentro do site da Homio, em `/stay` e `/en/stay`.

- **Pasta do projeto:** `C:\Users\paulo\OneDrive\Desktop\landing-aura-for-stay`.
- **Repositório:** <https://github.com/pcmirandola34-del/landing-aura-for-stay>,
  público.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de
  build. Abre pelo Live Server do VS Code.
- **O que não foi feito, de propósito:** nada foi enviado ao repositório do site
  da Homio, e o ramo `pagina-homio-stay` não foi criado. O dono do projeto
  proibiu até ele liberar. A página também não foi publicada na Vercel.
- **Estado completo do projeto:** no `ENTREGA.md` (mapa, regras, como testar,
  armadilhas, rótulos a aprovar e o que foi conferido) e no `TAREFAS.md` (o que
  falta). Este resumo conta o dia e aponta para eles.

## Linha do tempo do dia

As horas com "~" são aproximadas: saem da data dos arquivos. Mais recente
primeiro:

| Hora | Pedido ou passo | O que foi entregue |
| --- | --- | --- |
| Noite | "aproveita e muda os valores e dados para o modo em ingles que vc esqueceu" | O que sobrava em português na página em inglês era a tela real do financeiro, que é uma imagem. A página em inglês ganhou uma reprodução dela com os textos e os números em inglês, e o dicionário passou a aceitar imagem por idioma. Falta a aprovação (TAREFAS 1.15) |
| Noite | Rodada da noite, com o jogo fechado | Conferência 52 de 52, varredura limpa e 83 larguras nos dois idiomas, botão de idioma 27 de 27, Firefox 70 de 70, pacote provado de novo (31 arquivos). Rolando em 1440 px: 60 quadros por segundo |
| Noite | A página no Firefox | Uma ferramenta nova abre o Firefox sem janela e confere a página nos dois idiomas. Achou um defeito só dele (o destaque dos títulos partido em duas linhas no celular) e três que valiam para os dois navegadores. Consertados: 70 de 70 |
| ~17h20 em diante | Rodada final | Conferência 52 de 52, varredura limpa, 83 larguras sem transbordo, pacote provado de novo numa cópia do site. As setas no papel e as animações fora da tela, consertadas. As duas medidas de tempo não valeram: havia um jogo aberto no computador |
| ~16h50 | "o botão de inglês e português está jogando direto para o site da homio. É só para alterar o idioma da página" | A página ganhou uma versão em inglês própria (`en/index.html`), e o botão passa de uma para a outra, na mesma seção. Provado com 27 conferências |
| ~16h20 em diante | Fechar o dia | Os documentos (este resumo, README, ENTREGA, TAREFAS, CLAUDE.md e três decisões), a rodada final das conferências e a prova do pacote numa cópia do site, na pasta temporária |
| ~16h16 | Juntar as partes | A página, que foi construída em partes, virou um `index.html` e um `css/style.css` só |
| ~15h40 a 16h15 | Conferir cada parte e a página inteira | Sete relatórios, um por frente. Conferência com 50 de 50 itens, varredura limpa em nove larguras, 83 larguras sem transbordo e um defeito achado: as setas do carrossel no papel |
| ~15h05 | "continue o homio stay" e "n esquece dos agentes pra rodar mais rápido" | A construção em sete frentes ao mesmo tempo: topo, plataforma, reservas diretas, fichas, planos e fim, pacote do site e ferramentas |
| Antes | A landing da Homio Stay, no modelo da irmã, com dados reais, rápida, "o mais rápido e menos apelativo", com um pouco de física em JavaScript e sites que dão certo como exemplo | O levantamento do site do Aura, do site da Homio e de doze sites do mercado; o plano, aprovado; quatro decisões do dono do projeto; e a proibição: "n é pra vc fazer nenhuma branch ainda" |

## O que foi construído

| Seção | O que tem | Arte e movimento |
| --- | --- | --- |
| Topo | Título "Toda hospedagem precisa de Homio Stay.", dois botões e o preço de entrada | Um mapa de reservas feito de HTML e CSS, com leve 3D, que o mouse inclina com mola. As reservas assentam uma a uma |
| Plataforma | Quatro frentes: financeiro, comunicação, limpeza e manutenção, regras de preço | A tela real do financeiro na primeira; nas outras, desenhos que se montam ao aparecer |
| Reservas diretas | A conta da comissão, a extranet do proprietário e seis cartões | Um controle muda a diária, e os valores e as barras seguem com mola. "+40" e "48 h" contam do zero |
| O problema e os depoimentos | Cinco situações do improviso e três depoimentos, palavra por palavra | A inicial do nome no lugar da foto |
| Para quem | Três perfis e seis tipos de hospedagem | Os cartões sobem com o mouse |
| Ferramentas | Doze fichas, uma por ferramenta dos planos | Carrossel que passa sozinho, para com o mouse e tem setas. Um desenho em cada ficha |
| Planos | Start, Core e Max, com preço por mês e por ano, e o onboarding | O Core em destaque. Os botões abrem o checkout do Aura em outra aba |
| Dúvidas | As oito perguntas do Aura | Abrem e fecham com mola |
| Agendar | A demonstração na agenda da Homio e o WhatsApp da equipe | Cartão escuro, com uma luz que respira atrás do botão |

Junto com a página vieram a página 404, a réplica do menu da Homio, o pacote
que converte a página para o site (31 arquivos, em português e inglês, com
instalador) e as ferramentas de conferência.

## Regras e decisões novas

Valem daqui para frente. A lista completa está no `ENTREGA.md`, seção 3; o
contexto de cada uma, em `decisoes/`.

| Regra ou decisão | Por quê |
| --- | --- |
| Os botões dos planos abrem o checkout do Aura, em outra aba | Decisão do dono do projeto. O checkout do site da Homio só conhece os planos da Homio (`decisoes/checkout-do-aura.md`) |
| "Aura" vira "Homio Stay" no topo e nas partes principais; os depoimentos ficam como foram dados | Decisão do dono do projeto. Trocar o nome dentro de uma fala seria pôr na boca da pessoa o que ela não disse (`decisoes/depoimentos-literais.md`) |
| Montserrat em tudo e Cormorant Garamond itálica só no destaque de cada título | Decisão do dono do projeto, entre três opções (`decisoes/tipografia.md`) |
| O repositório é público | Decisão do dono do projeto. Por isso, dado interno não entra |
| O botão de idioma troca o idioma desta página, e nunca leva ao site da Homio. A página em inglês é gerada, não se edita à mão | Pedido do dono do projeto (`decisoes/idioma-na-pagina.md`) |
| Nenhum ramo e nenhum envio ao repositório do site sem liberação | Proibição do dono do projeto (`decisoes/site-da-homio.md`) |
| Só entra o que o site do Aura publica; o que ele diz e não se sustenta fica de fora | "Sem cartão de crédito", 18% de comissão e aplicativo não entraram (`decisoes/dados-do-aura.md`) |
| O valor final de toda conta e de todo número está escrito no HTML | Sem JavaScript, nada fica em zero (`decisoes/movimento.md`) |
| Sem biblioteca, sem build, uma imagem só | Página rápida (`decisoes/pagina-leve.md`) |
| Rótulo de desenho é exemplo, e a lista inteira vai para aprovação | Nome de chalé, hóspede e valor não são dado de cliente (`ENTREGA.md`, seção 7) |

## Arquivos novos

O repositório nasceu neste dia: tudo é novo. O que não existia na landing irmã:

| Arquivo ou pasta | O que é |
| --- | --- |
| `interface/mapa.js` | o mouse inclina o mapa de reservas do topo |
| `interface/conta.js` | a conta da comissão, com o controle da diária |
| `en/index.html` | a página em inglês, gerada do `index.html` e do dicionário |
| `scripts/idioma/` | o gerador da página em inglês, a prova do botão de idioma e a cópia para medir o layout em inglês |
| `assets/fontes/` | a letra do destaque dos títulos, hospedada no projeto, com a licença |
| `assets/telas/` | a tela real do financeiro, em WebP, em dois tamanhos (47 KB e 20 KB) |
| `assets/telas/financeiro-en-*.webp` | a mesma tela reproduzida em inglês, para a página em inglês, feita por `scripts/marca/tela-em-ingles.cjs` |
| `scripts/firefox/firefox.cjs` | abre a página no Firefox sem janela, nos dois idiomas, e diz se ela funciona |
| `scripts/chrome.cjs` | o caminho do Chrome e o servidor local, num lugar só, para todas as ferramentas |
| `scripts/foto.cjs` | fotografa a página, uma seção ou tudo, na largura pedida |
| `scripts/conferir/plantados.cjs` | planta defeitos numa cópia da página e vê se as ferramentas acusam |
| `scripts/site-novo/moldes/HomioStayPage.tsx` | o molde da página no site da Homio |
| `decisoes/` | dez decisões: a landing, os dados do Aura, o checkout, os depoimentos, a tipografia, as referências de mercado, o site da Homio, o movimento, a página leve e o idioma na página |

## Problemas encontrados e como foram resolvidos

| Problema | Causa | Como ficou |
| --- | --- | --- |
| Os cartões de perfil e de plano pulavam, em vez de subir, com o mouse em cima | A transição da entrada, do sistema de interface, vencia a do mouse | Os dois repetem a lista da entrada junto com a do mouse. Está nas armadilhas do `ENTREGA.md` |
| A conferência deu 6 e depois 2 falhas que não eram da página | Vários testes ao mesmo tempo, com a máquina ocupada | O teste passou a esperar quadros e avisos da página. Na terceira rodada, 50 de 50 |
| A varredura acusou o foco do controle da diária, o selo "Mais escolhido" no papel e a tela do financeiro "fora da janela" | Alarmes falsos: os três são de propósito | A varredura foi acertada para cada caso |
| Numa diária de R$ 150, a conta dava R$ 127,50 e R$ 22,50 | 15% de 150 não é inteiro | A parte da agência arredonda para o real e o dono fica com o resto: R$ 23 e R$ 127, que somam a diária |
| O valor rolando seria lido dezenas de vezes por um leitor de tela | O campo do valor avisa cada mudança | Ele fica calado enquanto rola; o valor é ouvido pelo próprio controle |
| No celular, a letra dos desenhos das fichas caía abaixo de 8 px | A ficha encolhia demais | A ficha não fica menor que 300 px. A letra ainda é pequena em telas médias (TAREFAS 1.14) |
| O roxo do link, sobre o cartão escuro da conta, tinha pouco contraste (4,3 para 1) | Roxo sobre fundo escuro | O link é branco, com o fio e a seta em roxo |
| Animações de seções diferentes com o mesmo nome | Herança da página que serviu de base | Cada uma ganhou nome próprio. O gerador do pacote para se achar duas iguais |
| O print do módulo de serviços do Aura mostra uma tela vazia | É o que o site publica | Entrou um desenho no lugar. Prints melhores estão pedidos (TAREFAS 1.6) |
| O site do Aura diz 18% de comissão em inglês e faz a conta com 15% | Incoerência do próprio site | 15% nos dois idiomas |
| O Node não está instalado no computador | | As ferramentas rodaram com um Node portátil, numa pasta temporária. Instalar é a TAREFAS 1.11 |
| Gravação de arquivo falhando no meio | A pasta fica no OneDrive, que segura o arquivo enquanto sincroniza | Esperar dois segundos e repetir. Cópias de teste vão para a pasta temporária do sistema |
| As setas do carrossel saíam no papel | Uma regra de tela pesava mais que a de impressão | A regra das setas entrou na lista do que não se imprime. 13 folhas, sem as setas |
| O botão "EN" do menu levava ao site da Homio | A réplica do cabeçalho copiou o endereço fixo do site | A página ganhou a versão em inglês, e o botão troca entre as duas. A conferência acusa se o endereço antigo voltar |
| Três animações sem fim rodavam fora da tela | O descanso olhava a seção inteira, que ainda tinha uma ponta à vista | O descanso passou a olhar o menor bloco que contém a animação. Nenhuma roda fora da tela |
| As reservas do Booking ficavam apagadas no mapa do topo | Verde-musgo sobre fundo escuro | Um verde mais claro só nas cenas escuras, com contraste de 7,3 para 1 |
| No site da Homio, o controle da diária ganhava dois contornos de foco | O site põe contorno em todo elemento com foco | O pacote passou a levar uma regra que deixa um só |
| A varredura não acusou um botão sem marca de foco | A sombra permanente do botão roxo contava como marca | A varredura compara o foco com o repouso. Quinze defeitos plantados, quinze acusados |
| No Firefox, em telas estreitas, o destaque dos títulos se partia em duas linhas | A linha do destaque era mais alta que as outras, e o Firefox desiste de equilibrar o título quando as linhas têm alturas diferentes | O destaque deixou de contar na altura da linha. De 320 a 620 px, nos dois idiomas, nenhum partido; no Chrome nada mudou |
| As marcas da régua da conta da comissão sumiam em algumas larguras | Eram um desenho só, repetido, e o risco de 1 px caía entre dois pontos da tela | Três riscos de 1 px, um por fundo, em 25%, 50% e 75% |
| Na página em inglês, a tela do financeiro mostrava "R$ 0,00", "mai/26" e o menu em português | A tela é uma imagem, e o dicionário só trocava texto | O dicionário aceita imagem por idioma, e o inglês usa uma reprodução traduzida da tela (TAREFAS 1.15) |
| Na rodada final, a rolagem saiu lenta | Um jogo aberto no computador usava mais da metade do processador | A versão de antes e a de depois deram o mesmo, na mesma hora. À noite, com o jogo fechado: 60 quadros por segundo em 1440 px, e as duas versões iguais no celular lento. A página não ficou mais pesada, mas a rolagem no celular lento tem pouca folga (TAREFAS 0.6) |

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 4. O essencial, pelo Live Server:

- **Topo:** passar o mouse sobre o mapa, que inclina e volta.
- **Reservas diretas:** arrastar o controle da diária e ver os valores e as
  barras seguirem.
- **Ferramentas:** deixar o carrossel andar, pôr o mouse em cima, usar as setas.
- **Planos:** clicar num botão e ver o checkout do Aura abrir em outra aba.
- **Dúvidas:** abrir e fechar, e clicar de novo no meio do caminho.
- **Idioma:** clicar em "EN" no menu. A página troca para o inglês na mesma
  seção, e "PT" volta. Ela não sai para o site da Homio.
- **Janela:** arrastar a borda de 1440 até 400 px. Nada dá tranco.

Com o Node instalado, a partir da raiz do projeto:

- `node scripts/conferir/conferir.cjs` passa item por item do combinado.
- `node scripts/varrer/varrer.cjs` procura defeitos em nove larguras.
- `node scripts/varrer/casos.cjs` testa teclado, impressão, voltar e sem
  JavaScript.
- `node scripts/idioma/ingles.cjs` refaz a página em inglês, depois de mudar um
  texto, e `node scripts/idioma/provar.cjs` prova o botão de idioma.

- `node scripts/firefox/firefox.cjs` confere a página no Firefox sem janela.

Conferido neste dia, no Chrome e no Firefox sem janela: está no `ENTREGA.md`,
seção 8. **Ainda não conferido:** Safari, iPhone e Android de verdade, Firefox
com janela, leitor de tela e impressão em papel.

## Pendências

Numeradas como no `TAREFAS.md`.

### Para começar

- 1.11 Instalar o Node no computador.
- 0.6 Ver num celular modesto se a rolagem incomoda: a medida do Chrome fica na
  beira do critério.

### Com o dono do projeto

- 1.1 A fonte da frase "Cerca de 70% das hospedagens ainda operam sem sistema",
  ou a troca dela.
- 1.2, 1.3 e 1.12 Aprovar os rótulos de exemplo, o inglês e os textos escritos
  para a página.
- 1.4 Fotos e autorização dos três depoimentos.
- 1.5 Qual email de contato usar.
- 1.6 e 1.7 Prints melhores do sistema, e se a barra "AURA powered by Homio" da
  tela do financeiro fica à vista.
- 1.8 O domínio de exemplo "suapousada.com.br".
- 1.15 Aprovar a tela do financeiro em inglês, que é uma reprodução.
- 1.9 Liberar o ramo `pagina-homio-stay`.
- 1.10 Publicar na Vercel e dizer o endereço.

### Conferir

- 0.1 a 0.5 Firefox com janela, Safari, celulares de verdade, leitor de tela e
  papel.

### Site da Homio e checkout do Aura

- 3.2 e 3.3 Etiqueta "stay" na agenda e link no menu, que mexem em arquivos do
  site fora do pacote.
- 3.4 e 3.5 Termos e Privacidade do checkout, que dão 404, e o nome que o
  checkout mostra na troca de marca.

## Para retomar (nota para o Claude)

- Comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`. Eles bastam
  em qualquer computador.
- **Não crie o ramo `pagina-homio-stay` nem envie nada ao `Homio-CRM/sitenovo`**
  sem a liberação explícita do dono do projeto. Não publique na Vercel.
- Neste computador o Node não está instalado: confira antes de prometer rodar
  uma ferramenta.
- A landing irmã é o modelo de forma, e nunca de conteúdo: nada do texto dela
  vale aqui, e a conferência acusa se alguma palavra de lá aparecer.
- O `en/index.html` é gerado: mudou texto, rodar `node scripts/idioma/ingles.cjs`.
  O botão de idioma nunca aponta para o site da Homio.
- Resumo do dia: escrever o `.md` em `resumos/` com este mesmo roteiro (visão
  geral, linha do tempo, o que foi feito, regras novas, arquivos, problemas, como
  testar, pendências, glossário).

## Glossário

Termos que aparecem neste resumo e nos documentos, em ordem alfabética.

| Termo | O que é |
| --- | --- |
| Amortecimento | Quanto a mola é freada. Com pouco, ela passa do ponto e balança antes de parar |
| Âncora | O endereço de uma seção dentro da página: `/stay#planos` leva direto aos planos |
| Cena escura | Um bloco escuro numa página clara (o topo, a faixa das reservas diretas e o cartão de agendar) |
| Channel manager | O módulo que sincroniza calendário e tarifas com os canais de venda, como Airbnb e Booking |
| Checkout | A tela de assinatura, onde o cliente escolhe o plano e paga |
| Destaque do título | A expressão de cada título escrita na letra serifada (no código, a classe `grifo`) |
| Extranet do proprietário | A área em que o dono do imóvel acompanha ocupação, receita e repasses |
| Gerador | O programa que lê a página avulsa e escreve a versão dela para o site da Homio |
| Housekeeping | A rotina de limpeza e arrumação das unidades |
| Instalador | O programa que põe o pacote dentro de uma pasta do site da Homio |
| Mola | Movimento puxado até o alvo por uma força e freado por atrito; se o alvo muda no meio, segue de onde está |
| Onboarding assistido | A implantação com acompanhamento: importação de dados, configuração e treinamento |
| OTA | Agência de viagem online, como Booking, Airbnb e Expedia. Cobra comissão por reserva |
| Pacote | A pasta `site-novo/`: a landing convertida para o site da Homio, com instalador |
| PMS | Sistema de gestão de hospedagem: reservas, financeiro, limpeza, comunicação |
| Ramo | Uma linha de trabalho separada dentro de um repositório, que não mexe na versão que está no ar |
| Revenue management | Regras que mudam o preço da diária conforme a época, a antecedência e a ocupação |
| Rigidez | Quanto a mola puxa. Mais rigidez, chega mais rápido |
| `.tmp/` | Pasta do que as ferramentas geram (fotos, relatórios), fora do git |
| WebP | Formato de imagem que pesa menos que PNG e JPEG com a mesma nitidez |
