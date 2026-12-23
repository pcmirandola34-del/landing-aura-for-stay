# Tipografia: Montserrat e a serifada do Aura (23/12/2026)

**Decisão do usuário**, entre três opções: Montserrat em tudo, como no site da Homio, e
a **Cormorant Garamond** (a letra de título do Aura) só no destaque de cada título.

## Como ficou

- **Montserrat** (400 a 800) em toda a página: títulos em 800, parágrafo em 500.
- **Cormorant Garamond itálica** (600) apenas na classe `.grifo`, que marca uma
  expressão por título: "Homio Stay.", "operação", e as demais já marcadas no HTML. Não
  se cria grifo novo em texto corrido, botão ou desenho.
- A serifada é um pouco maior que o resto do título (`1.16em`) porque tem o olho menor
  que o da Montserrat no mesmo corpo.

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
