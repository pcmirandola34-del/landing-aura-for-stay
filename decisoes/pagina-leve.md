# Página leve: sem biblioteca, sem build e sem foto pesada (23/12/2026)

**Pedido do usuário:** página rápida e fluida, "o mais rápido e menos apelativo".
A resposta foi tirar peso antes de ele entrar: nenhuma biblioteca, nenhuma etapa
de build, uma imagem só e desenhos feitos de HTML, CSS e SVG.

## Sem biblioteca e sem build

A página é HTML, CSS e JavaScript escritos à mão. O que o navegador recebe é o
que está na pasta.

- **Abre em qualquer lugar.** Live Server, um servidor de arquivos ou a Vercel,
  sem instalar nada. Quem pega o repositório vê a página em um minuto.
- **Nada para atualizar nem para quebrar.** Não há dependência na página. As
  dependências que existem são das ferramentas de `scripts/` (o controle do
  Chrome e o gerador do pacote), que não vão para o visitante.
- **O movimento cabe em pouco código.** Os doze arquivos de `interface/` somavam
  76 KB sem compressão em 23/12/2026, com as molas, o carrossel, a adaptação à
  janela e o resto. Desde 25/12/2026 são treze, com o do celular, e cerca de
  94 KB. Uma biblioteca de animação sozinha pesaria mais que isso.
- **No site da Homio a regra é a mesma.** O pacote não acrescenta dependência ao
  site: são componentes, uma folha de estilo e os mesmos arquivos de `interface/`
  como módulos ([arquitetura](site-da-homio.md)).

A única coisa gerada dentro do `index.html` são os desenhos das doze fichas de
ferramentas, que o `scripts/desenhos/desenhos.cjs` grava. Isso serve só para
redesenhar: a página continua sem build.

## O peso, medido

Em 23/12/2026, a ferramenta `node scripts/varrer/casos.cjs peso` mediu **42
arquivos e 467 KB pela rede**, com a página pronta em 266 ms num servidor local.
Nessa hora a folha de estilo da página ainda estava dividida em 19 partes. Depois
ela virou uma folha só, `css/style.css`: os bytes são praticamente os mesmos e os
pedidos caem para 24. Essa segunda conta foi feita lendo os arquivos, e não
medindo pela rede. Na rodada final a medida pela rede confirmou: 24 arquivos (os
23 da tabela abaixo e a folha da Montserrat, que vem de outro endereço) e 451 KB
([ENTREGA.md](../ENTREGA.md), seção 8).

O que a página pede hoje, sem compressão (1 KB = mil bytes):

| O quê | Arquivos | Tamanho |
| --- | --- | --- |
| `index.html`, com os doze desenhos das fichas dentro | 1 | 100 KB |
| Folhas de estilo: `css/style.css` (151 KB, depois da limpeza), o tema, o sistema de interface e a réplica do menu | 4 | 176 KB |
| JavaScript: os doze de `interface/` e o da réplica do menu | 13 | 82 KB |
| A letra do destaque dos títulos | 1 | 39 KB |
| A letra do "Stay" do cabeçalho (desde 24/12/2026) | 1 | 2 KB |
| A tela real do financeiro, no tamanho de celular | 1 | 20 KB |
| Logos e ícone da aba | 3 | 34 KB |
| **Soma** | **23** | **451 KB** |

Desde 25/12/2026 a página pede dois arquivos a mais, por causa da arte do celular e do
tablet ([decisão](celular.md)): a folha de estilo `celular/celular.css` e, desde a
segunda rodada do dia, o `interface/celular.js`. A folha tinha 17 KB na primeira rodada
e tem cerca de 40 KB depois da segunda, antes de comprimir. O arquivo de JavaScript tem
cerca de 13 KB. O navegador baixa os dois em qualquer largura de tela: a condição de
tela da folha fica dentro do arquivo, e o JavaScript só descobre que não tem o que
fazer depois de carregado. A tabela acima é de antes deles e não foi refeita.

Com a folha da primeira rodada, o caso `peso` de `scripts/varrer/casos.cjs` mediu, em
25/12/2026, 26 arquivos e 493 KB pela rede, em 1440 px de largura. Essa medida é de
antes da segunda rodada. Pelo tamanho dos arquivos, a arte nova soma mais um arquivo e
cerca de 36 KB: a medida pela rede precisa ser refeita
(`node scripts/varrer/casos.cjs peso`).

Fora da soma: a folha da Montserrat, que vem do Google Fonts, e os arquivos de
letra que ela pede.

Três observações sobre esses números:

