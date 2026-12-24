# Homio Stay, estado da entrega

Guia para continuar o projeto: o que existe, as regras, como testar, como a
página vai para o site da Homio, as armadilhas, os rótulos de exemplo que esperam
aprovação e o que foi e não foi conferido. O que falta está no
[TAREFAS.md](TAREFAS.md).

Última atualização: 24/12/2026. A página foi construída em 23/12/2026. Em
24/12/2026 a seção do problema passou a mostrar um problema e uma solução por
vez ([decisão](decisoes/problema-e-solucao.md)).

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
| Vercel | ainda não publicada. Fica para depois, por conta do dono do projeto |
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
| `css/style.css` | layout e componentes, na ordem da página. No fim, os ajustes por largura (960, 860, 640, 520 e 380 px, nessa ordem, e o celular deitado), "reduzir movimento", alto contraste e impressão |
| `tema/tema.css` | todas as cores, em variáveis. A página tem um tema só, o claro; quem tem `class="cena-escura"` recebe as cores escuras. Os tons do Aura (creme, carvão, verde) só aparecem nos desenhos |
| `interface/nucleo.js` | base comum: ligar e desligar, pontos de quebra, curvas |
| `interface/fisica.js` | molas |
| `interface/rolagem.js` | rolagem suave até a seção |
| `interface/cena.js` | o que segue a rolagem: o botão de voltar ao topo com o anel de leitura e o brilho do fundo |
| `interface/mapa.js` | no calendário do topo, a reserva sob o mouse acende com o canal dela, e o painel inclina |
| `interface/conta.js` | a conta da comissão: o controle muda a diária, e os valores e as barras seguem |
| `interface/adaptacao.js` | janela mudando de tamanho sem tranco |
| `interface/vitrine.js` | o carrossel das ferramentas |
| `interface/descanso.js` | pausa as animações sem fim que estão fora da tela |
| `interface/duvidas.js` | as dúvidas abrem e fecham com mola |
| `interface/revelar.js` | entradas e números que contam |
| `interface/chegada.js` | só desta página, sempre o último do sistema: recarregar volta ao topo, voltar pelo navegador retoma a leitura, trocar de idioma abre a outra página na mesma seção, e a entrada do topo |
| `interface/interface.css` | estilos das entradas e do descanso |
| `cabecalho-homio/` | réplica do menu do site da Homio, o único da página. Serve para ver como ela fica lá e não vai no pacote |
| `assets/fontes/` | a letra do destaque dos títulos e a licença dela |
| `assets/telas/` | a tela real do financeiro, em dois tamanhos, e a reprodução dela em inglês (`financeiro-en-*.webp`), que só a página em inglês usa |
| `assets/marca/` | o logo da Homio e os ícones da aba e do celular |
| `site-novo/` | o pacote da landing para o site da Homio: `LEIA-ME.md`, `instalar.cjs`, `instalados.json` e `arquivos/`, que é gerada: não editar à mão |
| `scripts/` | as ferramentas (seção 4) |
| `vercel.json`, `.vercelignore` | fora da busca, com três cabeçalhos de segurança; só a página sobe |
| `decisoes/`, `resumos/` | as decisões, uma por arquivo, e o resumo de cada dia |

Ordem dos scripts, todos no fim da página: `nucleo`, `fisica`, `rolagem`, `cena`,
`mapa`, `conta`, `adaptacao`, `vitrine`, `descanso`, `duvidas`, `revelar` e
`chegada`; depois, o `cabecalho-homio/cabecalho.js`.

Atributos no HTML: `data-revelar` (aparece ao entrar na tela), `data-adaptar`
(desliza quando o layout muda) e `data-contar` (conta do zero até o número
escrito).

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
  R$ 150 e End a R$ 2.000. "+40" e "48 h" contam do zero ao aparecer.
- **Problema e solução:** cinco pares, um por linha. A situação fica à esquerda,
  o número no meio, sobre o fio, e a solução à direita, num cartão, que chega um
  instante depois da situação. Em cima, a legenda "No improviso" e "Com a Homio
  Stay". Até 960 px o número vai para a esquerda e a solução desce para baixo da
  situação.
- **Depoimentos:** depois dos pares e do fecho, os três lado a lado, com quem
  fala alinhado no pé do cartão. Até 960 px, um embaixo do outro.
- **Para quem:** com o mouse em cima, o cartão sobe um pouco; as pílulas também,
  e o visto se escreve de novo.
- **Ferramentas:** as fichas passam sozinhas, devagar, em laço. Param com o
  mouse em cima e voltam a andar quando ele sai. Cada clique na seta passa uma
  ficha, que para alinhada. Arrastar com o mouse ou o dedo tem impulso.
- **Planos:** três cartões lado a lado, com o Core em destaque. Até 960 px cada
  plano vira um cartão deitado; até 640 px, empilhado. Cada botão abre o
  checkout do Aura em outra aba.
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
"NÃO ACUSOU". Leva uns dez minutos. Rodar quando uma ferramenta de conferência
mudar: uma ferramenta que diz "tudo certo" só vale se disser "errado" quando a
página está errada.

Sondas, para dúvidas pontuais:

