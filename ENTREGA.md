# Homio Stay, estado da entrega

Guia para continuar o projeto: o que existe, as regras, como testar, como a
página vai para o site da Homio, as armadilhas, os rótulos de exemplo que esperam
aprovação e o que foi e não foi conferido. O que falta está no
[TAREFAS.md](TAREFAS.md).

Última atualização: 25/12/2026. A página foi construída em 23/12/2026. Em
24/12/2026 a seção do problema passou a mostrar um problema e uma solução por
vez ([decisão](decisoes/problema-e-solucao.md)), e a página publicada foi medida
em nove navegadores ([decisão](decisoes/navegadores.md)). Em 25/12/2026 o
celular e o tablet ganharam uma arte própria, numa folha de estilo a mais, com o
mesmo HTML ([decisão](decisoes/celular.md)). O dia teve duas rodadas: o dono do
projeto rejeitou a arte da tarde, e a do celular foi refeita à noite. A do
tablet é a da tarde. Ele pediu que a arte nova fosse gravada no GitHub depois de
conferida: a Vercel publica o que está na `main`.

## Para retomar

1. Leia o [CLAUDE.md](CLAUDE.md), este arquivo e o [TAREFAS.md](TAREFAS.md), que
   começa em "Por onde continuar".
2. Abra o `index.html` pelo Live Server e role a página inteira.
3. O contexto da landing está em
   [decisoes/landing-homio-stay.md](decisoes/landing-homio-stay.md). De onde vem
   cada dado, em [decisoes/dados-do-aura.md](decisoes/dados-do-aura.md).
4. **Nada vai para o repositório do site da Homio sem a liberação do dono do
   projeto.** O ramo `pagina-homio-stay` ainda não existe
   ([decisão](decisoes/site-da-homio.md)).

---

## 1. O que é e para onde vai

Landing page da **Homio Stay**, um PMS, que é como o mercado chama o sistema de
gestão de hospedagem: calendário de reservas, financeiro, limpeza, comunicação
com o hóspede e site próprio para reservas diretas. É para pousadas, chalés,
glamping, hotéis boutique, cabines e aluguel por temporada.

A Homio Stay é o **Aura for Stay** (auraforstay.com.br) com nome novo. O sistema é
o mesmo. Por isso a página cruza duas coisas: o **conteúdo é do Aura** (textos,
preços, perguntas e depoimentos, lidos em 23/12/2026) e a **forma é da Homio**
(menu, letra, cores e sistema de interface), como na landing irmã, a Homio
Stones.

Ela vai morar no site da Homio, em `/stay` e `/en/stay`. Este repositório guarda
a versão avulsa da página, as ferramentas que a conferem e o pacote que a
converte para o site, que é feito em React.

| | |
| --- | --- |
| Página | `index.html`, uma só, com nove seções, e a versão em inglês dela, `en/index.html`, que é gerada |
| Código | HTML, CSS e JavaScript puros, sem biblioteca e sem build |
| Letra | Montserrat, do Google Fonts, e Cormorant Garamond itálica no destaque dos títulos, hospedada no projeto |
| Abrir | Live Server do VS Code. Direto do disco também abre, mas a letra do destaque pode cair para Georgia |
| Repositório | <https://github.com/pcmirandola34-del/landing-aura-for-stay> (público) |
| Vercel | <https://homiostay.vercel.app>, publicada pelo dono do projeto. A Vercel serve o que está na `main`: em 24/12/2026 era a página do commit `2969739`, o último que mexeu nela |
| Destino | repositório `Homio-CRM/sitenovo`, ramo `pagina-homio-stay`, que **ainda não existe** |
| Origem do conteúdo | auraforstay.com.br, lido em 23/12/2026 |

Cinco decisões do dono do projeto, de 23/12/2026, dão o rumo da página:

- os botões dos planos abrem a tela de assinatura (o checkout) do Aura
  ([decisão](decisoes/checkout-do-aura.md));
- "Aura" vira "Homio Stay" no topo e nas partes principais, e os depoimentos
  ficam como foram dados ([decisão](decisoes/depoimentos-literais.md));
- Montserrat em tudo e Cormorant Garamond só no destaque de cada título
  ([decisão](decisoes/tipografia.md));
- o repositório é público;
- o botão de idioma do menu troca o idioma desta página, e não leva ao site da
  Homio ([decisão](decisoes/idioma-na-pagina.md)).

---

## 2. Mapa da página e dos arquivos

### As nove seções

A âncora é o endereço da seção dentro da página: `/stay#planos` leva direto aos
planos.

| # | Âncora | O que tem | De onde vem o dado |
| --- | --- | --- | --- |
| 1 | `#topo` | Título "Toda hospedagem precisa de Homio Stay.", a frase que diz o que é o sistema, os botões "Conhecer os planos" e "Ver como funciona", e o calendário de reservas, em que os três canais piscam em rodízio e que o mouse inclina | abertura do site do Aura. O mapa é desenho, com rótulos de exemplo |
| 2 | `#plataforma` | Quatro frentes numeradas, cada uma com um desenho ao lado: gestão financeira, comunicação automatizada, housekeeping (limpeza) e manutenção, e revenue management (regras de preço) | seção "Funcionalidades" do Aura. A frente 01 mostra a tela real do financeiro; as outras três são desenhos |
| 3 | `#reservas` | Faixa escura. A conta da comissão, com um controle para a diária; a extranet do proprietário (a área em que o dono do imóvel acompanha ocupação, receita e repasses); e seis cartões: channel manager, operando em 48 horas, site próprio, migração, suporte e sem fidelidade | seção "Reservas diretas" e as dúvidas do Aura. A conta de R$ 500 é a do Aura |
| 4 | `#depoimento` | Cinco pares, um por linha: a situação de quem gere no improviso e, ao lado, a ferramenta que a resolve. Depois, a frase de fecho e os três depoimentos, com a inicial do nome no lugar da foto | seções "O problema" e "Depoimentos" do Aura. A frase de cada solução é a do Aura, encurtada ([decisão](decisoes/problema-e-solucao.md)) |
| 5 | `#para-quem` | Três perfis (dono e gestor, administradora de imóveis, rede ou portfólio) e, em pílulas, os seis tipos de hospedagem | seção "Para quem" do Aura |
| 6 | `#resultados` | Carrossel com doze fichas, uma por ferramenta dos planos, cada uma com um desenho e a etiqueta do plano em que ela entra | listas "Incluído" dos três planos. Os desenhos têm rótulos de exemplo |
| 7 | `#planos` | Start, Core ("Mais escolhido") e Max, com preço por mês e por ano, o botão que abre o checkout do Aura, o onboarding assistido (a implantação com acompanhamento) e a nota do checkout | "Planos e preços" e o checkout do Aura |
| 8 | `#duvidas` | As oito perguntas, que abrem e fecham | "Dúvidas" do Aura |
| 9 | `#agendar` | Cartão escuro: a frase dos 70%, "Agendar demonstração" (agenda da Homio), "Conhecer os planos" e a conversa pelo WhatsApp | chamada final e contato do Aura |

Depois do cartão vem um rodapé curto ("Homio Stay é um produto da Homio."), só
da página avulsa: no site, o rodapé é o dele. No canto da tela, o botão de voltar
ao topo, com um anel que enche conforme a leitura.

Os valores que a página afirma (preços, prazos, percentuais, nomes) estão
listados em [decisoes/dados-do-aura.md](decisoes/dados-do-aura.md), com o que o
site do Aura diz e a página não repete.

### Os arquivos

| Arquivo | O que faz |
| --- | --- |
| `index.html` | seções, textos e a ordem dos scripts |
| `404.html` | o que a Vercel mostra em endereço que não existe: a cena escura do topo, parada e sem JavaScript, com o caminho de volta. Os caminhos dela começam com `/`, por isso não abre direito do disco. Não vai no pacote do site, que tem a dele |
| `en/index.html` | a mesma página em inglês, para onde o botão "EN" do menu leva (e de onde o "PT" volta). É **gerada** do `index.html` e do dicionário por `node scripts/idioma/ingles.cjs`: não editar à mão ([decisão](decisoes/idioma-na-pagina.md)) |
| `css/style.css` | layout e componentes, na ordem da página. No fim, os ajustes por largura (960, 860, 640, 520 e 380 px, nessa ordem, e o celular deitado), "reduzir movimento", alto contraste e impressão. Do celular e do tablet ele guarda a base: a arte deles fica em `celular/celular.css` |
| `tema/tema.css` | todas as cores, em variáveis. A página tem um tema só, o claro; quem tem `class="cena-escura"` recebe as cores escuras. Os tons do Aura (creme, carvão, verde) só aparecem nos desenhos |
| `interface/nucleo.js` | base comum: ligar e desligar, pontos de quebra, curvas |
| `interface/fisica.js` | molas |
| `interface/rolagem.js` | rolagem suave até a seção |
| `interface/cena.js` | o que segue a rolagem: o botão de voltar ao topo com o anel de leitura e o brilho do fundo |
| `interface/mapa.js` | no calendário do topo, a reserva sob o mouse acende com o canal dela, e o painel inclina |
| `interface/conta.js` | a conta da comissão: o controle muda a diária, e os valores e as barras seguem |
| `interface/celular.js` | só no celular, desde 25/12/2026: cria as abas e os pontos das quatro listas que deslizam de lado, e o atalho de agendar que flutua no pé da tela. Também escreve a altura da lista dos planos, que é a do plano que está na tela. É o único arquivo de `interface/` que cria elementos. Fora da arte do celular, não cria nada e tira o que criou |
| `interface/adaptacao.js` | janela mudando de tamanho sem tranco |
| `interface/vitrine.js` | o carrossel das ferramentas |
| `interface/descanso.js` | pausa as animações sem fim que estão fora da tela |
| `interface/duvidas.js` | as dúvidas abrem e fecham com mola |
| `interface/revelar.js` | entradas e números que contam |
| `interface/chegada.js` | só desta página, sempre o último do sistema: recarregar volta ao topo, voltar pelo navegador retoma a leitura, trocar de idioma abre a outra página na mesma seção, e a entrada do topo |
| `interface/interface.css` | estilos das entradas e do descanso, e a regra que mantém escondidos, fora da arte do celular, as abas, os pontos e o atalho |
| `celular/celular.css` | a arte do celular e do tablet, desde 25/12/2026: troca a arrumação e o desenho de cada bloco em tela de até 960 px de largura, com o mesmo HTML. São duas artes: a do celular, até 640 px, e a do tablet, de 641 a 960 px. O celular deitado fica fora dela. É ligada depois do `interface/interface.css` ([LEIA-ME](celular/LEIA-ME.md) e [decisão](decisoes/celular.md)) |
| `cabecalho-homio/` | réplica do menu do site da Homio, o único da página. Serve para ver como ela fica lá e não vai no pacote |
| `assets/fontes/` | a letra do destaque dos títulos e a licença dela |
| `assets/telas/` | a tela real do financeiro, em dois tamanhos, e a reprodução dela em inglês (`financeiro-en-*.webp`), que só a página em inglês usa |
| `assets/marca/` | o logo da Homio e os ícones da aba e do celular |
| `site-novo/` | o pacote da landing para o site da Homio: `LEIA-ME.md`, `instalar.cjs`, `instalados.json` e `arquivos/`, que é gerada: não editar à mão |
| `scripts/` | as ferramentas (seção 4) |
| `vercel.json`, `.vercelignore` | fora da busca, com três cabeçalhos de segurança; só a página sobe |
| `decisoes/`, `resumos/` | as decisões, uma por arquivo, e o resumo de cada dia |

Ordem dos scripts, todos no fim da página: `nucleo`, `fisica`, `rolagem`, `cena`,
`mapa`, `conta`, `celular`, `adaptacao`, `vitrine`, `descanso`, `duvidas`,
`revelar` e `chegada`; depois, o `cabecalho-homio/cabecalho.js`. O `celular` vem
antes do `adaptacao` de propósito. O `adaptacao.js` repõe no lugar o trecho que
estava sendo lido quando a janela muda de tamanho. As abas e os pontos que o
`celular.js` cria ocupam altura: precisam entrar na página, ou sair dela, antes
dessa conta. Com a ordem trocada, a leitura sairia do lugar quando a janela
cruzasse 640 px.

Ordem das folhas de estilo, no `<head>`: `tema/tema.css`, `css/style.css`,
`interface/interface.css` e `celular/celular.css`; depois, o
`cabecalho-homio/cabecalho.css`, que é só da prévia. Com o mesmo peso, vale a
regra que vem depois: é assim que a folha do celular muda o que as outras dizem.
O pacote do site leva as quatro primeiras, nessa ordem (a lista `FOLHAS`, em
`scripts/site-novo/gerar.cjs`), e o gerador para se o `index.html` pedir uma
lista diferente.

Atributos no HTML: `data-revelar` (aparece ao entrar na tela), `data-adaptar`
(desliza quando o layout muda).

Três variáveis de CSS servem de recado da folha do celular para o
`interface/celular.js`. Variável é um nome que guarda um valor. A `--desliza`,
numa lista, diz que ela desliza de lado e o que leva junto: `abas`, `partes` ou
`pontos`. A `--altura`, com o valor `da-vez`, pede que a lista tenha a altura do
cartão que está na tela: hoje só a dos planos pede. A `--atalho`, no botão de
voltar ao topo, com o valor `sim`, pede o atalho de agendar. Sem a variável, o
JavaScript não cria nada. Uma quarta variável vai no sentido contrário: a
`--altura-da-vez`, que o JavaScript escreve na lista dos planos e a folha usa
como teto da altura de cada cartão.

---

## 3. Regras do projeto

### Texto

- **Sem travessão**, em nenhum lugar da página: vírgula, dois-pontos ou ponto. É
  regra do site da Homio, nos dois idiomas.
- **Sem superlativo** e sem promessa que o site do Aura não publica.
- **"Aura" vira "Homio Stay"** no título, nos textos de seção e nos botões. Os
  três depoimentos ficam palavra por palavra e dizem "Aura". Junto dos planos, a
  página avisa que o checkout é o do Aura for Stay. Junto dos depoimentos não há
  aviso, a pedido do dono do projeto em 24/12/2026.
- **Uma expressão em destaque por título**, na classe `grifo`. Não se cria
  destaque novo em texto corrido, botão ou desenho.
- **Rótulo de desenho é exemplo e parece exemplo**: nome de chalé, de hóspede,
  data e valor. A lista completa está na seção 7.

### Dados

- **Nada inventado.** Cada preço, prazo e percentual vem do site do Aura.
- **Um lugar só para atualizar a conferência:** a lista `DADOS_DO_AURA`, no
  começo do `scripts/conferir/roteiro.js`. Mudou um preço no Aura: muda no
  `index.html`, no `scripts/site-novo/textos.cjs` e nessa lista. A conferência
  acusa a diferença.
- **O que o Aura diz e a página não repete** ("sem cartão de crédito", 18% de
  comissão, aplicativo) está em
  [decisoes/dados-do-aura.md](decisoes/dados-do-aura.md). A conferência procura
  essas frases e falha se alguma aparecer.
- **Dado interno não entra.** O repositório é público.

### Cores

- **Toda cor é variável**, em `tema/tema.css`. Cor nova entra lá.
- **Um tema só, o claro**, também para quem usa o navegador no escuro. Topo,
  faixa das reservas diretas e cartão de agendar são cenas escuras, como no site
  da Homio.
- **Os tons do Aura** (`--stay-*`: creme, carvão, verde-floresta, dourado) só
  entram nos desenhos que imitam telas do sistema. A página em si fica nas cores
  da Homio.
- **Contraste AA** (4,5 para 1 no texto). Alvo de toque de 44 px ou mais. Foco
  sempre visível.

### Letra

- **Montserrat** em tudo: título em 800 com o espaço entre letras fechado,
  parágrafo em 500 com entrelinha 1,6.
- **Marca do cabeçalho** (classe `marca-stay`): "Stay" em Cormorant Garamond reta, a
  letra do logotipo do Aura, ao lado do logotipo da Homio. Só na prévia: o pacote não
  leva o cabeçalho.
- **Cormorant Garamond itálica** só na classe `grifo`
  ([decisão](decisoes/tipografia.md)).

### Movimento

- Pouco, suave, ligado a uma ação de quem usa. Mola no que imita objeto.
- Animação sem fim só em `transform` e `opacity`, parada fora da tela.
- "Reduzir movimento" respeitado.
- O detalhe e os números das molas: [decisoes/movimento.md](decisoes/movimento.md).

### Sem JavaScript e no papel

- **O valor final já está escrito no HTML:** os números que contam e a conta da
  comissão. O movimento passa por cima.
- **Sem JavaScript a página se lê inteira e parada.** A classe `js` no `<html>`
  é o que liga os estados escondidos.
- **No papel** (Ctrl+P) sai no claro, com os números no valor final e sem os
  controles de tela.

### Celular e tablet

- **A arte do celular e do tablet é uma folha de estilo à parte,** o
  `celular/celular.css`, por cima do mesmo HTML. Vale em tela de até 960 px de
  largura, fora o celular deitado ([decisão](decisoes/celular.md)).
- **São duas artes, e uma não mexe na outra:** a do celular, até 640 px de
  largura, e a do tablet, de 641 a 960 px. A do celular foi refeita na segunda
  rodada de 25/12/2026, a pedido do dono do projeto: peças menores, compostas
  lado a lado, e quatro listas que deslizam de lado, um cartão por vez. A do
  tablet é a da primeira rodada.
- **Medida ou arrumação nova de celular e de tablet entra nela,** no bloco da
  arte certa. Os blocos de celular do `css/style.css` continuam valendo como
  base: o tamanho do título do topo e dos títulos de seção, a variável `--cel`
  e o celular deitado.
