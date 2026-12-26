# Homio Stay: a landing pronta para o site da Homio

Este pacote põe a landing da Homio Stay dentro do site oficial, em `/stay` e
`/en/stay`, com o menu e o rodapé que o site já tem.

**Ainda não foi instalado em lugar nenhum.** O ramo sugerido no repositório do
site é o `pagina-homio-stay`, no padrão de nome da casa (`pagina-granito`,
`pagina-construtora`), e ele AINDA NÃO FOI CRIADO. Nada daqui foi enviado ao
repositório do site.

O pacote foi provado em 23/12/2026 numa cópia descartável do site (um clone da
`main`, fora de qualquer repositório nosso, com o envio desligado): ver "O que
foi provado e como", mais abaixo. Desde 25/12/2026 ele leva a arte do celular e
do tablet, e com ela ainda não foi provado: ver "Antes de ir ao ar".

A rota `/stones` é de outra landing, a Homio Stones, que tem o pacote dela em
outro repositório. As duas convivem: pastas, classes e rotas com nomes diferentes.

## Instalar

Crie um ramo no repositório do site e rode, desta pasta:

```
node instalar.cjs "C:\caminho\do\site"
```

Depois, na pasta do site:

```
npm run build
npm run acessibilidade
npm run dev
```

Abra `/stay` e `/en/stay`. Para só ver se está tudo no lugar, sem gravar
nada: `node instalar.cjs "C:\caminho\do\site" --conferir`.

O instalador:

- copia os arquivos da tabela abaixo, todos novos;
- acrescenta a importação e a rota no `App.tsx`;
- acrescenta a página na lista do `scripts/rotas.js`, com título e descrição em
  português e inglês;
- não usa o git, não cria ramo e não mexe em mais nada. Rodar de novo não repete
  nada;
- para, sem gravar, se a rota `/stay` já for de outra página. Para usar outro
  endereço: `--rota nome`;
- para, sem gravar, se algum arquivo da landing foi editado no site, e diz qual.

## O que vem no pacote

| Arquivo | O que é |
|---|---|
| `pages/HomioStayPage.tsx` | a página: o estilo, os blocos na ordem e o que liga o movimento |
| `components/homio-stay/*.tsx` | um arquivo por bloco: `Topo`, `Plataforma`, `Reservas`, `Depoimento`, `ParaQuem`, `Ferramentas`, `Planos`, `Duvidas`, `Agendar` e `VoltarAoTopo` |
| `components/homio-stay/estilo.css` | o estilo da landing, numa folha só: as cores, o layout, o sistema de interface e, desde 25/12/2026, a arte do celular e do tablet, que vale em tela de até 960 px de largura |
| `components/homio-stay/interface/` | o movimento da página: um arquivo por comportamento e o `index.js`, que liga e desliga todos. Desde 25/12/2026 um deles, o `celular.js`, cria elementos, só no celular: as abas e os pontos das listas que deslizam de lado e o atalho de agendar |
| `i18n/homioStay.ts` | os textos em português e inglês |
| `public/homio-stay/cormorant-garamond-italico.woff2` | a letra do grifo dos títulos (Cormorant Garamond itálica) |
| `public/homio-stay/OFL-cormorant-garamond.txt` | a licença da letra, que tem de ir junto com ela |
| `public/homio-stay/*.webp` | as imagens da página: a tela real do financeiro, em dois tamanhos, e a reprodução dela em inglês (`financeiro-en-*.webp`), que só a `/en/stay` usa. O endereço de cada uma vem do arquivo de textos (`t.telas`) |

A pasta `arquivos/` é gerada: não edite ali. O `instalados.json` guarda a marca
de cada versão que o instalador já levou a um site, e entra no git junto.

## Como se comporta

- **O menu do site não muda**, fica sempre por cima e é o único: a landing não tem
  menu próprio.
- O botão de agendar do menu leva ao cartão do fim da página. O botão do cartão
  abre `/agendar-demo`, sem recarregar.
- **Os botões dos planos abrem o checkout do Aura for Stay** em outra aba
  (`auraforstay.com.br/checkout?plano=start`, `core` e `max`).
- `/stay#plataforma`, `#reservas`, `#depoimento`, `#para-quem`, `#resultados`,
  `#planos`, `#duvidas` e `#agendar` levam direto à seção, para uma chamada do
  site ou um link de e-mail.
- O estilo só vale dentro da landing: toda regra começa com `.homio-stay`, e
  nenhuma outra página muda.
- A letra do grifo vem do próprio site (`public/homio-stay/`), sem pedido a
  terceiros, e a página a pede logo ao abrir, para o título não trocar de letra
  na frente do visitante.