| Ferramenta | Para quê |
| --- | --- |
| `node scripts/foto.cjs` | fotografa a página como a pessoa vê: a primeira tela, uma seção (`--seletor "#planos"`) ou tudo (`--telas`), na largura pedida. O padrão é "reduzir movimento"; com `--movimento`, com as animações. `--arquivo 404.html` fotografa a página 404 |
| `node scripts/sonda/sonda3.cjs [casos]` | `entrada` (o topo, quadro a quadro), `contagem` (os números que contam), `larguras` (a janela encolhe de 1920 a 280 px, de 20 em 20: onde transborda e onde um tamanho dá salto), `voltar` e `rolagem` |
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
| `node scripts/firefox/firefox.cjs` | abre a página no Firefox sem janela, em 1366 e 390 px, nos dois idiomas, e confere erro de JavaScript, transbordo, letra, grifo partido, mapa, conta, dúvidas, carrossel, planos e botão de idioma. Depois fotografa em `.tmp/firefox/`. Com `--sem-fotos` leva dois minutos |
| `node scripts/marca/reduzir-foto.cjs` | reduz uma foto ou captura de tela e grava em WebP. Foi o que fez as duas versões da tela do financeiro |
| `node scripts/marca/tela-em-ingles.cjs` | faz a tela do financeiro em inglês a partir da captura real: troca só as palavras e o formato dos números. Precisa de internet. Com `--conferir`, grava as duas telas lado a lado em `.tmp/tela-en/` |
| `node scripts/marca/reduzir-imagem.cjs` | reduz uma imagem da marca, em PNG |
| `node scripts/marca/previa-do-link.cjs` | faz a imagem que aparece ao compartilhar o link, de 1200 por 630 px. Ainda não foi gravada em `assets/` (TAREFAS) |
| `node scripts/marca/desfocar-fundo.cjs` | desfoca o fundo de um retrato. Fica pronta para quando houver foto de quem dá depoimento |

Para o site da Homio: seção 5.

Quem mede tempo (conferência, casos, peso) roda com o computador livre, no
máximo três testes juntos. Se um item de movimento falhar com a máquina ocupada,
repetir antes de mexer no código, e dizer que repetiu.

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
  mudou um, mudar o outro. A legenda dos pares usa a classe `.jornada`, a mesma
  de "Reserva" e "Pós-estadia".
- **A solução de cada par tem a sua própria entrada.** O cartão (`.par__saida`)
  fica apagado enquanto o par não ganha a classe `visivel`, e chega 0,35 s depois
  da situação. O bloco de impressão o põe à vista à força. Quem criar outro
  estado escondido dentro de um `data-revelar` precisa do mesmo par de regras.
- **Nada entra nos 6% de baixo da janela** (`interface/revelar.js`). Um
  `data-revelar` no pé de um bloco que cabe inteiro na tela pode ficar à vista e
  apagado até a pessoa rolar.
- **Medida nova no celular** vai no bloco de 640 px do `css/style.css`, na forma
  `calc(a + var(--cel) * b)`: `a` é o valor em 360 px e `a + b`, o de 640 px.
  Assim nada pula de tamanho na virada para o tablet, e a sonda das 83 larguras
  não acusa salto.
- **Ordem dos blocos por largura:** 960, 860, 640, 520, 380 e o celular deitado,
  do maior para o menor. Com o mesmo peso vale a regra que vem depois. O celular
  deitado é uma regra por altura (`(orientation: landscape) and (max-height:
  500px) and (max-width: 960px)`).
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
  `BLOCOS`, no `interface/descanso.js`.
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
- **Os números que contam ("+40" e "48 h") contam uma vez por carga.** Medida
  que precisa ver a contagem vem antes de qualquer outra que role até eles: no
  `roteiro.js`, a ordem dos itens importa.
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
- **Cartão do site próprio:** o botão "Reservar".
- **Conta da comissão:** os valores de R$ 500, R$ 425 e R$ 75 são os do Aura. É
  nossa a faixa do controle: de R$ 150 a R$ 2.000, de R$ 10 em R$ 10.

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

Tudo abaixo é de 23/12/2026, no Chrome 159, sem janela, menos "A rodada de
24/12/2026", que conta a conferência feita depois de a seção do problema mudar.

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
- **O que a ferramenta não vê:** ela comanda o Firefox sem janela. O Firefox
  aberto por uma pessoa, com as extensões dela, e o Firefox do Android não foram
  vistos (TAREFAS 0.1).

### O que não foi conferido

- **Safari.** Nenhuma seção foi aberta nele, e este repositório não tem
  ferramenta para isso. Os pontos de maior risco: o controle deslizante da conta
  (o Firefox confirmou a parte dele; a do Safari ninguém viu), o 3D do mapa, a
  letra do grifo dos títulos e `color-mix`, que tem cor de reserva.
- **iPhone e Android de verdade.** O toque, a barra de endereço que encolhe, o
  arrastar do carrossel e do controle da diária com o dedo.
- **Leitor de tela.** Em especial o preço dos planos, em que "R$", "147" e "por
  mês" são três trechos separados por espaço, a conta da comissão e as dúvidas.
- **Impressão em papel.** O PDF foi gerado e fotografado; nenhuma folha saiu de
  uma impressora.
- **Alto contraste do Windows de verdade** (foi emulado) e navegador sem
  `subgrid`.
- **A rolagem num celular lento de verdade.** A medida do Chrome, que imita um
  processador quatro vezes mais lento, fica na beira do critério (TAREFAS 0.6).
  Só um aparelho modesto diz se a rolagem incomoda (TAREFAS 0.3).
- **A página publicada.** Não há endereço: nada da Vercel foi testado.
- **O checkout para quem vem do inglês.** Não se sabe em que idioma ele abre.
- **O olhar de gente.** Ninguém além de quem construiu rolou a página.
