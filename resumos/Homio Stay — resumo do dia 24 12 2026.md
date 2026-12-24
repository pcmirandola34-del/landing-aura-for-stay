# Homio Stay: resumo do dia 24/12/2026

Escrito em 24/12/2026, no fim da manhã (horário de Brasília), depois da mudança
da seção do problema e da rodada de conferências. Os números da rodada estão no
`ENTREGA.md`, seção 8.

## Visão geral

A Homio Stay é o Aura for Stay (auraforstay.com.br), o sistema de gestão para
pousadas e aluguel por temporada, com nome novo. A landing page dela foi
construída em 23/12/2026. Em 24/12/2026 chegou o primeiro retorno de quem viu a
página: a seção "O problema" estava confusa, porque mostrava as cinco situações
e os três depoimentos ao mesmo tempo. Ela foi refeita para mostrar um problema e
uma solução por vez.

- **Pasta do projeto:** `C:\Users\paulo\OneDrive\Desktop\landing-aura-for-stay`.
- **Repositório:** <https://github.com/pcmirandola34-del/landing-aura-for-stay>,
  público.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de
  build. Abre pelo Live Server do VS Code.
- **O que não foi feito, de propósito:** nada foi enviado ao repositório do site
  da Homio, e o ramo `pagina-homio-stay` não foi criado. A proibição do dono do
  projeto continua valendo. A página também não foi publicada na Vercel. As
  mudanças do dia estão gravadas no GitHub, na `main`.
- **Estado completo do projeto:** no `ENTREGA.md` e no `TAREFAS.md`. Este resumo
  conta o dia e aponta para eles.

## Linha do tempo do dia

Mais recente primeiro:

| Hora | Pedido ou passo | O que foi entregue |
| --- | --- | --- |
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

## Arquivos novos

| Arquivo ou pasta | O que é |
| --- | --- |
| `decisoes/problema-e-solucao.md` | o pedido, o antes e o depois, o porquê e a tabela das cinco soluções com a origem de cada frase |
| `resumos/Homio Stay — resumo do dia 24 12 2026.md` | este resumo |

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

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 4. O que mudou neste dia, pelo
Live Server:

- **Problema e solução:** rolar até "Gerir uma hospedagem no improviso cansa".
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

**Ainda não conferido:** Safari, iPhone e Android de verdade, Firefox com
janela, leitor de tela e impressão em papel, como no resto da página.

## Pendências

Numeradas como no `TAREFAS.md`.

### Deste dia

- 0.8 Quem pediu a mudança ver como a seção ficou.
- 1.12 Aprovar a legenda e as cinco soluções. Três pontos a olhar: o par 02
  junta duas ferramentas do plano Max; o 03 cita o channel manager, que é um
  módulo adicional; o 04 responde ao "sócio" com a extranet do proprietário.
- 1.3 Aprovar o inglês desses textos.

### As de antes, que continuam

- 1.11 Instalar o Node no computador.
- 1.1 A fonte da frase dos 70%, ou a troca dela.
- 1.2, 1.4 a 1.8 e 1.15 Rótulos de exemplo, fotos dos depoimentos, email,
  prints, a barra "AURA powered by Homio", o domínio de exemplo e a tela do
  financeiro em inglês.
- 1.9 e 1.10 Liberar o ramo `pagina-homio-stay` e publicar na Vercel.
- 0.1 a 0.6 Firefox com janela, Safari, celulares de verdade, leitor de tela,
  papel e a rolagem no celular lento.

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

## Glossário

Termos deste resumo, em ordem alfabética. O glossário completo está no resumo de
23/12/2026.

| Termo | O que é |
| --- | --- |
| Channel manager | O módulo que sincroniza calendário e tarifas com os canais de venda, como Airbnb e Booking |
| Defeito plantado | Um erro posto de propósito numa cópia da página, para ver se a ferramenta de conferência acusa |
| Extranet do proprietário | A área em que o dono do imóvel acompanha ocupação, receita e repasses |
| Fecho | A frase que encerra a lista de situações e faz a passagem para os depoimentos |
| Fio | A linha vertical que liga um número ao seguinte, na Plataforma e nos pares |
| Housekeeping | A rotina de limpeza e arrumação das unidades |
| Legenda | A linha em cima dos pares que diz o que é cada lado: "No improviso" e "Com a Homio Stay" |
| Par | Uma situação do improviso e a ferramenta que a resolve, na mesma linha |
| Tarja | O rótulo curto, em caixa alta, com um losango na frente |
| `.tmp/` | Pasta do que as ferramentas geram (fotos, relatórios), fora do git |
