# Os botões dos planos abrem o checkout do Aura (23/12/2026)

**Decisão do usuário.** Cada plano tem um botão que abre, em outra aba, a tela de
assinatura que já existe:

- Start: `https://www.auraforstay.com.br/checkout?plano=start`
- Core: `https://www.auraforstay.com.br/checkout?plano=core`
- Max: `https://www.auraforstay.com.br/checkout?plano=max`

## Por quê

O checkout do site da Homio só conhece os planos da Homio. O do Aura já vende os três
planos, com cartão e Pix, e é o caminho mais curto até a página estar no ar.

## O que isso traz junto

- **O visitante troca de marca no meio do caminho.** Ele clica em "Homio Stay" e cai
  numa tela "Aura for Stay". Por isso a nota abaixo dos planos diz: "A contratação
  acontece no checkout do Aura for Stay, o nome anterior da Homio Stay." O botão avisa
  o leitor de tela: ", no checkout, em outra aba".
- **O checkout abre com cobrança anual marcada.** A landing mostra o preço por mês em
  destaque e o anual logo abaixo, para os dois números baterem com o que a pessoa vai
  ver.
- **O channel manager não se contrata pelo checkout** (o bloco de adicionais está
  escondido lá). A landing diz o preço (R$ 97) e não promete contratação na hora.
- **Termos e Privacidade do checkout dão 404.** Não é desta página, mas é o destino dos
  botões: está no [TAREFAS.md](../TAREFAS.md).

## Quando mudar

Quando o checkout ganhar o nome Homio Stay ou passar para o site da Homio: trocar os
três endereços no `index.html`, a lista de endereços externos permitidos em
`scripts/site-novo/html.cjs` e a conferência de links em `scripts/conferir/roteiro.js`,
e tirar a nota abaixo dos planos.