- O movimento liga ao entrar na página e desliga ao sair dela.
- **No celular, em tela de até 640 px de largura,** quatro listas deslizam de
  lado, um cartão por vez: as frentes da plataforma, as situações do problema,
  os depoimentos e os planos. Quando o movimento liga, a landing cria três peças
  que não vêm no HTML pronto: as abas, os pontos que mostram em que cartão se
  está e um atalho "Agendar demonstração", que flutua no pé da tela, preso a
  ela como o botão de voltar ao topo. A lista dos planos tem a altura do plano
  que está na tela, e não a do maior: o mesmo arquivo mede cada plano e escreve
  a altura numa variável de CSS da lista (`--altura-da-vez`), que acompanha o
  dedo entre um plano e o vizinho. Tudo isso sai quando a tela deixa de ser a do
  celular e quando se troca de página. Sem JavaScript as listas deslizam com a
  barra de rolagem do navegador, e os três planos ficam com a altura do maior.
  **Nada disto foi visto dentro do site:** ver "Antes de ir ao ar".
- Sem JavaScript, ou com "reduzir movimento" ligado, o texto todo aparece. A
  conta da comissão se lê inteira, com a diária de R$ 1.000.

## Antes de ir ao ar

- **Provar de novo se a página mudar.** A prova de 23/12/2026 vale para o pacote
  daquele dia. Mudou a página avulsa: gerar, instalar numa cópia do site, montar
  e rodar `node scripts/site-novo/provar.cjs <pasta da cópia>` de novo.
- **A página mudou em 25/12/2026, e o pacote não foi provado desde então.** A
  página avulsa ganhou a arte do celular e do tablet (`celular/celular.css`),
  que entra no `estilo.css`, e um arquivo de movimento a mais, o
  `interface/celular.js`, que no celular cria as abas, os pontos e o atalho de
  agendar ([decisão](../decisoes/celular.md)). O pacote foi gerado com os dois,
  e passou a ter 32 arquivos. As provas de 23/12/2026 e de 24/12/2026, descritas
  abaixo, são de antes disso. A ferramenta da prova foi adaptada num ponto às
  listas que deslizam no celular, e o resto nunca foi visto rodando. O que olhar
  de perto, quando ela rodar: as medidas em 390 e em 320 px, os cartões que
  esperam o gesto fora da tela, a altura da lista dos planos, que depende de uma
  medida feita depois de a letra do site chegar, e o atalho com o menu do site
  aberto ([TAREFAS.md](../TAREFAS.md), item 2.8).
- **Ver no ramo de verdade.** A prova foi numa cópia da `main` daquele dia. No
  ramo, rodar `npm run build` e `npm run acessibilidade` e abrir `/stay` e
  `/en/stay` na prévia da Vercel, num celular de verdade.
- **Inglês:** é proposta. Onde o português é o do site do Aura for Stay, o inglês
  é o que o Aura publica, com ajustes (Homio Stay no lugar de Aura, sem travessão,
  15% de comissão, preços em reais). O resto é tradução nossa. Ninguém aprovou
  ainda.
- **Rótulos dos desenhos:** os nomes de chalé e de hóspede, as datas e os valores
  de dentro dos desenhos (o mapa do topo, as artes da plataforma e das reservas,
  as fichas das ferramentas) são exemplos nossos, nos dois idiomas. Vale aprovar.
- **Planos:** o botão de cada plano abre o checkout do Aura for Stay em outra
  aba, com o nome antigo do produto. A página avisa isso logo abaixo dos planos.
  Os preços são os publicados lá: vale conferir no dia de publicar. Vale ver
  também em que idioma o checkout abre para quem vem de `/en/stay`.
- **Agenda:** os pedidos caem na agenda geral. Para etiquetar os da Homio Stay
  com "stay", é preciso mexer no `components/BookingCalendar.tsx` e no
  `lib/ghl.js` do site, que ficam fora do pacote.
- **Menu do site:** a página entra fora do menu, como as de segmento. O link no
  menu fica no `constants.tsx` (`PRODUTO_ITENS`) e no `i18n/comum.ts`, também
  fora do pacote.
- **"Cerca de 70% das hospedagens ainda operam sem sistema"**, no cartão do
  fim, não tem fonte: é a frase do site do Aura. Vale achar a fonte ou trocar a
  frase.
- **Depoimentos:** os três são os publicados no site do Aura, palavra por
  palavra, e dizem "Aura". Vale confirmar que a autorização de cada um vale
  também para o site da Homio.
- **Título e descrição de busca:** são os da página avulsa, e o inglês é
  proposta. Vale revisar.
- **Chamada:** falta decidir de que lugar do site o visitante chega aqui.

## O que foi provado e como (23/12/2026)

Numa cópia descartável do site (clone da `main`, commit `04d037c`, com
`npm ci`). Nada foi enviado a repositório nenhum e nenhum ramo foi criado.