- **Na folha:** cor só por variável do `tema/tema.css`, nenhuma regra dentro de
  outra, nenhum endereço fora de `assets/`, alvo de toque com 44 px ou mais, e
  nada some: todo elemento do computador continua na página. No celular, a
  lista que desliza de lado mostra a ponta do cartão seguinte e tem uma aba ou
  um ponto para cada cartão. A regra da cor tem uma exceção: no fim da folha, o
  bloco do alto contraste do Windows usa os nomes das cores do próprio sistema.
  As outras regras estão no [LEIA-ME da pasta](celular/LEIA-ME.md).
- **O que o HTML não tem, o JavaScript cria só no celular:** as abas, os pontos
  e o atalho de agendar, pelo `interface/celular.js`. Não há texto novo: o que
  eles dizem é copiado da própria página, e sai em inglês na página em inglês.
  Sem JavaScript as listas deslizam do mesmo jeito, com a barra de rolagem do
  navegador, e não há abas, pontos nem atalho.
- **A lista dos planos tem a altura do plano que está na tela,** e não a do
  maior: o Core, que abre a lista, traz menos itens e ficava com um vazio no pé
  do cartão. Quem mede cada plano e escreve a altura é o `interface/celular.js`.
  Indo de um plano ao vizinho, a altura vai de uma à outra junto com o dedo, e
  o que fica embaixo da lista sobe e desce com ela. Sem JavaScript os três
  planos ficam com a altura do maior.
- **Duas regras da primeira rodada valem só no tablet:** "a arte não soma caixa"
  e "a letra de leitura não muda de tamanho". No celular, a arte nova é feita de
  cartões, com a letra menor, a pedido do dono do projeto.

### O HTML que o gerador aceita

O pacote do site sai do `index.html`. O gerador para, e diz o componente e a
linha, quando encontra algo que não sabe converter. Para não parar:

- `style=""` só com variáveis (`style="--k: 2"`). O resto vai no CSS.
- Imagem só de `assets/`, no `src` e no `srcset`.
- Link para fora só os três do checkout do Aura, com `target="_blank"` e
  `rel="noopener"`. Endereço novo entra na lista `EXTERNOS`, em
  `scripts/site-novo/html.cjs`. O link da agenda vira rota do site sozinho, e o
  do WhatsApp passa.
- Atributo com hífen só `aria-*`, `data-*` e os que o `html.cjs` conhece
  (`clip-path`, por exemplo). No SVG, cor e letra vão em classe, e não em
  atributo como `stroke-width`.
- Cada `id` uma vez só na página.
- Todo texto visível tem de estar em `scripts/site-novo/textos.cjs`, com o
  inglês, escrito igual ao do `index.html`. Número inteiro sozinho ("01", "147")
  não precisa. Imagem que muda com o idioma também mora lá: o `src` e o
  `srcset` dela, escritos como no `index.html`, com o arquivo do inglês ao
  lado. O que só existe na página avulsa (o `<head>`, a réplica do
  cabeçalho e o rodapé) tem o inglês em `scripts/idioma/avulsa.cjs`.
- No CSS: nenhuma regra dentro de outra, nenhum endereço fora de `assets/` e
  nenhum par de `@keyframes` com o mesmo nome.

### O JavaScript de `interface/`

Os mesmos arquivos rodam na página avulsa e no site da Homio, onde se troca de
página sem recarregar. Por isso todo arquivo da pasta:

- começa e termina com as mesmas linhas dos outros;
- procura elementos com `H.achar` e `H.acharTodos`, e não em `document`;
- escuta, espera e observa pelas funções do `nucleo.js` (`H.escutar`,
  `H.depois`, `H.noQuadro`, `H.observar`), que se desfazem sozinhas;
- devolve com `H.aoSair` o que mais deixou escrito nos elementos;
- não usa variável global.

Arquivo novo entra em três lugares: nos `<script>` do `index.html`, em `PARTES`
(`scripts/site-novo/gerar.cjs`) e em `scripts/site-novo/moldes/index.js`. O
gerador confere que os três dizem a mesma coisa.

