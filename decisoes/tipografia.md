# Tipografia: Montserrat e a serifada do Aura (23/12/2026)

**Decisão do usuário**, entre três opções: Montserrat em tudo, como no site da Homio, e
a **Cormorant Garamond** (a letra de título do Aura) só no destaque de cada título.

## Como ficou

- **Montserrat** (400 a 800) em toda a página: títulos em 800, parágrafo em 500.
- **Cormorant Garamond itálica** (600) na classe `.grifo`, que marca uma
  expressão por título: "Homio Stay.", "operação", e as demais já marcadas no HTML. Não
  se cria grifo novo em texto corrido, botão ou desenho.
- A serifada é um pouco maior que o resto do título (`1.16em`) porque tem o olho menor
  que o da Montserrat no mesmo corpo.

## "Homio Stay" no cabeçalho (24/12/2026)

**Pedido do usuário**: a arte da Homio com "Stay" na letra do Aura. Ficou primeiro
acima do título do topo e, no mesmo dia, ele a mandou para o cabeçalho da página. O
topo tem só o título, a frase e os botões.

- "Homio" é o logotipo oficial, a imagem que o cabeçalho já usava.
- "Stay" segue o logotipo do site do Aura, visto em 24/12/2026: **Cormorant Garamond
  reta, peso 300, caixa alta, espaço de 0,25 em entre as letras**. As maiúsculas têm a
  altura do H da Homio e a mesma linha de base.
- A letra vem de `assets/fontes/cormorant-garamond-stay.woff2` (2 KB), que só tem as
  letras de "Stay". Outra palavra nessa letra pede um arquivo novo.
- **No site da Homio não aparece sozinha.** O cabeçalho daqui é uma prévia do cabeçalho
  do site, e o pacote não o leva. Ter "Stay" lá pede uma mudança no cabeçalho do site,
  que só se faz com a liberação do dono do projeto.

## O nome do tópico em par com o título (24/12/2026)

**Pedido do usuário**: tirar o losango e a bolinha de todos os tópicos e subtópicos,
aumentar a letra e trabalhar a dupla de título e subtítulo, como no título do topo.

- O nome do tópico (classe `.tarja`) continua na **Montserrat**, a letra da Homio
  (escolha dele, depois de uma versão na Cormorant), na cor da marca. Eram 12 px em
  caixa alta; agora são de 20 a 26 px nos tópicos e de 17 a 20 px nos subtópicos. No
  celular, a partir de 16 px. Fica colado no título.
- O título das seções cresceu: até 50 px (eram 44).
- As linhas "Reserva → Pós-estadia" e "No improviso → Com a Homio Stay" perderam as
  bolinhas e a caixa alta, e cresceram de 12 para 15 a 17 px.

## A letra mora no projeto

O arquivo é `assets/fontes/cormorant-garamond-italico.woff2` (39 KB, só o conjunto
latino, pesos 500 a 600), com a licença OFL ao lado.

- A página avulsa não pede nada a terceiros por causa dela.
- No site da Homio, a letra viaja dentro do pacote (`public/homio-stay/`) e o
  `@font-face` vai no CSS do pacote: nada muda no `index.html` do site.
- Aberta direto do disco (`file://`), o Chrome barra a letra e o grifo cai para Georgia
  itálica. Pelo Live Server, pela Vercel ou pelas ferramentas de `scripts/` (que servem
  a pasta numa porta local), aparece certa.

## O que não veio do Aura

A Plus Jakarta Sans (texto corrido do Aura) e a JetBrains Mono. O site do Aura declara
as três famílias, mas não carrega os arquivos: lá, quem não tem as letras instaladas vê
as de reserva.