- **É o tamanho sem compressão.** A Vercel comprime texto ao servir (HTML, CSS e
  JavaScript são 80% da soma), então o que viaja é bem menos. Isso não foi medido,
  porque a página ainda não está publicada.
- **Em tela grande entra a versão maior da tela real** (47 KB no lugar de 20 KB).
- **No site da Homio some uma parte.** A réplica do menu (17 KB entre estilo e
  script) e os logos não vão no pacote, e a Montserrat o site já carrega.

A pasta inteira que sobe para a Vercel tem 28 arquivos e 536 KB: além do que a
página pede, a página 404, a outra versão da tela real, os outros ícones e a
licença da letra.

## A letra mora no projeto

A Cormorant Garamond itálica, que marca uma expressão por título, é um arquivo só:
`assets/fontes/cormorant-garamond-italico.woff2`, de 39 KB, com o conjunto latino
e os pesos 500 a 600, e a licença OFL ao lado. A página a pede logo no começo
(`<link rel="preload">`), para o título não trocar de letra na frente do
visitante. Nada é pedido a terceiros por causa dela. O porquê da escolha está em
[tipografia](tipografia.md).

A Montserrat continua vindo do Google Fonts na página avulsa, porque é assim que
o site da Homio a carrega. Sem internet, o texto cai para a letra do sistema.

## A tela real, em WebP

A única imagem de conteúdo da página é o print do módulo financeiro, na primeira
frente da Plataforma. O original, publicado no site do Aura, é um PNG de 1672 por
941 pixels e 1,1 MB. Aqui ele entra em dois tamanhos, em WebP:

| Arquivo | Medida | Tamanho |
| --- | --- | --- |
| `assets/telas/financeiro-1200.webp` | 1200 por 675 | 47 KB |
| `assets/telas/financeiro-720.webp` | 720 por 405 | 20 KB |

O navegador escolhe um dos dois pela largura da tela (`srcset`). Até 560 px de
largura a imagem é ampliada e recortada no fluxo de caixa, sem a barra lateral,
para o que importa continuar legível. Para refazer:
`node scripts/marca/reduzir-foto.cjs`, que traz os dois comandos no começo.

## Desenhos em CSS e SVG no lugar de fotos

O site do Aura usa seis imagens, que somam 7 MB: quatro fotos de ambiente e dois
prints. Aqui só um print entrou. O resto é desenho:

| Onde | Como é feito |
| --- | --- |
| Mapa de reservas do topo | HTML e CSS. Os números dos dias saem de um contador do CSS |
| Plataforma, frentes 02 a 04 (mensagens, limpeza, tarifas) | HTML e CSS, nas cores do sistema por dentro: creme, carvão e verde |
| Conta da comissão | HTML e CSS. As barras só mudam por `transform` |
| Extranet do proprietário e os quatro sinais dos cartões | HTML, CSS e SVG pequeno |
| As doze fichas de ferramentas | SVG dentro do `index.html`, só com forma e letra, sem imagem |
| Depoimentos | a inicial do nome num círculo, no lugar da foto |

Desenho pesa menos que foto, fica nítido em qualquer tela, muda de cor por
variável e mostra o produto, e não um ambiente. O custo é que os rótulos de
dentro deles são exemplos escritos por nós, e esperam aprovação (a lista está no
[ENTREGA.md](../ENTREGA.md), seção 7).

## Leve também enquanto roda

- Animação sem fim só mexe em `transform` e `opacity`, e para quando o bloco
  dela sai da tela (`interface/descanso.js`).
- O carrossel não tem cópias das fichas, e na velocidade constante quem o leva é
  a placa de vídeo.
- A rolagem só escreve uma variável quando ela muda de valor visível.
- Os desenhos das fichas se montam quando a ficha entra na janela: os que
  ninguém vê ainda não gastam nada.

Na rodada de 23/12/2026, `node scripts/sonda/peso.cjs` mediu 60 quadros por
segundo nas nove seções e rolando, em 1440 px, com a página em 1.404 elementos.
A mesma rodada mostrou três animações rodando fora da tela, duas na Plataforma e
uma nas Reservas diretas: está no [TAREFAS.md](../TAREFAS.md). A medida vale para
comparar antes e depois no mesmo computador, e não como número absoluto.

## Como conferir

- `node scripts/varrer/casos.cjs peso`: quantos arquivos e quantos KB pela rede,
  e os maiores.
- `node scripts/sonda/peso.cjs`: quadros por segundo e trabalho por seção, e
  animações rodando à toa. Com `390 4`, numa largura de celular e com o
  processador quatro vezes mais lento.
- `node scripts/varrer/casos.cjs rolagem`: o custo de rolar a página inteira num
  celular lento.