- **Gerar.** `node scripts/site-novo/gerar.cjs` não apontou nenhum texto, e
  `--conferir` disse "Pacote em dia (31 arquivos)". A fonte é o `index.html`,
  o `tema/tema.css`, o `css/style.css` e o `interface/` (desde 25/12/2026,
  também o `celular/celular.css`, que é posterior a esta prova, como o
  `interface/celular.js`, o arquivo de número 32). Eram 29 arquivos até a
  noite de 23/12/2026, quando entraram os dois da tela do financeiro em inglês;
  a prova inteira foi repetida com eles (tipos, build, acessibilidade e as 143
  conferências), e a `/en/stay` montada pede a tela em inglês.
- **Instalar.** `node site-novo/instalar.cjs <cópia>`: os arquivos novos, uma
  linha de `lazy` e uma `<Route path="stay">` no `App.tsx` e a entrada `/stay`
  no `scripts/rotas.js`. Nenhum outro arquivo do site mudou (`git status`). A
  segunda rodada não mudou nada: conteúdo, data dos arquivos e registro iguais.
  `node scripts/site-novo/provar-instalador.cjs <cópia>`: 8 de 8 (a trava do
  arquivo editado no site, o `--por-cima`, a atualização, o fim de linha).
  A cópia de prova não conta como instalação: o `instalados.json` voltou a `{}`
  depois dela, e o primeiro registro será o do ramo de verdade.