O `celular.js` é o único arquivo da pasta que cria elementos: as abas, os pontos
e o atalho. Os outros só mexem no que o HTML já tem. Ele tira o que criou quando
a tela deixa de ser a do celular e, com `H.aoSair`, quando a página é desligada.
Quem cria ou tira elemento que ocupa altura carrega antes do `adaptacao.js`
(seção 2, "Ordem dos scripts"). E quem mede um elemento que o `adaptacao.js`
desloca mede pelo lugar no layout, e não pela caixa na tela (seção 6, "Do
celular e do tablet").

### Trabalho

- **Nenhum ramo e nenhum envio ao `Homio-CRM/sitenovo` sem liberação explícita
  do dono do projeto.**
- Ferramentas em `scripts/`, com um comentário no começo dizendo o que fazem e
  como rodam. O que geram vai para `.tmp/`, que fica fora do git.
- Os desenhos das fichas são escritos em `scripts/desenhos/fichas.cjs` e
  gravados no `index.html` pelo `desenhos.cjs`. O SVG de lá não se edita à mão.
- Mudou a página: rodar a conferência, refazer a página em inglês
  (`node scripts/idioma/ingles.cjs`) e refazer o pacote
  (`node scripts/site-novo/gerar.cjs`). O `en/index.html` não se edita à mão.
- Conversa, comentários e documentos em português.

---

## 4. Como testar

### À mão, pelo Live Server

- **Recarregar no meio da página:** volta ao topo.
- **Topo:** o texto entra em sequência, as reservas do mapa assentam uma a uma. Os
  três canais se revezam em fade, uma volta a cada 3,9 s, e o destaque da legenda
  desliza de um ao outro. O mouse inclina o
  painel, que em repouso fica de frente; com o mouse dentro da grade, pisca só a reserva
  apontada e o canal dela. No celular o mapa fica embaixo do texto.
  Os dois botões cabem na primeira tela.
- **Plataforma:** cada frente chega com o número, e o desenho se monta. A
  primeira mostra a tela real do financeiro.
- **Reservas diretas:** arrastar o controle da diária faz os valores rolarem e
  as barras seguirem. Pelo teclado, as setas mudam de R$ 10 em R$ 10, Home vai a
  R$ 150 e End a R$ 4.000. Até o primeiro uso, o botão do controle desliza
  e volta, sem mudar o valor. Os seis
  cartões de baixo têm uma cena que se repete, em voltas de 2,4 a 6,8 s
  ([decisão](decisoes/movimento.md)).
- **Problema e solução:** cinco pares, um por linha. A situação fica à esquerda,
  o número no meio, sobre o fio, e a solução à direita, num cartão, que chega um
  instante depois da situação. Em cima, a legenda "No improviso" e "Com a Homio
  Stay". No tablet, de 641 a 960 px, cada par vira uma conversa: a situação é o
  balão da esquerda, com o número no alto, e a solução responde logo abaixo, à
  direita. No celular, até 640 px, cada par é um cartão em duas partes, a
  situação em cima e a solução embaixo, em roxo cheio, e os cinco deslizam de
  lado, com pontos embaixo. No celular deitado o par continua com a arrumação do
  `css/style.css`, com o número à esquerda.
- **Depoimentos:** depois dos pares e do fecho, os três lado a lado, com quem
  fala alinhado no pé do cartão. No tablet, um embaixo do outro. No celular, os
  três deslizam de lado, com pontos embaixo.
- **Para quem:** com o mouse em cima, o cartão sobe um pouco; as pílulas também,
  e o visto se escreve de novo. A pílula é uma peça só: o mouse continua na seta
  comum e o texto dela não se seleciona.
- **Ferramentas:** as fichas passam sozinhas, devagar, em laço. Param com o
  mouse em cima e voltam a andar quando ele sai. Cada clique na seta passa uma
  ficha, que para alinhada. Arrastar com o mouse ou o dedo tem impulso.
- **Planos:** três cartões lado a lado, com o Core em destaque. No tablet, cada
  plano vira um cartão deitado. No celular, três partes no alto mostram o nome e
  o preço de cada plano, e os cartões deslizam de lado, abrindo no Core. A lista
  tem a altura do plano que está na tela: nenhum plano fica com vazio no pé do
  cartão, e nenhum sai cortado. Passando de um plano ao vizinho, a altura
  acompanha o dedo, e o onboarding, que fica embaixo, sobe e desce junto. Cada
  botão abre o checkout do Aura em outra aba.
- **Dúvidas:** abrem e fecham com mola, com o mouse e com Enter ou Espaço. Outro
  clique no meio do caminho inverte sem salto.
- **Agendar:** "Agendar demonstração" sai para a agenda da Homio. O WhatsApp
  abre em outra aba, com a mensagem pronta.
- **Idioma:** o botão "EN" do menu (no celular, dentro do menu) troca a página
  para o inglês, na mesma aba e na mesma seção em que a leitura estava; "PT"
  volta. Ele não leva ao site da Homio. Na página em inglês a conta escreve
  "R$ 1,500".
- **Rolar:** o único menu na tela é o da Homio. No canto, o botão de voltar ao
  topo, com o anel que enche com a leitura.
- **No tablet** (tela de 641 a 960 px de largura) vale a arte da primeira rodada
  de 25/12/2026, no `celular/celular.css`. O que olhar, de cima para baixo: o
  topo acaba em curva; na Plataforma, sem moldura, cada frente abre com uma
  linha fina que leva o número, e a janela do desenho sai pela borda da tela,
  ora de um lado, ora do outro; os seis cartões das Reservas diretas ficam dois
  por linha; o primeiro depoimento fica em roxo cheio, e os outros dois recuam,
  um para cada lado; até 860 px os perfis viram pastas, com a aba em roxo; e o
  onboarding tem borda tracejada. As dúvidas ficam como no computador.
- **No celular** (tela de até 640 px de largura) vale a arte da segunda rodada.
  O que olhar, de cima para baixo: no topo, os dois botões lado a lado e o
  calendário inteiro dentro da tela; acima de cada título, o nome da seção em
  letra pequena, em maiúsculas, com um traço na frente; na Plataforma, quatro
  cartões que deslizam de lado, com uma aba para cada frente e a janela do
  desenho no pé do cartão; nas Reservas diretas, as duas vias da conta lado a
  lado e os seis cartões numa grade, todos à vista; no problema, um cartão por
  situação, deslizando de lado, com pontos embaixo; os três depoimentos também
  deslizando, com pontos; os três perfis numa lista só, dentro de um cartão; nos
  planos, três partes com o nome e o preço e os cartões deslizando de lado,
  abertos no Core; as dúvidas dentro de um cartão branco; e, no pé da tela, o
  atalho "Agendar demonstração", que aparece depois do topo, some enquanto os
  cartões dos planos estão na tela e some de vez quando o cartão de agendar
  chega. Em cada lista que desliza: a ponta do cartão seguinte fica à vista, a
  lista para sempre com um cartão alinhado, e a aba ou o ponto da vez acompanha
  o dedo. Tocar numa aba leva ao cartão dela. Girando o celular, as abas, os
  pontos e o atalho somem, e a página volta à arrumação do celular deitado, que
  fica fora dessa arte. As duas tabelas, a do celular e a do tablet, estão em
  [decisoes/celular.md](decisoes/celular.md).
- **Janela cruzando 960, 860, 640 e 520 px:** sem tranco.
- **Ctrl+P:** sai no claro, com os números no valor final.
- **JavaScript desligado e "reduzir movimento":** tudo à vista.

### As ferramentas

Todas rodam em Node (20 ou mais novo), com o Chrome, de qualquer pasta. Na
primeira vez no computador: `npm install --prefix scripts/sonda` e, para o
gerador do pacote, `npm install --prefix scripts/site-novo`. O computador em que
a página foi feita não tem o Node instalado (ver as armadilhas). O que as
ferramentas geram vai para `.tmp/`.

As três de todo dia:

| Ferramenta | Para quê | O que responde |
| --- | --- | --- |
| `node scripts/conferir/conferir.cjs` | O combinado funciona? Estrutura, os dados do Aura (preços, prazos, depoimentos palavra por palavra, perguntas), o que não pode aparecer, links, topo, mapa, conta, carrossel, planos, dúvidas, agendar, rolagem, menu, recarregar, janela mudando de tamanho, celular, link direto, "reduzir movimento", sem JavaScript e abrir do disco | Uma linha por item: "ok", "FALHOU" ou "AVISO". Relatório e fotos em `.tmp/conferir/`. Sai com código 1 se algo falhar. Leva uns cinco minutos |
| `node scripts/varrer/varrer.cjs [larguras] [altura]` | Nove larguras, de 320 a 1920 px: erro de JavaScript, transbordo, texto cortado, bloco escondido, contraste, alvo de toque, foco sem marca e estrutura (id repetido, âncora sem destino, imagem sem `alt`) | "limpo" ou a lista de achados por largura, em `.tmp/varrer/relatorio.txt`. Sai com 1 se achar algo |
| `node scripts/varrer/casos.cjs [casos]` | Situações de uso: menu pelo teclado e com o celular deitado, dúvidas e conta pelo teclado, número que conta no celular, botão com o mouse, alto contraste, letra, imprimir, voltar pelo navegador, âncora quebrada, sem JavaScript, peso e rolagem. Com `--lista`, só mostra quais são; com `--site <endereço>`, testa a página publicada | "ok", "DEFEITO" ou "nota" por medida, em `.tmp/varrer/casos.txt`. O PDF da impressão e as fotos das folhas ficam ao lado |

A prova das próprias ferramentas: `node scripts/conferir/plantados.cjs` faz uma
cópia da página na pasta temporária do sistema, planta um defeito de cada vez
nela e roda a ferramenta que devia acusar. Para cada defeito diz "acusou" ou
"NÃO ACUSOU". Levava uns seis minutos com 25 provas. Desde a segunda rodada de
25/12/2026 são 29, de vinte defeitos e um controle. O controle é uma cópia sem
defeito, que tem de passar por cinco ferramentas. Quatro dos defeitos são das
listas que deslizam no celular: `o`, `o2`, `o3` e `o4` (seção 6, "Dos testes").
Com `--lista`, a ferramenta só mostra os defeitos e quem tem de acusar cada um,
sem abrir o Chrome. Rodar quando uma ferramenta de conferência mudar: uma
ferramenta que diz "tudo certo" só vale se disser "errado" quando a página está
errada.

Sondas, para dúvidas pontuais:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/foto.cjs` | fotografa a página como a pessoa vê: a primeira tela, uma seção (`--seletor "#planos"`) ou tudo (`--telas`), na largura pedida. O padrão é "reduzir movimento"; com `--movimento`, com as animações. `--arquivo 404.html` fotografa a página 404 |
| `node scripts/celular/prancha.cjs` | fotografa a página no tamanho de um celular (390 por 844, se nada for pedido), tela por tela, e junta as telas em pranchas, que são imagens com várias telas lado a lado: a página inteira em poucas imagens. `--largura` e `--altura` mudam o tamanho (768 e 1024 dão o tablet em pé), `--por 6` põe seis telas em cada prancha, `--seletor "#planos"` fotografa só a seção, e `--arquivo en/index.html --nome ingles`, a página em inglês. O padrão é "reduzir movimento"; com `--movimento`, com as animações. Sai em `.tmp/celular/` |
| `node scripts/celular/fileira.cjs` | fotografa, um por um, os cartões das quatro listas que deslizam de lado no celular. A prancha não os alcança: ela rola a página para baixo e só vê o cartão que está à vista. Junta os cartões de cada lista numa imagem, em `.tmp/celular/`, e diz quantos achou, a altura deles e qual aba ou ponto ficou marcado em cada parada. Confere também o pé do cartão da vez: cortado, quando o conteúdo passa da caixa do cartão, em qualquer lista; e vazio, quando a caixa passa mais de 3 px do fim do conteúdo, só na lista dos planos, que tem a altura do plano da vez. Sai com código 1 se a marca não for a do próprio cartão, se um cartão sair cortado ou se a lista dos planos deixar pé vazio. Com `--lista ".frentes"`, só aquela lista |
| `node scripts/celular/medir.cjs "seletor" --larguras 320,360,390,430` | mede uma peça em várias larguras de tela: a largura e a altura da caixa, o tamanho da letra, em quantas linhas o texto ficou e se ele passa da caixa. Seletor é o nome com que o CSS aponta um elemento, como `".hero__acoes .btn"`. Só lê |
| `node scripts/celular/regras.cjs "seletor"` | mostra todas as regras de CSS que citam um seletor, nas quatro folhas da página, com a folha, a linha e a condição de tela de cada uma. Serve para ver o que as outras folhas já dizem de um bloco antes de mexer nele. Não abre o Chrome |
| `node scripts/celular/animacoes.cjs` | para em cada seção, em 390 px de largura, e diz quais animações estão rodando, com o nome de cada uma e a peça em que ela roda: na tela, fora da tela ou de lado, que é o caso do cartão que espera o gesto numa lista que desliza. O `peso.cjs` só dá a conta: esta diz quais são. Com `--largura 1440`, no computador. Só lê |
| `node scripts/sonda/sonda3.cjs [casos]` | `entrada` (o topo, quadro a quadro), `larguras` (a janela encolhe de 1920 a 280 px, de 20 em 20: onde transborda e onde um tamanho dá salto), `voltar` e `rolagem` |
| `node scripts/sonda/peso.cjs [largura] [lentidão] [pasta]` | quadros por segundo e trabalho por seção, e animações rodando fora da tela. Compara com outra cópia da página |
| `node scripts/sonda/aparelhos.cjs [aparelhos]` | a página nos modos de celular do Chrome, em pé e deitados, com fotos tela por tela e, por aparelho: sobra de largura, menor letra, toque pequeno, texto encostado na borda e palavra partida |
| `node scripts/sonda/medir.cjs` | uma medida avulsa, feita dentro da página |
| `node scripts/sonda/recorte.cjs` | um detalhe ampliado (o mapa, a conta, um cartão) |
| `node scripts/sonda/pdf-foto.cjs` | uma foto de cada folha de um PDF |
| `node scripts/texto/texto-da-pagina.cjs` | despeja o texto visível, conta palavras por seção e avisa de travessão e do nome antigo fora da nota. Não abre o Chrome |

A página em inglês e o botão de idioma:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/idioma/ingles.cjs` | refaz o `en/index.html` a partir do `index.html`, com o inglês de `scripts/site-novo/textos.cjs` (as seções) e de `scripts/idioma/avulsa.cjs` (cabeçalho, rodapé e `<head>`). Para e diz qual, se um texto ficou sem inglês. Não abre o Chrome |
| `node scripts/idioma/ingles.cjs --conferir` | só diz se o `en/index.html` está em dia. A conferência de todo dia já roda isto |
| `node scripts/idioma/provar.cjs` | clica no botão de idioma no Chrome: ida e volta no computador e no celular, no meio da leitura, sem JavaScript e com a página aberta do disco. Leva um minuto |
| `node scripts/idioma/copia.cjs` | faz, na pasta temporária do sistema, uma cópia em que o `index.html` é o inglês, e diz onde. Com ela, `varrer.cjs --pasta <cópia>` e `sonda3.cjs larguras --pasta <cópia>` medem o layout com o texto em inglês |

Os desenhos das fichas de ferramentas:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/desenhos/desenhos.cjs` | grava no `index.html` os doze desenhos escritos em `fichas.cjs` |
| `node scripts/desenhos/desenhos.cjs --conferir` | diz se o `index.html` está em dia com `fichas.cjs` |
| `node scripts/desenhos/desenhos.cjs --galeria` | todos lado a lado, numa foto. `--foto 9` fotografa um só, de perto; `--tira 1-3`, três de cada vez. Com `--ingles` no fim, os rótulos saem em inglês |
| `node scripts/desenhos/desenhos.cjs --medir` | mede de novo a letra (`medidas.json`), se a fonte da página mudar |

Imagens:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/firefox/firefox.cjs` | abre a página no Firefox sem janela, em 1366 e 390 px, nos dois idiomas, e confere erro de JavaScript, transbordo, letra, grifo partido, mapa, conta, dúvidas, carrossel, planos e botão de idioma. Em 390 px confere também as quatro listas que deslizam de lado (uma aba ou um ponto por cartão, e a marca acompanhando até o último), se a foto do financeiro cobre a janela dela e se nenhum dos três planos fica com o pé cortado nem vazio. Depois fotografa em `.tmp/firefox/`. Com `--sem-fotos` levava dois minutos, antes dessas três conferências |
| `node scripts/marca/reduzir-foto.cjs` | reduz uma foto ou captura de tela e grava em WebP. Foi o que fez as duas versões da tela do financeiro |
| `node scripts/marca/tela-em-ingles.cjs` | faz a tela do financeiro em inglês a partir da captura real: troca só as palavras e o formato dos números. Precisa de internet. Com `--conferir`, grava as duas telas lado a lado em `.tmp/tela-en/` |
| `node scripts/marca/reduzir-imagem.cjs` | reduz uma imagem da marca, em PNG |
| `node scripts/marca/previa-do-link.cjs` | faz a imagem que aparece ao compartilhar o link, de 1200 por 630 px. Ainda não foi gravada em `assets/` (TAREFAS) |
| `node scripts/marca/desfocar-fundo.cjs` | desfoca o fundo de um retrato. Fica pronta para quando houver foto de quem dá depoimento |

Em vários navegadores:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/navegadores/navegadores.cjs` | abre a página em cada navegador que há no computador (Chrome, Edge, Firefox e os que o `baixar.cjs` traz), como computador e como três celulares, segue o mesmo roteiro em todos, conta os quadros por segundo em cada momento e confere cada movimento. No celular confere também se a lista dos planos tem a altura do plano da vez, sem cartão com o pé cortado nem vazio. Com `--site <endereço>`, mede a página publicada. Com `--janela`, abre a janela do navegador. Com `--telas`, desce a página de tela em tela e fotografa tudo. O resumo sai em `.tmp/navegadores/`. De 2 a 3 minutos por navegador e aparelho ([decisão](decisoes/navegadores.md)) |
| `node scripts/navegadores/roda.cjs` | desce a página com a roda do mouse no Chrome, no Firefox e no WebKit, devagar e depressa, e conta quantas vezes a rolagem andou para trás sem ninguém pedir. Com `--site <endereço>`, na página publicada. Com `--sem-ancora`, desliga a âncora de rolagem do navegador na página aberta, para provar a causa. Com `--css "regra"`, prova um conserto sem mexer em arquivo. Com `--controle`, mede numa página em branco, que é a régua da ferramenta. Cerca de 1 minuto e meio por navegador |
| `node scripts/navegadores/plantado.cjs` | a prova das duas ferramentas acima: planta numa cópia da página um recuo de 40 px depois de cada rolagem e vê se a roda do mouse e a rodada de tela em tela acusam. Rodar depois de mexer nelas. Perto de 7 minutos e meio |
| `node scripts/navegadores/saidas.cjs` | pede cada endereço para onde a página manda o visitante (o checkout do Aura, a agenda da Homio, os links do cabeçalho e do rodapé) e diz o que respondeu. Não clica nem preenche nada |
| `node scripts/navegadores/baixar.cjs todos` | traz para a pasta temporária do sistema os navegadores que não estão instalados: Brave, Opera, Vivaldi, LibreWolf, Zen e o WebKit, que é o motor do Safari. Nada é instalado. Com `--apagar`, tira tudo |

O WebKit precisa, uma vez, de `npm ci --prefix scripts/navegadores`.

Para o site da Homio: seção 5.

Quem mede tempo (conferência, casos, peso) roda com o computador livre, no
máximo três testes juntos. Se um item de movimento falhar com a máquina ocupada,
repetir antes de mexer no código, e dizer que repetiu. A medição em vários
navegadores pede mais: um navegador por vez, e nenhum outro comando rodando junto
(seção 6, "Da medição em vários navegadores").

---

## 5. O pacote para o site da Homio

A arquitetura e o porquê de cada nome estão em
[decisoes/site-da-homio.md](decisoes/site-da-homio.md). O que o pacote traz e
como se comporta lá, no [LEIA-ME do pacote](site-novo/LEIA-ME.md). Aqui, o uso.

### Gerar

```sh
node scripts/site-novo/gerar.cjs              refaz site-novo/arquivos/
node scripts/site-novo/gerar.cjs --conferir   só diz se o pacote está em dia
```

O gerador converte o `index.html` em componentes, os textos em dicionário
(português e inglês), as folhas de estilo numa só e os arquivos de `interface/`
em módulos. Se um texto da página não bate com o `scripts/site-novo/textos.cjs`,
ele para e diz qual: acerte lá, nos dois idiomas.

O inglês é proposta. Onde o português é o do site do Aura, o inglês é o que o
Aura publica, com ajustes (Homio Stay no lugar de Aura, sem travessão, 15% de
comissão, preços em reais). O resto é tradução nossa. Ninguém aprovou ainda.

### Instalar

```sh
node site-novo/instalar.cjs "C:\caminho\do\site" --conferir   só mostra o que faria
node site-novo/instalar.cjs "C:\caminho\do\site"              instala em /stay e /en/stay
```

O instalador copia os arquivos e acrescenta três trechos no site (duas linhas no
`App.tsx` e a página no `scripts/rotas.js`). Não usa o git, não cria ramo e não
publica. Depois, na pasta do site: `npm run build`, `npm run acessibilidade` e
`npm run dev`.

### Provar

```sh
node scripts/site-novo/provar.cjs "C:\caminho\do\site"
node scripts/site-novo/provar-instalador.cjs "C:\caminho\do\site"
```

O primeiro abre o site com a landing instalada e compara com a nossa página,
medida por medida, além de testar menu, âncoras, idioma, botões e a troca de
página. O segundo prova as travas do instalador numa cópia descartável.

Desde a arte do celular, de 25/12/2026, o primeiro não rodou. Ele foi adaptado
num ponto às listas que deslizam no celular, e o resto nunca foi visto rodando:
o que se sabe e o que falta ver está no TAREFAS 2.8. Antes de confiar no que ele
disser em 390 e em 320 px, ler esse item.

### O que não fazer

- **Não criar o ramo `pagina-homio-stay` nem enviar nada ao `Homio-CRM/sitenovo`
  enquanto o dono do projeto não liberar.** A proibição é dele, de 23/12/2026, e
  vale para qualquer pessoa ou sessão que pegue este repositório.
- **Não instalar na pasta de trabalho do site** para "só testar". O teste se faz
  numa cópia, na pasta temporária do sistema.
- **Não editar `site-novo/arquivos/` à mão.** A próxima rodada do gerador desfaz.
- **Não publicar na Vercel.** Também é do dono do projeto.

O passo a passo de quando o ramo for liberado está em
[decisoes/site-da-homio.md](decisoes/site-da-homio.md).

---

## 6. Armadilhas já pagas

### Do computador e da pasta

- **O Node não está instalado neste computador.** As ferramentas rodaram em
  23/12/2026 com um Node portátil numa pasta temporária, que pode sumir numa
  limpeza. Para rodar de novo é preciso instalar o Node, versão 20 ou mais nova.
  O Chrome já existe.
- **A pasta fica dentro do OneDrive** (na Área de Trabalho). Ele segura um
  arquivo enquanto sincroniza, e uma gravação pode falhar com `EBUSY` ou
  `EPERM`: esperar dois segundos e repetir. As ferramentas que gravam muito já
  fazem isso. O que é volumoso e descartável (perfil do Chrome, cópia do site
  para teste) vai para a pasta temporária do sistema, e não para o projeto.
- **A letra do destaque e o disco.** Aberta direto do arquivo (`file://`), o
  navegador pode tratar a letra como de outra origem e barrá-la: o destaque dos
  títulos cai para Georgia itálica. Pelo Live Server e pelas ferramentas, que
  servem a pasta numa porta local, aparece certa. Na conferência de 23/12/2026 o
  Chrome sem janela carregou a letra também do disco, e isso não foi olhado num
  navegador com janela: na dúvida, abrir pelo servidor.
- **A página 404 não abre direito do disco.** Os caminhos dela começam com `/`,
  porque na Vercel ela aparece em qualquer endereço. Para ver:
  `node scripts/foto.cjs --arquivo 404.html`.
- **Na Vercel maiúscula conta**, e só sobe o que está no git. Uma pasta `public/`
  mudaria o que ela serve.

### Da página

- **Cena escura no HTML.** O bloco escuro (topo, faixa das reservas diretas e
  cartão de agendar) leva `class="cena-escura"`. A página só tem o tema claro,
  então essa classe é o único jeito de ter cor escura.
- **A transição de entrada vence a do mouse.** Quem tem `data-revelar` recebe do
  `interface/interface.css` uma `transition` que ganha da transição escrita no
  componente: o cartão pulava em vez de subir com o mouse em cima. Os perfis e os
  planos resolvem repetindo a lista da entrada junto com a do mouse
  (`.js .perfis .perfil` e `.js .planos__lista .plano`, no `css/style.css`). Se a
  lista mudar no `interface.css`, muda nesses dois lugares. Cartão novo com
  `data-revelar` e efeito de mouse precisa do mesmo cuidado.
- **Regra com `.js` na frente pesa mais.** `.js .setas { display: flex }` vence
  o `.setas { display: none }` da impressão, e as setas do carrossel saem no
  papel. É defeito aberto (TAREFAS). Toda regra que liga algo com `.js` precisa
  do par dela no bloco de impressão, com o mesmo peso.
- **Os pares de problema e solução repetem peças da Plataforma.** O fio e o
  número de cada par (`.par::before` e `.par__n`) são cópia dos da Plataforma
  (`.frente::before` e `.frente__n`), com as mesmas medidas em cada largura:
  mudou um, mudar o outro. Isso vale no computador e no celular deitado. Onde a
  arte do celular e do tablet vale (`celular/celular.css`), o fio some nos dois,
  e o número de cada um tem desenho próprio, um no tablet e outro no celular. A
  legenda dos pares usa a classe `.jornada`, a mesma de "Reserva" e
  "Pós-estadia".
- **A solução de cada par tem a sua própria entrada.** O cartão (`.par__saida`)
  fica apagado enquanto o par não ganha a classe `visivel`, e chega 0,35 s depois
  da situação. O bloco de impressão o põe à vista à força. Quem criar outro
  estado escondido dentro de um `data-revelar` precisa do mesmo par de regras.
- **Nada entra nos 6% de baixo da janela** (`interface/revelar.js`). Um
  `data-revelar` no pé de um bloco que cabe inteiro na tela pode ficar à vista e
  apagado até a pessoa rolar.
- **Medida nova no celular** entra em `celular/celular.css` desde 25/12/2026, e
  não mais no bloco de 640 px do `css/style.css` (seção 3, "Celular e tablet").
  A que cresce com a tela continua na forma `calc(a + var(--cel) * b)`: `a` é o
  valor em 360 px e `a + b`, o de 640 px. É assim que o título do topo, os
  títulos de seção e o preço dos planos chegam a 640 px no tamanho do tablet,
  sem pular na virada: esse salto de letra é o que a sonda das larguras procura.
  A `--cel` só existe até 640 px: fora do bloco do celular ela não vale.
- **A condição de tela da folha do celular fica dentro do arquivo,** e não no
  atributo `media` da linha do HTML que liga a folha. O gerador do pacote junta
  as folhas num arquivo só, e o atributo se perderia. Pelo mesmo motivo a folha
  não pode ter regra dentro de regra nem endereço fora de `assets/`: o gerador
  para.
- **Ordem dos blocos por largura, no `css/style.css`:** 960, 860, 640, 520, 380
  e o celular deitado, do maior para o menor. Com o mesmo peso vale a regra que
  vem depois. O celular deitado é uma regra por altura (`(orientation:
  landscape) and (max-height: 500px) and (max-width: 960px)`). No
  `celular/celular.css` a ordem é por arte: primeiro o bloco do tablet (de
  641 px para cima), depois o do celular (até 640 px), cada um na ordem da
  página. No fim do bloco do celular vêm as telas de até 380 px e as de menos de
  320 px. Depois do bloco grande, duas condições só do celular: no toque, as
  listas deslizam sem a barra de rolagem; e no alto contraste do Windows, a aba
  e o ponto da vez ganham as cores de seleção do sistema. A folha inteira fica
  fora do celular deitado.
- **Pasta nova da página entra nas listas das ferramentas.** A pasta `celular`
  precisou entrar em seis lugares: `PASTAS`, em `scripts/idioma/ingles.cjs` e em
  `scripts/idioma/copia.cjs`; `DA_PAGINA`, em `scripts/conferir/plantados.cjs` e
  em `scripts/navegadores/plantado.cjs`; `FOLHAS`, em
  `scripts/site-novo/gerar.cjs`; e `FOLHA`, em `scripts/site-novo/js.cjs`. Quem
  criar outra pasta de página precisa pôr nas mesmas. Sem isso, no caso da
  `celular`, a página em inglês não acharia a folha, as cópias de teste sairiam
  sem a pasta e o gerador do pacote pararia. Na Vercel a pasta sobe sozinha: o
  `.vercelignore` só diz o que fica de fora.
- **O calendário do topo em 3D e a letra nítida.** Em 3D o navegador inclina uma
  imagem da letra, e no tamanho exato ela sai embaçada. Por isso
  o calendário é montado no dobro do tamanho e mostrado pela metade, o tempo
  todo; em repouso não há 3D nenhum. Não pôr inclinação de
  repouso, sobe e desce nem paralaxe nele. A conferência ("Calendário do topo")
  acusa 3D em repouso e letra menor que 12 px.
  **O pisca é troca de cor na barra, nunca uma camada animada por reserva:** com
  uma camada em cada uma, a placa de vídeo empilhava 56 imagens e o painel
  inclinava a 32 quadros por segundo. Mexeu no calendário: medir com
  `node scripts/sonda/fps.cjs`, que anda com o mouse (o `peso.cjs` mede parado). Ele some de propósito
  no celular deitado, no alto contraste e na impressão.
- **Números escritos pelo CSS.** Os dias do mapa do topo saem de um contador do
  CSS, e os dias e as diárias do calendário de tarifas vêm de atributos `data-*`.
  Não são texto: não passam pela tradução nem pela busca da página. Se um dia
  precisarem mudar por idioma, viram texto.
- **A conta da comissão arredonda.** A parte da agência é 15% arredondado para o
  real, e o dono fica com o resto, para as duas partes somarem a diária (em
  R$ 150, R$ 23 e R$ 127). O valor rolando não é lido em voz alta a cada
  mudança: quem usa leitor de tela ouve o valor pelo próprio controle.
- **O sinal de "−10%"** no desenho das tarifas é o sinal de menos, e não um
  travessão. A conferência não o acusa.
- **Carrossel.** É uma transformação do trilho inteiro, e não uma rolagem. São
  sempre doze fichas: a que sai pela esquerda vai para o fim da fila, então a
  ordem na tela não é a do HTML, e a fileira nunca mostra todas (o CSS limita a
  dez). Na velocidade constante o movimento é uma animação e a posição fica
  parada no tempo: quem for mexer chama `acordar()` antes de ler `x`. Sem
  JavaScript ou com "reduzir movimento", é uma rolagem comum com encaixe. A
  velocidade (`SEGUNDOS_POR_FICHA`, no `interface/vitrine.js`) é uma decisão de
  leitura.
- **Dúvidas.** Sem JavaScript valem os `<details>` do navegador. Com ele, o
  `open` só sai no fim do fechamento; enquanto fecha, o item leva a classe
  `fechando`.
- **Animação sem fim nova.** Só `transform` e `opacity`, e o bloco dela entra em
  `BLOCOS`, no `interface/descanso.js`, e na cópia dessa lista que o
  `scripts/navegadores/roteiro.cjs` guarda. O bloco é o menor que contém a
  animação: se ela roda numa peça pequena dentro de um cartão alto, o bloco é a
  peça, e não o cartão (mais abaixo, em "Do celular e do tablet").
- **Dois `@keyframes` com o mesmo nome:** o segundo vale por cima do primeiro, na
  página inteira, sem aviso. Antes de criar um, procurar o nome no
  `css/style.css`. O gerador do pacote para se achar dois iguais.
- **Brilho dentro de caixa.** `overflow: hidden` deixa a caixa rolar por dentro
  quando o navegador leva um trecho dela para o meio da tela. Cena com brilho
  corta com `overflow: clip`.
- **Degradê em texto some no papel** sem os fundos: texto com
  `background-clip: text` precisa voltar à cor comum no bloco de impressão.
- **`calc()` sem unidade** em `stroke-dashoffset` quebra no Firefox: terminar em
  `* 1px`.
- **O grifo não pode deixar a linha mais alta.** A letra do grifo é maior que a
  do título. Se ela contar na altura da linha, o Firefox desiste de equilibrar o
  título (`text-wrap: balance`) e parte o grifo em duas linhas nas telas
  estreitas. Por isso `.grifo` tem `line-height: 0`: a altura da linha fica por
  conta do título. Mexeu em título: `node scripts/firefox/firefox.cjs`.
- **Risco de 1 px feito com degradê repetido some** em algumas larguras, quando
  cai entre dois pontos da tela. A régua da conta usa um fundo de 1 px por risco.
- **Palavra com hífen quebra no hífen.** No inglês, "lock‑in" leva o hífen que
  não quebra (`\u2011` no dicionário), para não sobrar "lock-" no fim da linha.
- **`chegada.js` é o último** script do sistema: sem o aviso dele, a página tira
  a classe `js` depois de 1 s e mostra tudo parado.
- **A Montserrat vem do Google Fonts:** sem internet, muda a letra do texto. A
  do destaque é do projeto e não depende disso.
- **Na impressão a tela real também some.** O bloco de impressão esconde todos
  os desenhos da Plataforma, e a tela do financeiro vai junto.

### Do celular e do tablet

Vistas em 25/12/2026, na segunda rodada da arte do celular. "Lista que desliza"
é a lista de cartões lado a lado que anda com o dedo, um cartão por vez: no
celular são quatro (as frentes, as situações do problema, os depoimentos e os
planos).

- **Quem cria ou tira elemento carrega antes do `adaptacao.js`.** As abas e os
  pontos ocupam altura. Com o `celular.js` depois do `adaptacao.js`, a leitura
  saía do lugar quando a janela cruzava 640 px: o trecho era reposto antes de a
  página chegar à forma final. A ordem está na seção 2.
- **Cartão de lista que desliza não pode esperar a entrada ao rolar.** Os
  cartões têm `data-revelar`, e a entrada (`interface/revelar.js`) só acende o
  que chega à tela. O que espera o gesto, à direita, ficaria apagado. A folha
  acende todos de saída (`.js .frentes > li` e as outras três, com
  `opacity: 1`). O que há dentro de cada cartão continua esperando ele chegar à
  vista. A parte roxa de cada situação do problema tem regra própria para já
  vir à vista.
- **Mesmo aceso, o cartão que espera o gesto fica sem a classe `visivel`** até
  chegar à tela. Ferramenta que conta `[data-revelar]:not(.visivel)` depois de
  descer a página precisa, antes, ir até cada um desses cartões, deslizando a
  lista. É o que fazem a ferramenta dos navegadores (`deslizarFileiras`) e a
  prova do pacote (`percorrer`, que leva cada bloco à tela com
  `scrollIntoView`). A da prova do pacote nunca foi vista rodando com a arte do
  celular (TAREFAS 2.8).
- **Coluna que herda o alinhamento do computador deixa a janela do desenho
  estreita.** No computador, os dois lados de uma frente se alinham pelo alto
  (`align-items: start`). No celular a frente é uma coluna, e com essa regra
  herdada a janela do desenho ficava com a largura do conteúdo, com uma faixa
  branca ao lado. A folha pede `align-items: stretch`. A suspeita na hora foi o
  tamanho do desenho, e não era.
- **Foto que cobre uma janela de altura variável.** No celular a janela da tela
  do financeiro é mais alta que no computador e muda de altura com a tela. A
  foto cresce com a janela pelas unidades `cqh` e `cqw`, que são a altura e a
  largura da própria janela, e por isso a janela leva `container-type: size`. O
  corte é sempre no mesmo ponto: sem a barra lateral do sistema e sem o alto da
  página. O Firefox confere que a foto cobre a janela
  (`scripts/firefox/firefox.cjs`, passo 6).
- **`min-height` conta o respiro.** Com `box-sizing: border-box`, a altura
  mínima de uma caixa inclui o `padding` dela. A situação de cada problema tem
  altura mínima para as cinco começarem a parte roxa na mesma linha: a conta é
  `calc(5.4em + 14px)`, com os 14 px do respiro de baixo. Sem eles, a parte roxa
  de um dos cartões começava 14 px abaixo das outras.
- **Elemento criado depois da carga fica fora do `inert` do menu.** Com o menu
  do celular aberto, a réplica do cabeçalho deixa o resto da página sem foco e
  sem toque (o atributo `inert`), numa lista feita quando a página carrega. O
  atalho nasce depois e não entra nela. Por isso ele copia o `inert` do vizinho,
  o botão de voltar ao topo, e acompanha cada mudança. No site da Homio o menu é
  outro, e isso não foi visto lá (TAREFAS 2.8).
- **Contar "à vista" só pela altura acusa a ponta do cartão seguinte.** Numa
  lista que desliza, a ponta do cartão seguinte está na altura da tela, mas quem
  está dentro dele ainda não foi visto. A ferramenta dos navegadores passou a
  contar pela área: 15% do elemento na tela, contando a largura
  (`scripts/navegadores/roteiro.cjs`).
- **Animação "de lado" não é animação fora da tela.** O `peso.cjs` conta como
  fora da tela a peça que está inteira acima ou abaixo dela. O cartão que espera
  o gesto, à direita, está na altura da tela e não entra nessa conta. Para ver o
  que roda ali: `node scripts/celular/animacoes.cjs`.
- **Desenho em laço dentro de um cartão alto seguia rodando fora da tela.** O
  descanso pausa o bloco inteiro quando ele sai da tela. No celular, cada cartão
  das Reservas diretas é bem mais alto que o desenho dele: com só a beirada do
  cartão à vista, o desenho, lá em cima, continuava rodando. Com a página parada
  na seção seguinte, na largura de celular, eram 15 animações fora da tela. O
  desenho (`.dif__sinal`) virou um bloco próprio na lista do
  `interface/descanso.js`, e a conta foi a zero. O `peso.cjs` só dá o número:
  para saber de que peça ele vem há a ferramenta nova,
  `scripts/celular/animacoes.cjs`.
- **O descanso não sabe do cabeçalho fixo.** Com a página parada na Plataforma,
  em 390 px, o `peso.cjs` conta cerca de 38 animações rodando, 35 delas fora da
  tela. É o rodízio de cores do calendário do topo: os últimos 25 px do
  calendário ainda estão na tela, atrás do cabeçalho, e o descanso só pausa o
  que saiu dela, com 50 px de folga. Não é da arte do celular: uma cópia da
  página do commit de 24/12/2026 deu 43 rodando e 40 fora. Antes de procurar na
  arte nova a animação que o `peso.cjs` acusa ali, lembrar disto. Ficou como
  estava (TAREFAS 2.9).
- **Numa lista que desliza, todo cartão fica com a altura do maior.** Nos
  planos isso deixava o Core, que traz menos itens, com uns 80 px de vazio no
  pé. A lista dos planos passou a ter a altura do plano que está na tela
  (`--altura: da-vez`): o `interface/celular.js` mede cada plano e escreve a
  altura na variável `--altura-da-vez`, e cada cartão a usa como teto
  (`max-height`), cortando o que passar (`overflow: clip`). Três cuidados de
  quem mexer. A altura da caixa do cartão não serve de medida, porque na lista
  ela já vem esticada ou cortada: mede-se até o pé do último filho que ocupa
  lugar, mais o respiro e a borda de baixo. Se a medida sair menor que o
  conteúdo, o cartão corta o próprio pé, e some texto do plano. E a letra da
  página chega depois da primeira medida: com ela as linhas quebram em outro
  lugar, e o arquivo mede de novo (`H.comFontes`). Quem confere:
  `node scripts/celular/fileira.cjs --lista ".planos__lista"`.
- **A caixa na tela não diz onde o cartão fica enquanto a janela muda de
  tamanho.** O `interface/adaptacao.js` leva cada cartão ao lugar novo com um
  deslocamento animado (`transform`), e no meio do caminho a caixa na tela
  (`getBoundingClientRect`) ainda está entre um lugar e o outro. O
  `interface/celular.js` media assim as paradas da lista: depois de alargar e
  estreitar a janela, a parte marcada dos planos podia ficar no plano errado.
  Passou a medir pelo lugar no layout (`offsetLeft` e `offsetTop`), as paradas e
  a altura de cada plano.
- **A prancha não alcança o cartão que espera o gesto.** Ela rola a página para
  baixo e fotografa o cartão que está à vista em cada lista. Para ver os outros:
  `node scripts/celular/fileira.cjs`.
- **Uma rodada do `prancha.cjs` travou** por mais de meia hora, sem escrever
  nada. Foi parada e repetida, e saiu em menos de um minuto. Não se achou a
  causa. Demorou muito mais que o costume: parar e repetir antes de procurar
  defeito na página.
- **Nesta pasta convivem dois fins de linha.** O git deste computador entrega os
  arquivos com o fim de linha do Windows (CRLF), e as ferramentas de edição e os
  scripts de Node gravam com o comum (LF). Arquivo que ninguém regravou desde
  que o git o entregou, como o `interface/nucleo.js` e o `interface/adaptacao.js`,
  tem CRLF. Os que foram regravados, como o `index.html`, o `css/style.css` e o
  `celular/celular.css`, têm LF. Um script que troca um trecho de várias linhas,
  escrito com um fim de linha, não acha o trecho no arquivo que tem o outro.
  Aconteceu no `interface/nucleo.js`. Trocar com a ferramenta de edição, ou
  olhar o fim de linha do arquivo antes de escrever o trecho.

### Dos desenhos das fichas

- A largura de cada etiqueta vem da medida da letra (`medidas.json`), pelo
  idioma mais comprido. Rótulo que não cabe para a ferramenta, com o nome dele.
- O desenho é o mesmo nos dois idiomas: em inglês algumas etiquetas ficam com
  folga.
- A menor letra dos desenhos tem 11,5 px numa tela de 1366 px. Em 1024 px, com
  três fichas por vez, cai para 9,4 px, e no celular para perto de 9 px. No
  celular a ficha não encolhe abaixo de 300 px por isso.
- Os `id` das peças levam o número da ficha: não se repetem na página.

### Do pacote

- **Texto repetido com inglês diferente.** As iniciais dos dias da semana do
  mapa (o "S" de segunda, de sexta e de sábado) usam uma linha para cada vez no
  `textos.cjs`, na ordem da página. Mudou os dias do mapa: rever essas linhas.
- **Classe de estado nova.** Se surgir uma classe que o JavaScript põe e o CSS
  esconde sem ela, ela entra em `assumirPaginaPronta`
  (`scripts/site-novo/moldes/HomioStayPage.tsx`). Hoje são duas: `visivel` e
  `vista`. Sem isso, no site, o bloco ficaria apagado para quem chega com o HTML
  já pronto.
- **Imagem nova** entra sozinha no pacote, se vier de `assets/`. Dois arquivos
  com o mesmo nome em pastas diferentes param o gerador, porque iriam para o
  mesmo lugar no site.
- **Mudou o preço no Aura:** além da página e da conferência, o título e a
  descrição de busca citam "a partir de R$ 147" (no `<head>` do `index.html` e
  no `site-novo/instalar.cjs`).

### Dos testes

- **Teste demais ao mesmo tempo dá falha falsa.** Em 23/12/2026, com vários
  Chromes abertos, as duas primeiras rodadas da conferência deram 6 e 2 falhas
  que eram do teste, e não da página. No máximo três testes juntos. Falhou:
  repetir com o computador livre antes de mexer no código.
- **Espera por relógio também dá falha falsa.** Ao rolar ou animar num teste,
  esperar quadros desenhados e avisos da página, e não só milissegundos.
- **As cenas dos seis cartões (`.cena`)** têm o quadro final no HTML e o movimento no
  CSS. A regra que liga todas usa `:where`, que não pesa na disputa: com `:is` no
  lugar, ela apaga o nome das animações e tudo fica parado, sem erro nenhum. A
  conferência ("Reservas diretas") acusa cena parada ou andando fora da tela.
- **Sem JavaScript a página rola macio:** medida que rola e lê a posição em
  seguida lê o lugar antigo. Pedir `behavior: 'instant'`.
- **Foto por bloco perde o 3D do topo.** Fotografar a janela, que é o que o
  `scripts/foto.cjs` faz.
- **Peso de letra não usado não carrega.** Perguntar se um peso carregou antes
  de algum texto com ele aparecer dá alarme falso.
- **A lista de palavras proibidas tem uma exceção.** A conferência acusa
  palavras que vieram da landing irmã, e deixa passar o nome da cidade de um dos
  depoimentos. Está no começo do `scripts/conferir/roteiro.js`.
- **Alarmes falsos já acertados na varredura:** o foco do controle da diária (a
  marca fica no botão redondo), o selo "Mais escolhido" na impressão e a tela do
  financeiro recortada de propósito no celular.
- **As listas que deslizam de lado, no celular.** Na primeira rodada de
  25/12/2026 era uma só, a dos seis cartões das Reservas diretas. Desde a
  segunda são quatro: as frentes, as situações do problema, os depoimentos e os
  planos. Os seis cartões foram para uma grade e não deslizam mais. Quem está
  numa dessas listas, para fora da tela, espera o gesto: não caiu da página.
  - A conferência (`percorrerFileira`, em `scripts/conferir/roteiro.js`) passa
    cartão por cartão, como o dedo faria, e confere quatro coisas: cada cartão
    cabe inteiro na tela ao chegar, a ponta do segundo aparece com a lista no
    começo, a aba ou o ponto marcado é o do próprio cartão, e nenhum cartão
    corta o próprio pé (o conteúdo passando da caixa). Lista que desliza sem aba
    e sem ponto é acusada. Nos planos ela confere também que a lista abre no
    plano em destaque e que a altura acompanha o plano da vez: pé vazio de mais
    de 3 px é defeito. A linha do item diz a altura do cartão em cada parada.
  - A sonda das larguras (`naFileira`, em `scripts/sonda/sonda3.cjs`) não acusa
    o cartão que espera o gesto, nem o que há dentro dele, enquanto a lista
    desliza de fato, ela mesma cabe na janela e o elemento não sai do próprio
    cartão. Texto que vaza do cartão continua contando.
  - Quatro defeitos plantados provam isso (`scripts/conferir/plantados.cjs`).
    Dois são cobrados da sonda das larguras: o `o`, em que a lista das frentes
    fica sem poder deslizar, e o `o2`, em que o nome de um plano fica mais largo
    que o cartão. A varredura não serve de prova aqui, porque deixa passar o que
    uma seção com corte lateral esconde. Os outros dois são cobrados do
    `scripts/celular/fileira.cjs`: o `o3`, em que a altura da lista dos planos
    fica menor que o conteúdo e o plano da vez sai cortado no pé, e o `o4`, em
    que os três planos voltam a ter a altura do maior e o plano em destaque fica
    com pé vazio. A cópia sem defeito, o controle, passa também pelo
    `fileira.cjs`, que por isso é uma das ferramentas a provar depois de mexer.
  - O Firefox (`scripts/firefox/firefox.cjs`, passo 6) confere o pé dos três
    planos do mesmo jeito: nenhum cortado, nenhum vazio.
- **Contar colunas pela borda esquerda dá coluna a mais.** Na arte do tablet um
  depoimento recua para um lado e o seguinte para o outro, e os dois continuam
  um embaixo do outro. Desde 25/12/2026 a conferência e a sonda das larguras
  contam as faixas que os filhos de um bloco ocupam, da esquerda para a direita,
  sem pisar uma na outra. Um filho que vai de ponta a ponta por cima dos outros
  é uma linha, e não uma coluna: fica fora da conta quando sobram pelo menos
  dois. É o caso da linha do número de cada frente da Plataforma, no tablet, e
  dos dois cartões largos das Reservas diretas, no celular. As duas ferramentas
  fazem a mesma conta.

### Da medição em vários navegadores

Vistas em 24/12/2026, com `node scripts/navegadores/navegadores.cjs`. O que cada
número vale está em [decisoes/navegadores.md](decisoes/navegadores.md).

- **Comando rodando junto estraga a medida.** Um comando de terminal durante a
  medição derrubou dois momentos para 6 e 11 quadros por segundo. Repetidos com
  o computador livre, deram 53 e 59. A pasta fica no OneDrive, que trabalha a
  cada gravação: enquanto um navegador mede, não rodar nada nem gravar arquivo
  nela.
- **Firefox e Zen sem janela, no tamanho de computador, desenham devagar:** de 17
  a 49 quadros por segundo no calendário com o mouse, no carrossel e na rolagem.
  Com `--janela`, 59 ou 60. O número que vale para quem usa o Firefox é o da
  janela aberta.
- **O Edge deste computador não abre pelo caminho comum da automação.** O
  Puppeteer, que é a biblioteca que comanda o navegador, desiste em menos de um
  segundo e deixa o Edge aberto, sem janela e sem dono. A ferramenta o chama
  direto e se liga a ele pela porta de comando (`pelaPorta`, em
  `scripts/navegadores/onde.cjs`). Quatro Edges que tinham ficado assim foram
  encerrados em 24/12/2026, um a um, pelo número do processo.
- **O LibreWolf anda com o relógio aos saltos e esconde o "reduzir movimento".**
  É a proteção contra impressão digital dele. A contagem de quadros nele não é
  confiável, e a rodada de "reduzir movimento" não tem o que conferir.
- **O WebKit para Windows desenha sem a placa de vídeo:** de 4 a 22 quadros por
  segundo, e a inclinação em 3D do calendário não aparece nas fotos, embora a
  página a aplique. Não vale como medida do Safari.
- **Toque logo depois de rolar com o dedo se perde.** Solto o dedo, a página
  segue rolando por inércia, e um toque nessa hora só para a rolagem: é assim em
  qualquer celular. O roteiro espera a página parar antes de tocar num botão.
- **Navegador lento pula bloco na rolagem corrida.** Com poucos quadros por
  segundo, um bloco passa pela tela entre um quadro e o seguinte e não entra. O
  roteiro confere de novo, tela por tela, antes de acusar a página.
- **Bloco numa lista que desliza de lado espera o gesto, e não a rolagem.** Na
  primeira rodada de 25/12/2026, quatro dos seis cartões das Reservas diretas
  ficavam para fora da tela, à direita, e o WebKit de teste os acusou como "sem
  entrar". Desde então o roteiro vai até cada bloco que espera o gesto, em
  qualquer lista que deslize, antes de contar as entradas da página, na rodada
  comum e na de tela em tela, e escreve quantos buscou assim
  (`deslizarFileiras`, em `scripts/navegadores/roteiro.cjs`). Na segunda rodada
  os seis cartões foram para uma grade, e as listas que deslizam passaram a ser
  quatro. A conta de "à vista" também mudou: vale a área do elemento na tela, e
  não só a altura, para a ponta do cartão seguinte não contar como vista.
- **O roteiro guarda uma cópia da lista de blocos do descanso** (`m.BLOCOS`, em
  `scripts/navegadores/roteiro.cjs`), para medir a animação pelo bloco dela, e
  não pelo próprio elemento. Mudou a lista no `interface/descanso.js`: mudar a
  cópia. Em 25/12/2026 as duas ganharam o desenho de cada cartão das Reservas
  diretas (`.dif__sinal`). Se a cópia ficar para trás, a animação do bloco novo
  passa a ser medida pelo próprio elemento, que é a régua mais dura: no máximo a
  ferramenta acusa à toa.
- **Abaixo de 20 quadros por segundo o carrossel anda mais devagar que o
  relógio,** de propósito: cada quadro conta no máximo 0,05 s
  (`interface/vitrine.js`). O roteiro baixa o piso da conferência na mesma
  proporção.
- **As fotos do roteiro mostram cada passo e a primeira tela de cada seção.** O
  que fica abaixo (os depoimentos, o rodapé) só aparece com `--telas`. No
  celular, o que espera o gesto numa lista que desliza (o segundo e o terceiro
  depoimento, os planos que não são o Core) não aparece nem assim: para isso há
  o `scripts/celular/fileira.cjs`.
- **Movimento curto fora da tela não é falha.** A conferência das animações
  cobra o que a página promete: a animação sem fim para quando o bloco dela sai
  da tela. Um movimento com começo e fim, como a dica de dois toques da seta do
  carrossel, que tocou com o elemento ainda abaixo da tela vira nota no
  relatório ("Movimento curto que tocou com o elemento ainda fora da tela"). A
  nota depende de onde a rolagem parou: não aparecer não quer dizer que o
  movimento sempre toca à vista.
- **Foto tirada no meio de um movimento parece defeito.** O submenu a meia
  opacidade, o destaque da legenda do calendário entre dois canais e um número da
  conta um passo antes do fim já foram lidos assim. Antes de acusar, olhar a foto
  seguinte e a medida.
- **A ficha que aparece depois da seta muda de navegador para navegador.** A seta
  leva à próxima ficha alinhada a partir de onde a fileira está, e a fileira já
  andou sozinha um tanto diferente em cada um. Não é a seta que falhou.
- **Zen e LibreWolf criam atalho no menu Iniciar a cada abertura.** A ferramenta
  apaga depois de cada rodada. O que mais fica no computador está na decisão.
- **No WebKit a rolagem recua sozinha alguns pixels.** Descendo com a roda do
  mouse, a página anda de 2 a 32 px para trás quando um bloco entra na tela,
  umas vinte vezes numa descida depressa. No Firefox também, em passos de 2 a
  7 px e só descendo depressa: apareceu na página publicada, e não na versão
  desta pasta, medida uma vez. No Chrome não acontece.
  Não é a página que rola: é a âncora de rolagem do navegador (no CSS,
  `overflow-anchor`), que no WebKit segue o bloco que está entrando. Quem conta
  é `node scripts/navegadores/roda.cjs`, e a rodada de tela em tela anota a
  parada em que a página não ficou onde foi posta. As provas, e o que vale para
  o Safari de verdade, estão em
  [decisoes/navegadores.md](decisoes/navegadores.md), "A rolagem que recua
  sozinha".
- **Com `--janela`, a seta do mouse de verdade entra na foto.** A janela abre na
  tela do computador. Se a seta estiver parada em cima dela, a página realça o
  que está embaixo: um cartão, uma ficha do carrossel, uma pergunta. Aconteceu em
  quatro fotos do Firefox com janela. Antes de rodar, tirar a seta de cima de
  onde a janela abre.
- **Duas sobras da foto que não são da página.** As fotos do Firefox trazem uma
  tira branca de uns 17 px na borda direita, com e sem janela: é o lugar da
  barra de rolagem. As do Chrome como Pixel 7 repetem, na última fileira de
  pixels, o que está na primeira: a tela desse aparelho não dá um número inteiro
  de pixels na foto.
- **O nome da foto de tela em tela é o da seção que está no meio da tela,**
  como ele está escrito no HTML (o `id`), e esse nome nem sempre diz o que a
  seção mostra: as fotos chamadas `depoimento` trazem a seção do problema e os
  depoimentos, e as chamadas `resultados`, o carrossel das ferramentas.
- **Pé de tela vazio numa foto de parada não é defeito.** O bloco seguinte só
  entra depois de avançar um pouco para dentro da tela
  (`interface/revelar.js`): 6% da altura da tela mais 15% da altura dele. Até
  lá, o fim da foto fica em branco, ou em preto nas seções escuras.
- **Na versão desta pasta, o botão do controle da conta sai fora do lugar em
  algumas fotos.** É o convite: de 4 em 4 s ele desliza de R$ 1.000 até a altura
  de R$ 2.000 e volta, sem mudar o valor escrito (`interface/conta.js`). As
  cenas dos seis cartões de Reservas diretas também são pegas no meio do
  movimento: o interruptor de "Operando em 48 horas" saiu desligado nas três
  fotos porque passa mais da metade de cada volta assim (`cena-chave`, em
  `css/style.css`).

---

## 7. Rótulos de exemplo, para aprovação

Tudo o que está escrito dentro de um desenho é exemplo nosso: nomes de unidade e
de hóspede, datas, valores e percentuais. Nenhum é dado de cliente e nenhum é
resultado prometido. **O dono do projeto precisa aprovar todos** (TAREFAS 1.2).
Nas fichas de ferramentas, o inglês vai junto, porque o desenho leva o rótulo nos
dois idiomas.

### Topo: o mapa de reservas

- Barra do painel: Calendário. Legenda: Site próprio, Airbnb, Booking.
- Dias: as iniciais S, T, Q, Q, S, S, D, S, T, Q, Q, S, com os números 9 a 20.
- Unidades: Chalé 01, Chalé 02, Suíte Jardim, Cabana 01, Cabana 02, Bangalô.
- Hóspedes: Nina, Ana, Pedro, Caio, Júlia, Rafael, Carla, Marina, Davi, Lia,
  Bruno, Helena, Lucas, Igor, Sofia, Teresa, Bia, Vitor.
- Etiqueta: "Reserva direta", "Chalé 02 · 3 noites", "R$ 1.500 · sem comissão de
  OTA" (três diárias de R$ 500).

### Plataforma

- **01, gestão financeira:** barra "Financeiro" e "Tela real do sistema". A
  imagem é o print publicado pelo Aura. Ela mostra a barra "AURA powered by
  Homio" e, dentro da tela, travessões (TAREFAS 1.7). **No inglês** a barra diz
  "Finance" e "System screen, translated", e a imagem é outra: uma reprodução da
  mesma tela com os textos e os números em inglês, porque o sistema só existe em
  português (TAREFAS 1.15).
- **02, comunicação automatizada:** Mensagens automáticas; Ativas; Ana P.;
  Chalé 02 · 12 a 14 de março; Reserva confirmada, WhatsApp, Na hora da reserva;
  Lembrete de check-in, Email, 1 dia antes; Instruções de acesso, WhatsApp, No
  dia da chegada; Pesquisa pós-estadia, Email, 1 dia depois da saída; "Enviada"
  nas quatro.
- **03, housekeeping e manutenção:** Housekeeping; Hoje; Resumo de limpeza;
  4 unidades; Chalé 01, Pronto; Chalé 02, Em limpeza; Suíte Jardim, A limpar;
  Cabana 03, A limpar; Manutenção · Chalé 02; Torneira pingando; Registrado com
  foto; Aberto.
- **04, revenue management:** Tarifas; Regras ativas; Julho; Diária base R$ 400;
  Fim de semana +20%; Baixa ocupação −10%; seg, ter, qua, qui, sex, sáb, dom; os
  dias 6 a 19, com diárias de 400, 360 e 480. O texto da seção fala em
  sazonalidade, antecedência e ocupação; o desenho mostra fim de semana e baixa
  ocupação, que dá para pintar nos dias do calendário.

### Reservas diretas

- **Extranet do proprietário:** Chalé 02; Atualizado agora; 80%; Ocupação; 24 de
  30 noites; Receita, R$ 12.000; Repasse, R$ 9.600; Pago.
- **Cenas dos seis cartões:** "Airbnb", "Booking" e "Expedia" no channel manager, e
  o botão "Reservar" no site próprio. As outras cenas não têm palavras.
- **Conta da comissão:** os 15% são os do Aura, que faz a conta com R$ 500. O valor
  inicial de R$ 1.000 (R$ 850 e R$ 150) foi pedido do dono do projeto em 24/12/2026.
  A faixa do controle é nossa: de R$ 150 a R$ 4.000, de R$ 10 em R$ 10.

### Ferramentas: as doze fichas (português = inglês)

Onde não há "=", o rótulo é igual nos dois idiomas.

1. **Calendário multi-visualização:** Calendário = Calendar; Dia = Day; Semana =
   Week; Mês = Month; 12 a 18; Chalé 01 = Chalet 01; Chalé 02 = Chalet 02; Suíte
   Jardim = Garden Suite; Cabine Lago = Lake Cabin; Ana P.; Carlos M.; Júlia R.;
   Marcos T.
2. **Gestão de unidades:** Unidades = Units; Nova unidade = New unit; Suíte
   Jardim, Chalé 02 e Cabine Lago, como acima; 2 hóspedes = 2 guests;
   4 hóspedes = 4 guests; Quarto = Room; Chalé = Chalet; Cabine = Cabin.
3. **Hóspedes e histórico de estadias:** AP; Ana P.; Hóspede desde 2024 = Guest
   since 2024; 3 estadias = 3 stays; Jul 2026; Dez 2025 = Dec 2025; Mar 2024;
   3 noites = 3 nights; 2 noites = 2 nights; 4 noites = 4 nights.
4. **Produtos e serviços:** Catálogo = Catalog; Café da manhã = Breakfast,
   R$ 45; Massagem = Massage, R$ 180; Transfer, R$ 120; Agenda = Schedule; 09:00;
   14:30; Horário livre = Free slot.
5. **Gestão financeira:** Fluxo de caixa = Cash flow; Realizado = Actual;
   Previsto = Forecast; Out = Oct; Nov; Dez = Dec; Jan; Fev = Feb; Mar;
   R$ 18.400 = R$ 18,400.
6. **Housekeeping e manutenção:** Limpeza de hoje = Today's cleaning; Chalé 01,
   Chalé 02 e Chalé 03 = Chalet 03; Limpar = To clean; Limpo = Clean; Torneira
   pingando = Dripping tap; Manutenção = Maintenance.
7. **Várias propriedades em uma tela:** Propriedades = Properties; Todas (3) =
   All (3); Pousada da Serra; Chalés do Vale; Casa da Praia; Ocupação =
   Occupancy; 82%; 64%; 91%.
8. **Extranet do proprietário:** Chalé 02; Ao vivo = Live; 78%; Ocupação;
   Receita do mês = Revenue this month; R$ 12.400 = R$ 12,400; Repasse = Payout;
   R$ 9.300 = R$ 9,300.
9. **Channel manager:** Homio Stay; Sincronizado = Synced; Airbnb; Booking;
   Expedia; +40 canais = +40 channels.
10. **Site com motor de reservas:** suapousada.com.br = yourinn.com; Pousada da
    Serra; Check-in; Check-out; 12 dez = Dec 12; 15 dez = Dec 15; Reservar =
    Book now. Os dois domínios podem existir de verdade (TAREFAS 1.8).
11. **Comunicação automatizada:** Confirmação de reserva = Booking confirmation;
    Na hora da reserva = Right after booking; Lembrete de check-in = Check-in
    reminder; 1 dia antes = 1 day before; Pesquisa pós-estadia = Post-stay
    survey; 1 dia depois da saída = 1 day after check-out; Email; WhatsApp.
12. **Respostas automáticas com IA:** AP; Ana P.; WhatsApp; Que horas é o
    check-in? = What time is check-in?; A partir das 14h. Até logo! = From 2 pm.
    See you soon!; Respondido por IA = Answered by AI.

O inglês dos rótulos do topo, da Plataforma e das Reservas diretas fica no fim do
bloco de cada componente, em `scripts/site-novo/textos.cjs`. O das fichas, em
`scripts/desenhos/fichas.cjs`.

### Problema e solução, depoimentos, planos, dúvidas e agendar

Não têm rótulo de exemplo. Têm textos que não estão no site do Aura e foram
escritos para esta página, e que também esperam aprovação:

- na seção do problema, desde 24/12/2026: a legenda "No improviso" e "Com a
  Homio Stay", e o nome da ferramenta e a frase de cada uma das cinco soluções.
  As frases são as do Aura, encurtadas; a tabela com cada uma e de onde ela vem
  está em [decisoes/problema-e-solucao.md](decisoes/problema-e-solucao.md);
- a nota do nome anterior, junto dos planos: "A contratação acontece no checkout do Aura for Stay, o
  nome anterior da Homio Stay.";
- o título das ferramentas, "O que a Homio Stay põe na sua operação", e a
  etiqueta de plano de cada ficha;
- a mensagem que já vai escrita no WhatsApp: "Olá! Quero conhecer a Homio Stay.";
- o rodapé, "Homio Stay é um produto da Homio.", e os textos da página 404.

---

## 8. O que foi conferido e o que não foi

Tudo abaixo é de 23/12/2026, no Chrome 159, sem janela, menos as partes que
trazem 24/12/2026 ou 25/12/2026 no título. Os números de cada parte valem para
a página daquela rodada. Para a arte do celular que está na página hoje, vale só
a parte "A segunda rodada da arte do celular (25/12/2026)".

### Cada parte, olhando as fotos

- **Topo e mapa:** sete tamanhos de janela, de 360 por 740 a 1920 por 1080, com
  e sem movimento. Sem JavaScript em 1366 e 390 px: o mapa fica visível e parado.
  Recortes em 1200, 961, 521 e 320 px. A entrada parada em três instantes, o
  mouse nos cantos e a saída, o mapa subindo com a rolagem e as animações
  pausadas fora da tela. Os dois botões na primeira tela em 1366 por 768 e em
  390 por 844.
- **Plataforma:** fotos em seis larguras, de 360 a 1920 px. Medição em 13
  larguras, de 320 a 1366 px e no celular deitado: nada transborda e nenhum texto
  é cortado. Sem JavaScript e com "reduzir movimento", tudo visível.
- **Reservas diretas:** fotos em seis larguras. A conta em R$ 150, R$ 1.000 e
  R$ 2.000, pelo controle e pelo teclado, com os mesmos números; o alvo trocado
  no meio do caminho, sem recomeçar; a altura do cartão sem mudar. Sem
  JavaScript, alto contraste emulado e PDF de impressão.
- **Fichas:** os doze desenhos ampliados, em português e em inglês. Na página,
  em 1366, 1024, 390 e 360 px. As doze fichas pelas setas, uma a uma, em 1366 px.
  Contraste calculado: todo texto em 4,7 para 1 ou mais.
- **Depoimentos, para quem, planos, dúvidas e agendar:** fotos em seis larguras,
  com e sem movimento, e uma amostra olhada de cada seção. Sem transbordo. As
  dúvidas abrindo, fechando e invertendo. Alvos de toque de 48 px ou mais em
  360 px. A página 404 em 1366 e 390 px.

Em várias partes as fotos foram tiradas em todas as larguras e só uma amostra
foi aberta. As ferramentas abaixo cobrem as larguras todas por medida, e não por
olhar.

### As ferramentas, com a página inteira

Rodada feita antes da última arrumação dos arquivos (a folha de estilo ainda
estava dividida em partes). Os dois problemas que ela achou, as setas no papel e
as animações fora da tela, foram consertados depois: ver "A rodada final".

- **Conferência:** 50 de 50 itens na terceira rodada. As duas primeiras deram 6
  e 2 falhas, todas de medida com a máquina ocupada, acertadas no teste.
- **Varredura:** nove larguras, de 320 a 1920 px, nenhum achado. Nessa rodada
  ela ainda não tinha sido posta à prova com um defeito plantado; a ferramenta
  que faz essa prova (`scripts/conferir/plantados.cjs`) entrou depois.
- **Casos:** 14 casos, 24 medidas: 22 certas, uma nota (o peso) e um defeito, as
  setas do carrossel no papel.
- **83 larguras**, de 1920 a 280 px: nenhuma com transbordo ou texto cortado, e
  nenhum salto de tamanho de letra.
- **Peso:** 60 quadros por segundo nas nove seções e rolando, em 1440 px. Três
  animações rodando fora da tela.
- **Texto:** 1.848 palavras, nenhum travessão.

### O pacote do site

- O gerador roda e não aponta nenhum texto: pacote em dia com a página, com 29
  arquivos.
- Tipos: `tsc --noEmit`, com a configuração do site, sem erro.
- Montagem no servidor, nos dois idiomas: os elementos do português saem com os
  mesmos atributos, textos e espaços do `index.html`, e o inglês tem os mesmos
  elementos.
- Instalador, numa cópia parcial do site em pasta temporária: pôs a importação e
  a rota no `App.tsx` e a página no `scripts/rotas.js`; a segunda rodada não
  mudou nada.

### Links

Conferidos em 23/12/2026: os três endereços do checkout do Aura respondem 200;
<https://www.homio.com.br/agendar-demo> responde 200;
<https://wa.me/5527997274747> redireciona (302), que é o normal.

### O botão de idioma e a página em inglês

Conferido em 23/12/2026, no Chrome sem janela:

- **O botão:** `node scripts/idioma/provar.cjs`, 27 de 27. Os dois botões (barra e
  menu do celular) levam à página em inglês daqui e voltam; quem troca no meio
  de #plataforma, #reservas, #planos e #duvidas continua na mesma seção e no
  mesmo ponto; recarregar depois volta ao topo; funciona sem JavaScript e com a
  página aberta do disco; nenhum erro de JavaScript e nenhum arquivo sem carregar.
- **O layout em inglês:** 83 larguras, de 1920 a 280 px, sem transbordo nem texto
  cortado; varredura em nove larguras com 0 achados (contraste, toque, foco).
- **O texto:** 533 trechos trocados, nenhum sem inglês. Na página em inglês só
  sobram em português os nomes próprios dos exemplos e dos depoimentos.
- **A conferência acusa a volta do defeito:** com o botão apontado de novo para o
  site da Homio numa cópia, `conferir.cjs` falha no item "Botão de idioma"
  (defeitos `l` e `m` do `plantados.cjs`).
- **No Firefox:** o botão troca o idioma e volta, nos dois tamanhos de tela (ver
  "No Firefox", abaixo).
- **Não conferido:** Safari e celular de verdade, como o resto da página.

### A rodada final

Feita no fim de 23/12/2026, depois de a página virar um arquivo só, da limpeza do
CSS e do conserto do botão de idioma. Chrome sem janela, uma ferramenta por vez.

- **Conferência:** 52 de 52 itens. São os 50 de antes e mais dois, "Botão de
  idioma" e "Página em inglês".
- **Varredura:** nove larguras, de 320 a 1920 px, 0 achados. O Tab passa por 26
  elementos até 900 px e por 33 de 1024 px em diante.
- **Casos:** 15 casos, 25 medidas. 22 certas e duas notas: a imagem do link, que
  espera a página ter endereço, e o peso (24 arquivos, 451 KB pela rede, página
  pronta em 1,2 s no servidor local). Uma acusação, a rolagem no celular lento,
  **não vale**: havia um jogo aberto no computador (ver abaixo).
- **Impressão:** as setas do carrossel não saem mais no papel. 13 folhas, todas
  com tinta.
- **83 larguras**, de 1920 a 280 px: nenhuma com transbordo ou texto cortado, e
  nenhum salto de tamanho de letra.
- **Peso:** 60 quadros por segundo com a página parada em cada uma das nove
  seções. Nenhuma animação rodando fora da tela (eram três): o descanso passou a
  valer pelo menor bloco que contém a animação.
- **Texto:** nenhum travessão; o nome antigo só nas notas e nos depoimentos.
- **Botão de idioma:** 27 de 27 (ver acima).
- **Desenhos, página em inglês e pacote:** os três em dia com o `index.html`.

As ferramentas postas à prova (`node scripts/conferir/plantados.cjs`): quinze
defeitos plantados, um por vez, em cópias da página. Todos foram acusados, um
deles só depois de um conserto na varredura (a sombra do botão roxo contava como
marca de foco). Na cópia sem defeito, as ferramentas passam.

Medidas que rodaram mais cedo no mesmo dia, com a máquina livre, e não foram
repetidas no fim:

- **Modos de celular do Chrome** (`aparelhos.cjs`): 16 de 16, com a menor letra
  em 12 px.
- **Sonda de movimento** (`sonda3.cjs`): na entrada do topo nenhuma parte some;
  os números terminam em "+40" e "48 h"; voltar pelo navegador mantém a rolagem,
  e recarregar volta a zero; a rolagem no celular lento custou 26,5 ms por quadro
  em média, e em 1440 px, 17,3 ms.

**O que não valeu na rodada final.** Um jogo estava aberto no computador, usando
mais da metade do processador. As duas medidas de tempo saíram ruins: de 46 a
65 ms por quadro rolando no celular lento, e 39 quadros por segundo rolando em
1440 px. A versão de antes da última mudança (o descanso das animações), medida
na mesma hora, deu o mesmo: de 37 a 45 ms e 41 quadros. Ou seja, a mudança não
explica a queda. A medida limpa veio à noite, com o jogo fechado: está em "A
rodada da noite", logo abaixo.

A limpeza do CSS: `css/style.css` foi de 161 KB para 151 KB (118 regras a
menos) e `tema/tema.css` perdeu 28 variáveis sem uso. Comparada ponto a ponto
com a página de antes, em 16 situações (seis larguras, sem JavaScript, alto
contraste, celular deitado e impressão), a limpeza não mudou nenhum ponto. Só
mudou o que foi consertado de propósito: as reservas do Booking no mapa do topo,
que ganharam um verde mais claro (contraste de 7,3 para 1), e as setas no papel.

O pacote, com a página final, numa cópia descartável do site na pasta temporária:

- instalado por cima da versão anterior; `npm run tipos` sem erro;
- `npm run build`: 48 páginas prontas, 42 no mapa do site, com `/stay` e
  `/en/stay`;
- `npm run acessibilidade`: 48 páginas, nenhuma violação;
- `node scripts/site-novo/provar.cjs`: 143 conferências certas, nenhuma a rever.
  Os 1.266 elementos da landing têm, dentro do site, a mesma medida e o mesmo
  estilo da página avulsa, em cinco larguras;
- um defeito do pacote foi achado e consertado: no site, o controle da diária
  ganhava dois contornos de foco;
- nada foi enviado, nenhum ramo foi criado, e o registro de arquivos instalados
  voltou ao estado vazio. O detalhe está no [LEIA-ME do pacote](site-novo/LEIA-ME.md).

### A rodada da noite, depois da tela em inglês e dos consertos do Firefox

Feita na noite de 23/12/2026, com o jogo já fechado. Chrome sem janela, uma
ferramenta por vez, e o Firefox no fim.

- **Desenhos, página em inglês e pacote:** em dia. O pacote passou de 29 para 31
  arquivos: os dois novos são a tela do financeiro em inglês.
- **Conferência:** 52 de 52.
- **Varredura:** nove larguras, 0 achados, em português e em inglês.
- **83 larguras:** nenhum transbordo e nenhum salto de letra, nos dois idiomas.
- **Casos:** 25 medidas, 22 certas, as mesmas duas notas (a imagem do link e o
  peso: 24 arquivos, 451 KB, página pronta em meio segundo) e uma acusação, a
  rolagem no celular lento, explicada abaixo.
- **Botão de idioma:** 27 de 27. **Firefox:** 70 de 70.
- **A tela em inglês:** fotografada na página em inglês em 1366 e em 390 px. A
  barra diz "Finance" e "System screen, translated", e nada dentro da imagem
  está em português. No celular o recorte que esconde o menu da tela continua
  valendo.
- **O pacote**, instalado por cima na cópia descartável do site: `npm run tipos`
  sem erro; `npm run build` com 48 páginas e 42 no mapa do site;
  `npm run acessibilidade` sem violação; `node scripts/site-novo/provar.cjs` com
  143 conferências certas e nenhuma a rever. A `/stay` montada pede a tela em
  português e a `/en/stay`, a tela em inglês. Nada foi enviado, nenhum ramo foi
  criado, e o registro de instalação voltou a ficar vazio.

**As medidas de tempo, agora com o computador livre** (fecha a dúvida da rodada
final):

- **Rolando em 1440 px:** 60 quadros por segundo (com o jogo aberto tinham sido
  39). Parada, 60 em todas as nove seções, e nenhuma animação fora da tela.
- **Rolando no celular lento** (390 px, processador quatro vezes mais lento):
  a versão de antes da mudança do descanso e a de agora, medidas três vezes cada,
  alternadas, deram o mesmo: de 27 a 30 ms por quadro em média, com 16 a 28
  quadros acima de 50 ms na antiga e 19 a 22 na atual, em cerca de 200. A página
  não ficou mais pesada.
- **O que sobra:** essa medida fica na beira do critério do `casos.cjs`, que
  acusa quando mais de 10% dos quadros passam de 50 ms. À tarde ela passava (14 a
  17 quadros longos em 220 a 237); à noite, com o Firefox do dono do projeto
  aberto e o OneDrive sincronizando, as duas versões ficaram em volta do limite.
  Não é defeito novo, mas a rolagem no celular lento tem pouca folga
  (TAREFAS 0.6).

### A rodada de 24/12/2026, depois da seção do problema refeita

Feita na manhã de 24/12/2026, depois de a seção "O problema" passar a mostrar um
problema e uma solução por vez
([decisão](decisoes/problema-e-solucao.md)). Chrome sem janela, e o Firefox sem
janela. As ferramentas rodaram com o Node portátil da pasta temporária, porque o
Node continua sem instalar (TAREFAS 1.11).

- **A seção, olhando as fotos:** em 1920, 1366, 1024, 768, 390, 320 e 300 px, no
  celular deitado (844 por 390) e em inglês em 1366 px. No computador a situação
  fica à esquerda, o número no meio e a solução à direita; do tablet para baixo o
  número vai para a esquerda e a solução fica embaixo da situação.
- **Desenhos, página em inglês e pacote:** em dia. A página em inglês tem 556
  textos. O pacote continua com 31 arquivos, e três mudaram.
- **Texto:** 1.959 palavras na página, 386 na seção. Nenhum travessão; o nome
  antigo só nas notas e nos depoimentos.
- **Conferência:** 52 de 52, com a página final. O item "Problema e depoimentos"
  agora exige os cinco pares completos e à vista, a situação ao lado da solução
  no computador e em cima dela no celular, o fecho, os três depoimentos e a nota.
- **Varredura:** nove larguras, 0 achados, em português (com a página final) e
  em inglês.
- **83 larguras:** nenhum transbordo e nenhum salto de letra, nos dois idiomas,
  **depois de um conserto**. A primeira rodada acusou transbordo em 300 e em
  280 px: a legenda "No improviso / Com a Homio Stay" não cabia numa linha. Em
  telas de até 380 px ela passou a quebrar em duas.
- **Casos:** 25 medidas de 15 casos, nenhum defeito e as duas notas de sempre (a
  imagem do link e o peso: 24 arquivos, 458 KB, página pronta em 0,6 s). A
  rolagem no celular lento passou nas duas vezes em que rodou: 29 ms por quadro
  em média, com 18 quadros acima de 50 ms em 208, e depois 28 ms, com 13 em 217.
  A impressão saiu em 14 folhas, todas com tinta. Na véspera eram 13; a causa
  provável é a seção do problema, que ganhou conteúdo, mas isso não foi medido.
- **Peso:** 60 quadros por segundo em 1440 px, parada em cada uma das nove
  seções e rolando. Nenhuma animação rodando fora da tela.
- **Firefox:** 70 de 70.
- **O pacote**, instalado por cima na cópia descartável do site: tipos sem erro,
  48 páginas montadas e 42 no mapa do site, acessibilidade sem violação, e
  `node scripts/site-novo/provar.cjs` com 143 conferências certas e nenhuma a
  rever. O detalhe, e o que mudou na forma de rodar, está no
  [LEIA-ME do pacote](site-novo/LEIA-ME.md). Nada foi enviado, nenhum ramo foi
  criado, e o registro de instalação voltou a ficar vazio.

**As ferramentas postas à prova.** O `plantados.cjs` ganhou o décimo sexto
defeito, o `n`: um problema sem a solução dele.

- A primeira rodada inteira deu 24 provas, 23 como deviam. A que não deu foi a
  do defeito novo: na primeira versão ele escondia o cartão da solução pelo CSS,
  e a prova roda a conferência no modo de leitura, que não abre a página para
  olhar.
- O conserto foi nas duas pontas. O item "Estrutura", que faz parte do modo de
  leitura, passou a exigir os cinco pares completos no HTML (a situação, o nome
  da ferramenta e a frase). E o defeito passou a tirar a frase da solução do
  terceiro par.
- Repetida a rodada inteira, com o código final: 24 provas, todas como deviam.
  Os dezesseis defeitos foram acusados, e na cópia sem defeito as ferramentas
  passam.
- O cartão escondido pelo CSS foi provado à parte, com a conferência completa
  numa cópia: o item "Problema e depoimentos" falhou no computador e no celular,
  com "4 de 5 pares completos", e os outros 50 itens passaram. Essa prova rodou
  duas vezes. Na primeira falhou também o carrossel das ferramentas, que é
  medida de tempo ("4 de 5 fichas à vista montadas"); repetida sozinha, o
  carrossel passou, e na página de verdade ele passou nas duas rodadas do dia.

**Tudo com o código final.** O último conserto do dia no CSS foi o da legenda.
Conferência, varredura, 83 larguras, casos, peso e Firefox rodaram, ou foram
repetidos, depois dele. Os números acima são os da última vez de cada um.

**Não rodado neste dia:** `scripts/idioma/provar.cjs` (o cabeçalho, o botão de
idioma e o `interface/chegada.js` não mudaram), `aparelhos.cjs` e
`provar-instalador.cjs`.

**À tarde, duas frases saíram,** a pedido do dono do projeto: a linha do preço no
topo e a nota do nome anterior abaixo dos depoimentos. Depois disso: conferência
52 de 52, varredura sem achado, 83 larguras sem transbordo e sem salto de letra,
casos sem defeito, e página em inglês e pacote em dia. Não foram repetidos:
Firefox, peso, a rodada inteira dos defeitos plantados e a prova do pacote na
cópia do site.

### A rodada das cenas e da conta em R$ 1.000 (24/12/2026)

Feita no fim da tarde, depois das cenas dos seis cartões, do título "Gerir no
improviso cansa." e da conta que começa em R$ 1.000. Chrome sem janela.

- **Conferência:** 50 de 50. Eram 52: saíram os dois itens dos números que contavam.
- **Varredura:** nove larguras. Achou o "R$ 1.000" 4 px maior que a coluna em 900 px;
  corrigido, e as cinco larguras de 860 px em diante foram repetidas, sem achado.
- **83 larguras:** nenhum transbordo nem texto cortado.
- **Casos:** 23 medidas, nenhum defeito e as mesmas duas notas.
- **Botão de idioma:** 27 de 27. **Firefox:** 78 de 78, antes dos dois últimos
  retoques (a coluna de 900 px e as cenas paradas com "reduzir movimento").
- **Peso:** de 58 a 60 quadros por segundo com a página parada em cada seção, e 54
  rolando. Na Plataforma a ferramenta conta 42 animações fora da tela: é o calendário
  do topo, ainda dentro da folga de 50 px. Um pouco mais abaixo ele para.
- **Pacote, numa cópia descartável do site:** tipos, build e 48 páginas prontas. A prova
  inteira só acusou o caso `igual`, por comparar peças em movimento em instantes
  diferentes. O teste foi ajustado e esse caso, repetido: 49 certas, nenhuma a rever.
  O `npm run build` falhou neste Node portátil, sem mensagem; os três passos dele
  rodaram um a um. Nada foi enviado ao site, e o `instalados.json` voltou ao estado vazio.
- **Não rodados:** `aparelhos.cjs`, `plantados.cjs`, `provar-instalador.cjs` e, no site,
  `npm run acessibilidade`.

### A primeira rodada da arte do celular e do tablet (25/12/2026)

Feita no fim da tarde, com a primeira arte, que o dono do projeto rejeitou em seguida.
**Os números desta parte são dela.** A arte do celular foi refeita à noite, e as
ferramentas de conferência mudaram junto: para a página de hoje vale a parte seguinte. A
arte do tablet é a mesma daqui. Chrome sem janela, a não ser onde a linha diz outro
navegador. O detalhe, com a régua de avaliação respondida pergunta por pergunta, está em
[decisoes/celular.md](decisoes/celular.md), "Como foi conferido".

- **Conferência:** 50 de 50. No celular, os seis cartões das Reservas diretas cabem
  inteiros na tela ao deslizar a fileira, e a ponta do segundo fica à vista.
- **Varredura:** nove larguras, de 320 a 1920 px, sem achado.
- **83 larguras:** nenhum transbordo nem texto cortado, e nenhum salto de letra. A frente
  da Plataforma passa de 3 para 2 colunas em 960 px e de 2 para 1 em 640 px.
- **Firefox:** 78 de 78, nos dois idiomas.
- **Casos:** 23 medidas, com as mesmas duas notas. O caso da rolagem num celular lento
  acusou defeito rodando junto com outras duas provas (29 quadros lentos em 168).
  Repetido sozinho, passou (16 em 213). O código não foi mexido por isso (TAREFAS 0.6).
- **Peso:** de 59 a 60 quadros por segundo com a página parada em cada seção, na largura
  de celular e com o processador quatro vezes mais lento. Na Plataforma a ferramenta
  conta 43 animações fora da tela: é o calendário do topo, dentro da folga de 50 px.
- **Defeitos plantados:** 25 provas, todas como deviam, com a prova nova `o` (a fileira
  sem poder deslizar).
- **Chrome como iPhone 12 Pro,** pela ferramenta dos navegadores: 48 de 48, de 50 a 60
  quadros por segundo em cada momento.
- **WebKit de teste, como iPhone 12 Pro e como iPad Mini,** de tela em tela: 8 de 8 em
  cada um, depois de a ferramenta aprender a deslizar a fileira antes de contar as
  entradas da página. A prova dela, `scripts/navegadores/plantado.cjs`, foi repetida: as
  duas ferramentas acusaram a rolagem que recua.
- **O foco do teclado no controle da diária,** achado e consertado no fim da rodada.
  Voltando com Shift+Tab, o controle recebia o foco inteiro atrás do cabeçalho fixo: a
  regra do `css/style.css` que segura abaixo do cabeçalho quem recebe o foco valia para
  link, botão e pergunta, e ele tinha ficado de fora. Medido no Chrome em 1366, 768 e
  390 px, antes e depois: parava de 0 a 44 px do alto da tela, e passou a parar a 100 px.
  A medida foi feita por um comando avulso: nenhuma ferramenta da pasta confere isso
  ainda (TAREFAS 2.7).
- **Depois desse conserto,** repetidos: página em inglês em dia, conferência com 50 de
  50, pacote refeito (31 arquivos, mudou o `estilo.css`), os casos de teclado
  (`menu-teclado`, `duvida-teclado` e `conta-teclado`), sem defeito, e o Firefox, com 78
  de 78. A varredura, as 83 larguras, o peso, os defeitos plantados e a medição como
  celular são de antes dele: a mudança só diz onde a rolagem para quando o controle
  recebe o foco.
- **Não rodados:** a prova do pacote na cópia do site (`site-novo/provar.cjs`),
  `aparelhos.cjs`, `provar-instalador.cjs`, o botão de idioma (`idioma/provar.cjs`: o
  cabeçalho e o botão não foram mexidos) e, no site, `npm run acessibilidade`.

### A segunda rodada da arte do celular (25/12/2026)

Feita à noite, com a arte do celular refeita (até 640 px de largura). O que mudou na
página desde a primeira rodada: o bloco do celular do `celular/celular.css`; o arquivo
novo `interface/celular.js`, com a linha do `index.html` que o carrega; a regra do
`interface/interface.css` que esconde as abas, os pontos e o atalho fora do celular; e um
bloco a mais na lista do `interface/descanso.js` (`.dif__sinal`), para o desenho de cada
cartão das Reservas diretas parar quando ele mesmo sai da tela. Nenhum texto mudou. O
porquê está em [decisoes/celular.md](decisoes/celular.md).

O que mudou nas ferramentas, para elas enxergarem a arte nova: a conferência geral
percorre as quatro listas que deslizam, cartão por cartão, e olha o pé de cada cartão; a
sonda das larguras não acusa o cartão que espera o gesto; o Firefox ganhou o passo 6, só
do celular; a ferramenta dos navegadores conta "à vista" pela área; e os defeitos
plantados passaram de 25 para 29 provas, com quatro defeitos das listas (`o`, que mudou,
e `o2`, `o3` e `o4`, novos). Entraram quatro ferramentas em `scripts/celular/`:
`fileira.cjs`, `medir.cjs`, `regras.cjs` e `animacoes.cjs` (seção 4).

**Durante o desenho,** a arte foi olhada em foto e medida, com as ferramentas de
`scripts/celular/`. Isto não é a rodada de conferência: é o que se viu enquanto a arte
era feita, em versões que ainda mudaram depois.

- **Pranchas da página inteira** (`prancha.cjs`), em 390 por 844: 13 telas, contra 21 da
  primeira arte. A página tinha 9.377 px de altura na primeira foto e perto disso nas
  seguintes, contra cerca de 15.000 px. Em 360 por 780: 15 telas.
- **As quatro listas que deslizam, cartão por cartão** (`fileira.cjs`), em 390 px: quatro
  frentes, cinco situações, três depoimentos e três planos, com a aba ou o ponto do
  próprio cartão marcado em cada parada. As frentes, também em 320 e em 430 px.
- **Medidas avulsas** (`medir.cjs`), em oito larguras, de 320 a 540 px. Os dois botões do
  topo, em nove larguras, até 640 px: lado a lado, cada um numa linha, de 360 px para
  cima, e um embaixo do outro em 320 e em 344 px.
- **A lista dos planos com a altura do plano da vez,** em 390 px: 533 px no Start, 457 px
  no Core e 535 px no Max. Antes, os três tinham a altura do maior, e o Core ficava com
  uns 80 px de vazio no pé. A página passou de 9.334 para 9.255 px de altura.
- **A parte marcada no plano errado.** Depois de alargar e estreitar a janela, a parte
  marcada no alto dos planos podia não ser a do plano à vista. O `interface/celular.js`
  media as paradas da lista pela caixa do cartão na tela, que o `interface/adaptacao.js`
  desloca enquanto a janela muda de tamanho. Passou a medir pelo lugar no layout (seção 6,
  "Do celular e do tablet").
- **As animações que rodam fora da tela,** na largura de celular. Com a página parada na
  seção seguinte às Reservas diretas, eram 15. Depois que o desenho de cada cartão virou
  um bloco próprio do descanso, nenhuma. Parada na Plataforma, em 390 px, a ferramenta do
  peso conta cerca de 38 rodando e 35 fora da tela: é o calendário do topo, atrás do
  cabeçalho fixo, e não a arte nova. Uma cópia da página do commit de 24/12/2026 deu 43 e
  40 (TAREFAS 2.9).
- **A página em inglês** foi refeita com os mesmos 562 textos da primeira rodada, e o
  **pacote do site** passou a ter 32 arquivos: o que entrou é o `interface/celular.js`.

**A rodada de conferência, com a arte pronta:**

Feita em 25/12/2026, das 21h03 às 21h23, com a página como ela foi gravada, uma
ferramenta por vez, no Chrome sem janela, a não ser onde se diz outro navegador.
Depois dela nenhum arquivo da página mudou.

- **Página em inglês** (`node scripts/idioma/ingles.cjs`): já estava em dia, com
  562 textos. **Pacote do site** (`node scripts/site-novo/gerar.cjs`): 32 arquivos,
  dos quais mudaram três, o `estilo.css`, o `interface/celular.js` e o
  `interface/descanso.js`.
- **Conferência geral** (`node scripts/conferir/conferir.cjs`): 50 de 50 itens. No
  celular, as quatro frentes, as cinco situações do problema e os três depoimentos
  passam inteiros pela tela, nenhum com o pé cortado. Nos planos, a altura da lista
  acompanha o plano da vez (533, 457 e 535 px), sem pé vazio. Os seis cartões das
  Reservas diretas ficam dois por linha: com três deles na tela, quatro cenas andam,
  e nenhuma com a seção longe. O menu, o "reduzir movimento" e a página sem
  JavaScript também passaram.
- **Casos** (`node scripts/varrer/casos.cjs`): nenhum defeito e duas notas, em 23
  medidas de 14 casos. As notas são a prévia do link, que continua pendente
  (TAREFAS 2.2), e o peso da página: 27 arquivos e 529 KB, dos quais 39 KB são do
  `celular.css`. A rolagem em 390 px, com o processador quatro vezes mais lento, deu
  26 ms por quadro em média, com 9 quadros acima de 50 ms.
- **Peso das animações** (`node scripts/sonda/peso.cjs 390 4`, a largura de celular
  com o processador quatro vezes mais lento): nenhuma animação rodando fora da tela,
  em nenhuma parada. De 58 a 60 quadros por segundo com a página parada em cada
  seção, e 45 rolando. Nesta rodada, parada na Plataforma, a ferramenta contou 3
  animações, nenhuma fora da tela. Em outras medidas do mesmo dia tinha contado
  cerca de 38, com 35 fora: é o calendário do topo, atrás do cabeçalho fixo, e a
  conta muda de uma amostra para outra (TAREFAS 2.9). Em 1440 px
  (`node scripts/sonda/peso.cjs`): 60 quadros por segundo, e na Plataforma 38
  rodando e 36 fora da tela, que são esse mesmo calendário.
- **Varredura** (`node scripts/varrer/varrer.cjs`): limpa nas nove larguras, de 320
  a 1920 px. **Sonda das larguras** (`node scripts/sonda/sonda3.cjs larguras`): 83
  larguras, nenhuma com transbordo ou texto cortado, e nenhum salto de letra.
- **Botão de idioma** (`node scripts/idioma/provar.cjs`): 27 de 27.
- **Defeitos plantados** (`node scripts/conferir/plantados.cjs`): 29 provas, todas
  como deviam, com as quatro do celular (`o`, `o2`, `o3` e `o4`).
- **Firefox 162 sem janela** (`node scripts/firefox/firefox.cjs`), em três rodadas.
  Na primeira, às 21h15, todas as conferências deram certo, nos dois idiomas, em
  1366 e em 390 px, e a ferramenta parou na etapa das fotos, com um erro ao abrir
  uma página nova (`DiscardedBrowsingContextError`). O erro é do Firefox com o
  programa que o comanda, e não da página. Na segunda, às 21h24, com o computador
  ocupado por outros programas, as fotos saíram e 83 de 84 conferências deram certo.
  A que falhou, no português em 390 px: 700 ms depois de a lista dos depoimentos ir
  ao último cartão, o ponto aceso ainda era o primeiro. No inglês, na mesma rodada,
  passou. Na terceira, às 22h48, só o português e sem as fotos: 41 de 41. Fica como
  falha de medida com a máquina ocupada, e não da página. A explicação provável: a
  ferramenta espera 700 ms pelo relógio, e com o processador disputado o navegador
  pode não ter desenhado o quadro seguinte nesse tempo.
- **Chrome imitando aparelhos** (`node scripts/navegadores/navegadores.cjs chrome`),
  das 21h29 às 22h45, com o computador ocupado por outros programas, que usavam de
  50% a 100% do processador. Como iPhone 12 Pro, 49 de 49 conferências. Como Galaxy
  Z Fold 5 fechado, de 344 px de largura, 49 de 49. Como iPad Mini, 48 de 48. Com
  "reduzir movimento" ligado, 7 de 7. Nos dois celulares passou a conferência nova
  da lista dos planos: nenhum cartão com o pé cortado nem vazio (533, 457 e 535 px
  no iPhone; 531, 511 e 608 px no Fold). Como computador, 48 de 50: os dois passos
  que não chegaram ao fim, as fotos de cada seção e o botão de idioma, pararam
  porque a ferramenta perdeu a página ("Attempted to use detached Frame"), e não
  por conferência errada. O botão de idioma tinha passado na ferramenta dele, acima.
  A medição como computador, sozinha, levou cerca de uma hora. **Os quadros por
  segundo desta medição não valem:** todos os aparelhos foram medidos com a máquina
  ocupada.

**O que já se sabe que ficou de fora desta rodada:**

- **A arte nova no WebKit, que é o motor do Safari, e no Firefox imitando celular.**
  A medição (`navegadores.cjs webkit` e `firefox`) começou às 22h45 e foi
  interrompida: com o computador ocupado a medida não vale, e ela levaria mais de uma
  hora. O WebKit só viu a primeira arte, à tarde. Também não rodou a prova da
  ferramenta dos navegadores (`node scripts/navegadores/plantado.cjs`), que planta um
  recuo na rolagem e vê se a ferramenta acusa. O roteiro da ferramenta foi mexido
  depois da última vez em que a prova rodou: ganhou a conferência da lista dos planos
  e a lista nova de blocos do descanso. A conferência nova rodou e passou no Chrome,
  como se lê acima. Falta repetir a prova (TAREFAS 0.10).
- **A prova do pacote numa cópia do site da Homio** (`scripts/site-novo/provar.cjs`). Ela
  precisa de uma cópia do site com as dependências instaladas, e não rodou com a arte do
  celular em nenhuma das duas rodadas. A ferramenta foi adaptada num ponto às listas que
  deslizam, e o resto nunca foi visto rodando (TAREFAS 2.8).
- **Safari, celular e tablet de verdade.** Não há ferramenta aqui (TAREFAS 0.9).
- **O Firefox com a janela aberta.** A ferramenta só o vê sem janela.
- **Uma leitura independente da arte nova,** como a que a primeira arte teve. A régua foi
  revista só por quem fez e documentou a arte ([decisoes/celular.md](decisoes/celular.md),
  "A régua, de novo").

### No Firefox

Conferido em 23/12/2026 com `node scripts/firefox/firefox.cjs`, que abre o
Firefox 162 sem janela, em 1366 e em 390 px, em português e em inglês.

- **Depois dos consertos: 70 de 70 conferências certas.** Nenhum erro de
  JavaScript, nenhum transbordo, as duas famílias de letra carregadas, o mapa do
  topo em 3D, a conta da comissão ("R$ 1.500" no português, "R$ 1,500" no
  inglês), as dúvidas abrindo e fechando, o carrossel, os planos e o botão de
  idioma, ida e volta.
- **O controle deslizante da conta**, que tinha sido escrito para o Firefox sem
  navegador para ver, ficou igual ao do Chrome.
- **O que o Firefox tem e o que não tem:** `subgrid`, `color-mix` e
  `text-wrap: balance` funcionam. `text-wrap: pretty` não existe nele, e a
  página não depende disso: só muda onde algumas linhas quebram.
- **Um defeito só do Firefox, consertado.** Em telas estreitas o grifo dos
  títulos (a parte em itálico) se partia em duas linhas. A causa: a linha do
  grifo era mais alta que as outras, e o Firefox desiste de equilibrar o título
  quando as linhas têm alturas diferentes. O grifo deixou de contar na altura da
  linha (`.grifo`, em `css/style.css`). Varrido de 320 a 620 px, de 10 em 10, nos
  dois idiomas: nenhum grifo partido. No Chrome o título ficou como estava.
- **Três defeitos que a rodada no Firefox achou e que valiam para os dois
  navegadores,** consertados: as marcas da régua da conta da comissão sumiam em
  algumas larguras (viraram três riscos de 1 px, um por fundo); a pergunta em
  inglês sobre fidelidade quebrava em "lock-" e "in period?" (ganhou um hífen
  que não quebra); e o rótulo "+ New unit" de um desenho encostava na borda.
- **O que a ferramenta não vê:** ela comanda o Firefox sem janela. O Firefox com
  a janela aberta foi medido em 24/12/2026, por outra ferramenta (a parte
  seguinte). O Firefox aberto por uma pessoa, com as extensões dela, e o Firefox
  do Android não foram vistos (TAREFAS 0.1).

### Em nove navegadores, com a página publicada (24/12/2026)

Medido em 24/12/2026 com
`node scripts/navegadores/navegadores.cjs --site https://homiostay.vercel.app/`,
um navegador por vez, sem janela. A página publicada era a do commit `2969739`.
Cada navegador abriu a página como computador (1366 por 768) e como três
celulares (iPhone 14 Pro Max, Pixel 7 e Samsung Galaxy S8+), fez o mesmo roteiro
e passou por uma rodada com "reduzir movimento". O que cada número vale, e por
quê, está em [decisoes/navegadores.md](decisoes/navegadores.md).

**Nenhuma conferência falhou.** Conferências certas, de quantas foram feitas
(são 52 com mouse, 49 com toque e 48 onde a automação não rola a página com o
dedo):

| Navegador | Computador | iPhone 14 Pro Max | Pixel 7 | Galaxy S8+ | Reduzir movimento |
| --- | --- | --- | --- | --- | --- |
| Chrome 159 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Edge 159 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Brave 1.101 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Opera 142 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Vivaldi 8.3 | 52 de 52 | 49 de 49 | 49 de 49 | 49 de 49 | 7 de 7 |
| Firefox 162 | 52 de 52 | 48 de 48 | 48 de 48 | 48 de 48 | 7 de 7 |
| LibreWolf 162 | 52 de 52 | 52 de 52 | 52 de 52 | 52 de 52 | o navegador esconde o pedido |
| Zen 1.28b | 52 de 52 | 48 de 48 | 48 de 48 | 48 de 48 | 7 de 7 |
| WebKit 27.2, o motor do Safari | 52 de 52 | 48 de 48 | 48 de 48 | 48 de 48 | 7 de 7 |

Quadros por segundo rolando a página inteira e, entre parênteses, a menor medida
do roteiro. O teto é 60, o da tela deste computador:

| Navegador | Computador | iPhone 14 Pro Max | Pixel 7 | Galaxy S8+ |
| --- | --- | --- | --- | --- |
| Chrome 159 | 60 (52) | 60 (47) | 60 (50) | 60 (50) |
| Edge 159 | 60 (47) | 60 (37) | 60 (46) | 59 (49) |
| Brave 1.101 | 60 (49) | 60 (44) | 60 (43) | 60 (47) |
| Opera 142 | 60 (49) | 60 (52) | 60 (52) | 60 (54) |
| Vivaldi 8.3 | 60 (51) | 60 (46) | 60 (43) | 60 (49) |
| Firefox 162 | 47 (17), sem janela | 59 (53) | 59 (54) | 59 (55) |
| LibreWolf 162 | 60 (51) | 58 (57) | 57 (53) | 60 (56) |
| Zen 1.28b | 49 (18), sem janela | 57 (53) | 59 (46) | 59 (53) |
| WebKit 27.2, o motor do Safari | 22 (15) | 7 (4) | 8 (6) | 5 (4) |

Como ler:

- **Chrome, Edge, Brave, Opera e Vivaldi** rolam a página a 59 ou 60 quadros por
  segundo em todos os aparelhos e, com o dedo, a 58 ou 59. A menor medida de cada
  aparelho fica entre 37 e 54, e é quase sempre a entrada do topo, nos quatro
  primeiros segundos, com a página ainda carregando.
- **Firefox e Zen** rolam de 57 a 59 nos três celulares. No computador, sem
  janela, desenham devagar: é do navegador sem janela, e não da página. A tabela
  seguinte traz a mesma medida com a janela aberta.
- **LibreWolf:** os números dele dizem que a página não trava, e não mais que
  isso, porque o relógio que ele entrega à página anda aos saltos. Ele esconde o
  pedido de "reduzir movimento", e por isso essa rodada não tem o que conferir.
- **WebKit:** os quadros por segundo não valem como os do Safari, porque a
  versão para Windows desenha tudo pelo processador. O que vale nele são as
  conferências: o motor do Safari entende a página.

Com a janela aberta (`--janela`), para tirar a dúvida do Firefox:

| Navegador | Aparelho | Conferências | Rolando | Menor medida |
| --- | --- | --- | --- | --- |
| Chrome 159 | Computador | 52 de 52 | 60 | 52 |
| Chrome 159 | Pixel 7 | 49 de 49 | 60 | 46 |
| Firefox 162 | Computador | 52 de 52 | 60 | 54 |
| Zen 1.28b | Computador | 52 de 52 | 59 | 49 |

O calendário com o mouse e o carrossel, que sem janela ficavam entre 17 e 36 no
Firefox e no Zen, fizeram 60 com ela.

- **O que cada rodada confere:** a página respondeu e o sistema de interface
  ligou; a largura; as nove seções; as duas famílias de letra; nenhum grifo
  partido; o rodízio dos três canais do calendário; as 66 entradas; a rolagem,
  também com o dedo onde há toque; o botão dos planos e o foco; o voltar ao
  topo; o calendário com o mouse; a conta da comissão pelo teclado e arrastando;
  as dúvidas; o carrossel sozinho, pela seta e arrastado; o menu ou o submenu;
  os três planos e os botões deles, que apontam para o checkout do Aura; o
  cartão de agendar, com a agenda da Homio e o WhatsApp; o botão de idioma, ida
  e volta na mesma seção; nenhum erro de JavaScript, nenhum arquivo sem carregar
  e nenhuma animação rodando fora da tela.
- **As saídas** (`node scripts/navegadores/saidas.cjs --site ...`): as 24
  responderam. São 22 endereços pedidos, todos com resposta 200 (o site da Homio
  em português e em inglês, o aplicativo, os três checkouts do Aura e a agenda),
  e os 2 do WhatsApp, conferidos só pela forma.
- **A versão desta pasta,** com as mudanças do fim da tarde, que ainda não estão
  publicadas: Chrome, Firefox e WebKit. No computador, 51 de 51 nos três. No
  Pixel 7, 48 de 48 no Chrome e 47 de 47 no Firefox e no WebKit. É uma
  conferência a menos que na publicada, porque os dois números que contavam
  saíram da página. Com "reduzir movimento", 7 de 7 nos três. Os quadros por
  segundo ficaram como os da publicada.
- **As fotos de cada passo:** dez leituras, uma por navegador e uma da versão
  desta pasta, comparando cada foto com a do Chrome. Nenhum defeito, e nada que
  seja próprio de um navegador.
- **A página inteira, tela por tela** (`--telas`): Chrome, Firefox e WebKit
  desceram a página do topo ao rodapé, parando de tela em tela: 21 paradas no
  computador e 21 como Pixel 7 (22 na versão desta pasta, que é mais comprida).
  Em cada parada a ferramenta confere que o que está à vista terminou de entrar
  e que a página não passa da largura da tela. No fim, que as 66 entradas
  aconteceram, sem erro de JavaScript e sem animação rodando fora da tela. Deu
  8 de 8 conferências nos seis casos da página publicada, nos seis da versão
  desta pasta e no Firefox com a janela aberta. Na página publicada, o Chrome
  fez 59 ou 60 quadros por segundo com a tela parada, em todas as paradas, e de
  50 a 60 logo depois de chegar a cada uma. O Firefox com a janela aberta fez
  de 53 a 60, fora um tranco de 25 ao chegar a uma tela dos depoimentos, com um
  quadro de 600 ms, que não apareceu nas outras quatro passagens do Firefox
  pela mesma tela (de 54 a 60). Os trechos pesados de desenhar são o
  carrossel das ferramentas e o cartão de agendar: é neles que o Firefox sem
  janela cai para algo entre 21 e 26.
- **As fotos de tela em tela, lidas uma a uma:** sete leituras, 276 fotos, cada
  navegador comparado com o Chrome na mesma parada. No tamanho de computador,
  nenhum defeito: na página publicada (Chrome, Firefox sem janela e com janela,
  WebKit) e na versão desta pasta (Chrome, Firefox e WebKit). Como Pixel 7, um
  defeito leve, só no WebKit e nas duas versões: o preço do channel manager se
  parte entre "R$" e "97" (está na lista de acabamento, abaixo). O que mudou na
  versão desta pasta aparece certo nos três motores: as seis cenas cabem nos
  cartões, o título "Gerir no improviso cansa." fica numa linha, no computador
  e no celular, e a conta fecha (R$ 1.000 de diária, R$ 150 para a OTA, R$ 850
  para o dono). Foto não mostra movimento, clique, teclado nem toque: isso é da
  rodada das conferências.
- **A roda do mouse** (`node scripts/navegadores/roda.cjs`): Chrome, Firefox e
  WebKit desceram a página no tamanho de computador, devagar e depressa, e a
  ferramenta contou cada passo para trás que ninguém pediu. A página publicada
  foi medida duas vezes, e a versão desta pasta, uma. O WebKit e o Firefox
  recuam, e quem move é a âncora de rolagem do navegador, e não a página. A
  ferramenta mede a posição da rolagem, e não o que o olho vê: no WebKit a foto
  do fim da página mostra o rodapé fora do lugar, e no Firefox ninguém conferiu
  se dá para perceber. A página não foi mexida (TAREFAS 2.3). O Safari que já
  chegou aos aparelhos pode ainda não ter esse recurso: a história está em
  [decisoes/navegadores.md](decisoes/navegadores.md), "A rolagem que recua
  sozinha".
  - **Chrome:** nenhum recuo, nas três medidas.
  - **WebKit:** recua em todas as descidas depressa. Na publicada, 20 recuos de
    2 a 16 px e, na segunda medida, 19 de 2 a 17 px. Na versão desta pasta, 21
    recuos de 2 a 32 px. Devagar, um ou dois recuos de 2 px.
  - **Firefox:** recua só descendo depressa. Na página publicada, nas três
    medidas: 9 recuos de 2 a 7 px, depois 7 de 2 a 6 px e, com a janela aberta,
    8 de 2 a 3 px. Na versão desta pasta, medida uma vez, nenhum.
  - **Os controles:** numa página em branco, nenhum recuo nos três motores. Com
    a âncora de rolagem do navegador desligada na página aberta, nenhum no
    WebKit nem no Firefox. Com ela desligada só nos blocos que entram na tela,
    também nenhum nos dois (no Firefox, numa medida). E com um recuo de 40 px
    plantado numa cópia da página, a roda do mouse e a rodada de tela em tela
    acusaram (`node scripts/navegadores/plantado.cjs`).
- **Pontos de acabamento da página,** para o dono do projeto olhar (TAREFAS
  0.8). São iguais em todos os navegadores, menos onde o item cita um motor:
  - No celular, o calendário do topo corta reservas na borda direita. As que têm
    nome leem como um calendário que continua para o lado. Sobram pedaços sem
    nome: três de cerca de 13 px e um de cerca de 40 px no iPhone e no Pixel 7,
    um de cada no Galaxy.
  - A tela real do financeiro mostra os totais em "R$ 0,00" com barras no
    gráfico, "AURA" na barra lateral e um travessão dentro da imagem (TAREFAS 1.6
    e 1.7).
  - Em inglês, o botão do primeiro plano diz "Start with Start".
  - Os títulos "O que a Homio Stay põe na sua operação" e "Dúvidas antes de
    começar" não têm ponto final, e os outros seis têm. O das dúvidas é maior que
    os outros e não tem a tarja em cima.
  - No celular: "Homio" e "Stay" caem em linhas diferentes no subtítulo das
    reservas diretas; "STAY" fica lilás e fino sobre branco no menu aberto; e há
    uma fresta de cerca de 14 px acima do cabeçalho.
  - O botão de voltar ao topo é cinza também nas seções escuras.
  - No carrossel, a seta fica por cima de "82%" e "64%" de uma das fichas.
  - No celular, a dica da seta do carrossel pode tocar antes de a seta aparecer.
    Quando a fileira entra na tela, a seta de avançar dá dois toques para o lado,
    para mostrar que existe (`seta-chama`, em `css/style.css`): começa 1,6 s
    depois e dura pouco mais de 2 s. No computador as setas ficam ao lado das
    fichas. No celular ficam embaixo da fileira, e quem para para ler a primeira
    ficha ainda não chegou a elas. Na rodada de tela em tela da página
    publicada, como Pixel 7, a dica tocou com as setas ainda abaixo da tela no
    Chrome e no Firefox. No WebKit e na versão desta pasta as paradas caem em
    outro ponto, e as setas estavam à vista.
  - Duas respostas das dúvidas podem ficar abertas ao mesmo tempo.
  - O anel de foco do controle da conta muda de um motor para outro.
  - O preço do channel manager pode se partir entre "R$" e "97". Aconteceu no
    WebKit como Pixel 7, nas duas versões da página: "Módulo adicional de R$"
    numa linha e "97 por mês" na outra. O espaço entre "R$" e o número é um
    espaço comum, e uma letra ou uma largura um pouco diferentes bastam para a
    linha quebrar ali. Um espaço que não quebra resolve (TAREFAS 2.4).
  - Também no computador: o calendário do topo corta reservas nas duas bordas,
    e a fresta de cerca de 14 px acima do cabeçalho deixa ver o que passa por
    trás dele.
  - Na Plataforma, no computador, a régua "Reserva ... Pós-estadia" acaba a uns
    940 px da borda esquerda da tela, e as fichas abaixo dela vão até uns
    1270 px. A tela do financeiro termina no meio de uma linha da tabela. No
    celular ela é cortada também na direita (o botão "Próximos" fica pela
    metade), e a letra de dentro dela não dá para ler.
  - No cartão de manutenção, "Registrado com foto" vem ao lado de um quadrado
    verde com o ícone de imagem, que lembra foto que não carregou.
  - Os exemplos não combinam entre si: o resumo de limpeza lista "Cabana 03" e
    o calendário do topo só tem Cabana 01 e 02; a faixa de "Para quem é" diz
    "Cabines", e uma ficha do carrossel, "Cabine Lago".
  - "Calendário multi-visualização" está com hífen, na ficha e na lista do
    plano Start. Pela norma é "multivisualização".
  - Duas frases da seção do problema pedem um olhar de redação: "numa planilha
    que você mesmo não confia mais" (a norma pede "em que") e "precisa limpar
    dois quartos, mas você não sabe se já foi concluído ou não" ("concluído"
    não concorda com nada). Se são as frases do site do Aura, trocar é decisão
    do dono do projeto.
  - Número separado da unidade no fim da linha: "48" e "horas" na primeira
    resposta das dúvidas, no computador, e "2" e "horas." no celular. No
    celular, o título das reservas diretas parte "em" e "média".
  - No WebKit, no computador, "Homio" e "Stay" caem em linhas diferentes em
    dois cartões de "Para quem é".
  - No carrossel, as setas ficam por cima também de "Chalé 01" e "Chalé 02", do
    desenho do calendário, e do "Catálogo". O esmaecimento da borda apaga as
    duas primeiras letras de cada linha da ficha que está saindo.
  - No celular, a etiqueta "Cabines" fica sozinha numa linha, e o selo "MAIS
    ESCOLHIDO" fica a uns 10 px do nome "Core".
  - Frases que se repetem de uma seção para outra: "Sem planilha paralela."; "O
    sistema gera o resumo de quartos que devem ser limpos."; "sem depender de
    você montar relatório nenhum"; a dos 40 canais; e a resposta da primeira
    dúvida, que é igual ao texto do cartão "Operando em 48 horas".
