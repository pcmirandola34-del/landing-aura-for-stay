# O botão de idioma troca o idioma desta página

Decidido em 23/12/2026, a pedido do dono do projeto.

## O que estava errado

A página avulsa leva uma réplica do cabeçalho do site da Homio. Na réplica, o
botão "EN" tinha o endereço fixo `https://www.homio.com.br/en`: quem clicava saía
da landing e caía na página inicial do site da Homio, em inglês. O pedido do dono
do projeto foi direto: o botão é só para alterar o idioma da página.

## O que foi feito

A página ganhou uma versão em inglês própria, em `en/index.html`, e o botão passa
de uma para a outra:

- no `index.html`, o botão mostra "EN" e leva a `en/index.html`;
- no `en/index.html`, o botão mostra "PT" e volta a `../index.html`;
- vale para os dois botões: o da barra e o do menu do celular;
- quem troca no meio da leitura continua na mesma seção, sem animação. O
  `interface/chegada.js` guarda a seção e a parte dela que já passou, e não a
  rolagem em pixels, porque o texto em inglês tem outra altura;
- sem JavaScript o botão funciona do mesmo jeito, só que a outra página abre do
  topo.

## Por que uma segunda página, e não trocar o texto com JavaScript

1. **É o arranjo do site da Homio.** Lá a landing vai morar em dois endereços,
   `/stay` e `/en/stay`. A página avulsa passa a se comportar igual.
2. **Funciona sem JavaScript**, que é regra da página.
3. **Um dicionário só.** O inglês das seções é o de
   `scripts/site-novo/textos.cjs`, o mesmo que vai no pacote do site. Trocar o
   texto no navegador pediria mandar o dicionário inteiro para o visitante e
   manter uma segunda forma de aplicá-lo.
4. **O sistema de interface liga do zero já no idioma certo.** A conta da
   comissão, por exemplo, escreve "R$ 1,500" na página em inglês sem código a mais.

## O que isso custa

- `en/index.html` é um arquivo **gerado**. Não se edita à mão. Mudou o
  `index.html`, o dicionário ou um desenho de ficha: rodar
  `node scripts/idioma/ingles.cjs`. A conferência
  (`node scripts/conferir/conferir.cjs`) acusa quando ele fica para trás.
- O inglês do que só existe na página avulsa (o `<head>`, a réplica do cabeçalho
  e o rodapé) mora em `scripts/idioma/avulsa.cjs`. O menu repete o inglês que o
  site da Homio publica.
- Os outros itens do menu da réplica continuam levando ao site da Homio, que é o
  papel deles. Na página em inglês, levam à versão `/en` de lá.
- O checkout do Aura só existe em português: quem clica num plano na página em
  inglês cai num checkout em português (TAREFAS 3.6).

## No site da Homio

Nada muda. Lá o cabeçalho é o do próprio site, e o botão de idioma dele já troca
`/stay` por `/en/stay`. A réplica, o `en/index.html` e o `scripts/idioma/` não vão
no pacote.

## Como provar

`node scripts/idioma/provar.cjs` clica no botão no Chrome sem janela: ida e volta
no computador e no celular, no meio da leitura, sem JavaScript e com a página
aberta do disco. Em 23/12/2026: 27 de 27 conferências passaram.