- **Montar.** `npm run tipos`: nenhum erro. `npm run build`: passou, com 48
  páginas pré-renderizadas e 42 no mapa do site (sem a landing eram 46 e 40).
  `dist/stay/index.html` e `dist/en/stay/index.html` saem prontas, com
  `lang` (pt-BR e en-US), título, descrição, endereço canônico, os dois
  `hreflang`, um `h1` só ("Toda hospedagem precisa de Homio Stay." e "Every
  property runs better with Homio Stay."), os preços (R$ 147, 247 e 397; "R$ 1.570
  por ano" e "R$ 1,570 per year") e o estilo da landing dentro do HTML.
- **Acessibilidade.** `npm run acessibilidade` (axe sobre o HTML pronto, sem
  navegador): 48 páginas, nenhuma violação. `node scripts/contraste.js` (axe
  no Chrome, só contraste) em `dist/stay` e `dist/en/stay`: nenhum texto
  abaixo do mínimo.
- **Igual à página avulsa.** `node scripts/site-novo/provar.cjs <cópia>`: 143
  conferências, nenhuma a rever. Os 1266 elementos da landing têm no site a mesma
  medida, o mesmo lugar e o mesmo estilo calculado da página avulsa, em 1440,
  1024, 768, 390 e 320 px, parada e com movimento. É isto que mostra que o
  Tailwind do site (o preflight) e a letra de 14 px dele não mexem em listas,
  `dl` e `dd`, `blockquote`, `figure`, `output`, imagens, botões nem medidas.
  A mesma prova cobre: chegada direta sem piscar, entrada das seções ao rolar, os
  números "+40" e "48 h" ("40+" em inglês), o menu do site por cima, o botão
  "Agendar demonstração" do menu, as oito âncoras, a troca de idioma pelo menu do
  site, os botões dos planos e do WhatsApp, a agenda sem recarregar, sem
  JavaScript, "reduzir movimento" e um erro de propósito. Indo e voltando três
  vezes de outra página do site, nenhuma escuta, observador ou animação nossa
  fica ligada, e a outra página fica com o mesmo estilo de antes.
- **Uso, no navegador, em 1366 e 390 px** (26 conferências, todas certas). O controle da diária em 1000 mostra
  R$ 850, R$ 150 e R$ 1.000 (em inglês, "R$ 1,000"), também pela seta do teclado
  e pelo clique no trilho; a dúvida abre e fecha; as setas do carrossel passam
  uma ficha por vez, como na página avulsa; "Conhecer os planos" para logo abaixo
  do menu do site; saindo por um link do menu e voltando, a landing liga de novo
  com a conta em R$ 500. Console sem erros nem avisos. A letra do grifo é a
  Cormorant Garamond, pedida a `/homio-stay/` (resposta 200).
- **Fotos.** A página avulsa, a `/stay` e a `/en/stay`, inteiras, lado a lado,
  em 1366 x 768 e 390 x 844, com movimento reduzido: iguais em português (a
  altura do conteúdo é a mesma, 12.204 px e 15.118 px). O inglês cabe, sem corte.
  O menu e o rodapé são os do site.

### A prova repetida em 24/12/2026, com a seção do problema refeita

A seção "O problema" passou a mostrar um problema e uma solução por vez
([decisoes/problema-e-solucao.md](../decisoes/problema-e-solucao.md)). No pacote
mudaram três arquivos: `components/homio-stay/Depoimento.tsx`,
`components/homio-stay/estilo.css` e `i18n/homioStay.ts`. A prova foi repetida na
mesma cópia descartável do site.

- **Gerar.** Nenhum texto apontado; o pacote continua com 31 arquivos.
- **Instalar.** O instalador recusou de início, dizendo que os três arquivos
  tinham sido editados no site. Era esperado: o registro de instalação está
  vazio (a cópia de prova não conta), e sem registro ele não tem como saber que
  a versão antiga era dele. Com `--por-cima`: 3 atualizados, 28 iguais, nenhum
  novo.
- **Montar.** Tipos sem erro; build com 48 páginas e 42 no mapa do site;
  acessibilidade em 48 páginas, sem violação. `dist/stay` e `dist/en/stay` saem
  com os cinco pares.
- **Igual à página avulsa.** `node scripts/site-novo/provar.cjs <cópia>`: 143
  conferências certas, nenhuma a rever.
- **Uma diferença na forma de rodar.** Neste dia, `npm run tipos` e
  `npm run build` saíram com erro sem dizer nada no terminal do Claude Code. A
  causa não foi investigada. Os mesmos passos rodaram direto pelo Node e
  passaram: `node node_modules/typescript/bin/tsc --noEmit`,
  `node node_modules/vite/bin/vite.js build`, `node scripts/prerender.js` e
  `node scripts/acessibilidade.js`. Quem tiver o Node instalado deve usar o
  `npm run` de sempre.
- **Não repetido neste dia:** `provar-instalador.cjs` (o instalador não mudou) e
  `scripts/contraste.js`.
- Nada foi enviado, nenhum ramo foi criado, e o `instalados.json` voltou a `{}`.

### O que a prova mudou

- **Foco duplo no controle da diária** (defeito do pacote, consertado). O site
  desenha um contorno em todo `:focus-visible`, com `!important`, e o controle
  ficava com dois: um em volta dele inteiro e o do botão. O `estilo.css` agora
  tira o de fora (`css.cjs`), e a prova confere.
- A prova deixou de comparar a letra do controle da diária, que não tem texto: o
  site manda todo campo herdar a letra da página, e nada se desenha com ela. E
  deixou de acusar corte de texto dentro dos desenhos de enfeite (no mapa do topo,
  a reserva que passa do último dia some na borda, de propósito).

### Diferenças que ficam, por serem do site

- O contorno do foco é o do site (3 px, `#8e44dd`, a 2 px), e não o da página
  avulsa (2 px, `#a552fb`, a 3 px).
- No celular, depois de rolar, o botão de abrir o menu do site fica quase
  invisível (cinza escuro sobre a pílula preta). Acontece igual em `/granito`:
  é do `components/Header.tsx`, fora do pacote.

### O que não foi provado

- O pacote com a arte do celular e do tablet, de 25/12/2026: foi gerado, e não
  foi instalado nem provado numa cópia do site.
- Nenhum aparelho de verdade e nenhum outro navegador: só o Chrome do computador,
  sem janela, imitando o celular. Safari e Firefox não foram abertos.
- A publicação: nada passou pela Vercel (prévia, cache, compressão, cabeçalhos).
- `npm run dev` (o servidor de desenvolvimento do site) não foi rodado: a prova
  foi sobre o `dist`.
- O checkout do Aura for Stay e a agenda (`/agendar-demo`) depois do clique: a
  prova confere o endereço e a navegação, e barra os pedidos para fora.
- O contraste foi medido pelo axe; ninguém conferiu a olho com a régua da
  `lib/cores.ts` do site.
- O leitor de tela não foi ouvido.
- O inglês segue sem aprovação.

## Atualizar

A landing pode mudar na página avulsa ou direto no ramo do site.

- **Mudou na página avulsa** (`index.html`, `css/style.css`, `tema/`,
  `interface/`, `celular/`): no repositório dela, rode
  `node scripts/site-novo/gerar.cjs` e instale de novo. Se um texto mudou, o
  gerador para e diz qual: acerte em `scripts/site-novo/textos.cjs`, nos dois
  idiomas. `node scripts/site-novo/gerar.cjs --conferir` diz se o pacote está em
  dia com a página.
- **Mudou direto no site:** a mudança fica só lá. Na próxima instalação, o
  instalador para e diz quais arquivos foram editados, para nada se perder. Leve a
  mudança à mão; `--por-cima` grava mesmo assim e apaga a edição.

Arquivo que deixou de ser usado não some sozinho: o instalador lista, e você apaga.

## Tirar

Apague os arquivos da tabela (as pastas `components/homio-stay/` e
`public/homio-stay/`, a página e o arquivo de textos), a importação e a rota no
`App.tsx` e a entrada da página no `scripts/rotas.js`.