- **Não medido:** o Safari e os celulares de verdade, o Firefox do Android, o
  LibreWolf com a janela aberta e a versão nova na Vercel. A roda do mouse só
  foi medida num navegador de cada motor (Chrome, Firefox e WebKit) e no
  tamanho de computador. A rolagem com o dedo só é medida nos do Chromium.

### O que não foi conferido

- **Safari.** Nenhuma seção foi aberta nele: ele só existe em aparelho da Apple.
  Em 24/12/2026 a página passou no WebKit, que é o motor dele, na versão para
  Windows (a parte acima): a letra do grifo dos títulos, `color-mix` e o controle
  deslizante da conta funcionaram. O que só o aparelho responde: a velocidade, o
  toque, o 3D do mapa, que essa versão do motor não desenha, e se a rolagem
  recua sozinha como no WebKit de teste.
- **Firefox do Android.** A medição de 24/12/2026 usa o Firefox de computador
  numa janela do tamanho do celular. O do Android ninguém abriu (TAREFAS 0.1).
- **iPhone e Android de verdade.** O toque, a barra de endereço que encolhe, o
  arrastar do carrossel e do controle da diária com o dedo.
- **A arte do celular e do tablet num aparelho de verdade.** As ferramentas
  abrem a página no navegador do computador, com a tela no tamanho do celular.
  Num celular, num tablet e num Safari de verdade ninguém abriu (TAREFAS 0.9).
  Com a arte nova do celular há mais a ver no aparelho: o deslizar das quatro
  listas com o dedo, e se elas param no cartão certo; a lista dos planos mudando
  de altura com o dedo, e o onboarding, embaixo dela, subindo e descendo junto;
  a letra menor; e o atalho de agendar perto da barra do sistema, porque ele
  fica a 16 px do pé da tela e não usa a medida de área segura do CSS. Ficaram
  sem teste, também, o espaçamento de texto da WCAG forçado e o texto a 200%,
  que são duas perguntas da régua de [decisoes/celular.md](decisoes/celular.md).
- **O quanto a página muda de lugar sozinha no celular** (o CLS, uma das medidas
  de experiência do Google). A lista dos planos muda de altura enquanto se
  desliza de um plano ao outro, e o que fica embaixo dela se mexe até 78 px, em
  390 px. Ninguém mediu se isso entra nessa conta.
- **O foco do teclado perto do atalho de agendar.** A folha manda parar 84 px
  acima do pé da tela o que recebe o foco. Nenhuma ferramenta da pasta mede isso
  (TAREFAS 2.7).
- **A prova do pacote com a arte do celular,** numa cópia do site da Homio
  (TAREFAS 2.8).
- **Leitor de tela.** Em especial o preço dos planos, em que "R$", "147" e "por
  mês" são três trechos separados por espaço, a conta da comissão e as dúvidas.
  No celular, também as abas, as partes dos planos, os pontos, que ficam
  escondidos dele, e as duas listas que recebem o foco do teclado sem ter nome
  (TAREFAS 0.4 e 2.5).
- **Impressão em papel.** O PDF foi gerado e fotografado; nenhuma folha saiu de
  uma impressora.
- **Alto contraste do Windows de verdade** (foi emulado) e navegador sem
  `subgrid`.
- **A rolagem num celular lento de verdade.** A medida do Chrome, que imita um
  processador quatro vezes mais lento, fica na beira do critério (TAREFAS 0.6).
  Só um aparelho modesto diz se a rolagem incomoda (TAREFAS 0.3).
- **A versão nova na Vercel.** A página publicada foi medida (a parte acima)
  quando ainda era a do commit `2969739`. As mudanças do fim da tarde de
  24/12/2026 (as cenas dos seis cartões, o título mais curto do problema e a
  conta que começa em R$ 1.000) e a arte do celular e do tablet, de 25/12/2026,
  só foram medidas na cópia desta pasta. Elas foram enviadas para a `main` na
  noite de 25/12/2026, a pedido do dono do projeto, e a Vercel publica o que
  está na `main`: nenhuma medida delas foi feita no endereço publicado
  (TAREFAS 0.9). A compressão e os cabeçalhos com que a Vercel serve a página
  não foram olhados.
- **O checkout para quem vem do inglês.** Não se sabe em que idioma ele abre.
- **O olhar de gente.** Ninguém além de quem construiu rolou a página.
