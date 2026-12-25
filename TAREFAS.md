# Tarefas da Homio Stay

Lista de execução: só o que **ainda falta**. Cada item é uma tarefa que uma
pessoa começa e termina. Quando fecha, sai daqui. O que existe e o que já foi
conferido está no [ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é uma
resposta do dono do projeto ou do time, `material` é algo que o dono do projeto
fornece, `Aura` depende de quem cuida do site e do checkout do Aura,
`site da Homio` mexe em arquivos do repositório do site, `conferência` é olhar
no navegador ou no aparelho, `operação` é máquina ou conta.

**Tamanho**: P até 2 horas, M meio dia, G um dia ou mais.

Última atualização: 24/12/2026, quando a seção do problema passou a mostrar um
problema e uma solução por vez (entraram textos novos na 1.12 e na 1.3) e, à
noite, a página publicada foi medida em nove navegadores (fechou a 1.10, mudaram
a 0.1, a 0.2 e a 0.3, e entraram a 1.16, a 2.3 e a 2.4). A página foi construída
em 23/12/2026. **Quase tudo o que sobrou aqui depende de uma resposta, de uma
aprovação, de um material ou de um aparelho.**

---

## Por onde continuar

1. **1.11**: instalar o Node no computador. Sem ele nenhuma ferramenta roda.
2. **1.2**, **1.3** e **1.12**: aprovar os rótulos de exemplo, o inglês e os
   textos escritos para a página.
3. **1.1**: a fonte da frase dos 70%, ou a troca dela. É a única afirmação da
   página sem origem.
4. **1.15**: aprovar a tela do financeiro em inglês, que é uma reprodução da
   tela real.
5. **0.2** e **0.3**: abrir a página no Safari e em celulares de verdade. Em
   24/12/2026 ela foi medida em nove navegadores, imitando celular, e passou em
   todos ([ENTREGA.md](ENTREGA.md), seção 8), mas aparelho de verdade ninguém
   usou. Do Firefox sobra a **0.1**, que é olhar de gente. No celular, reparar
   na rolagem (**0.6**).
6. **1.9**: liberar o ramo `pagina-homio-stay`. Só depois dele vêm a **3.1**, a
   **3.2** e a **3.3**.
7. **1.16**: decidir quando as mudanças do fim da tarde de 24/12/2026 vão para a
   `main`. A Vercel publica o que está lá, e a página publicada ainda é a de
   antes delas.

## Fase 0. Conferir

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 0.1 | Abrir a página num Firefox de verdade, com as extensões de quem usa, e no Firefox do Android, do topo ao fim. Por automação ele já passou: em 23/12/2026 com `node scripts/firefox/firefox.cjs` (70 de 70, em 1366 e 390 px, nos dois idiomas) e em 24/12/2026 com a janela aberta (52 de 52 conferências e 60 quadros por segundo no computador). Falta o olhar de gente, com o mouse e com o dedo. Reparar, girando a roda do mouse depressa, se a página dá pequenos passos para trás (2.3). Aproveitar para apagar as pastas de perfil que os testes deixaram na pasta temporária do Windows (`puppeteer_dev_chrome_profile-*`, `puppeteer_dev_firefox_profile-*` e `homio-firefox-teste-*`: em 24/12/2026 eram 38 pastas, cerca de 1 GB. A medição em nove navegadores não deixa nenhuma, porque apaga o perfil que cria) | conferência | P | livre |
| 0.2 | Abrir a página no Safari, num Mac ou num iPhone, do topo ao fim. Em 24/12/2026 ela passou no WebKit, que é o motor do Safari, na versão para Windows: a letra do destaque dos títulos, as cores feitas com `color-mix`, a conta e o carrossel funcionaram. Essa versão não diz a velocidade nem desenha o 3D do calendário: reparar nos dois, e no toque. Reparar também se a página dá pequenos passos para trás enquanto se rola: no WebKit de teste ela recua de 2 a 32 px quando um bloco entra na tela, e as tabelas públicas de compatibilidade dizem que o Safari que já chegou aos aparelhos ainda não tem o recurso que causa isso (2.3) | conferência | P | um Mac ou iPhone |
| 0.3 | Abrir a página num iPhone e num Android de verdade, em pé e deitado: o toque nos botões, o arrastar do carrossel e do controle da diária com o dedo, a barra de endereço que encolhe e a letra dos desenhos (no celular a menor tem perto de 9 px) | conferência | P | livre: a página está em <https://homiostay.vercel.app> (a versão nova, só depois da 1.16) |
| 0.4 | Ouvir a página com um leitor de tela (NVDA no Windows, VoiceOver no iPhone). Em especial: o preço dos planos (os trechos "R$", "147" e "por mês" são três pedaços separados por espaço: ver se saem como uma frase só), a conta da comissão pelo controle, as dúvidas, os botões dos planos, que avisam ", no checkout, em outra aba", e o botão de idioma | conferência | P | livre |
| 0.5 | Imprimir a página em papel. O PDF foi gerado e fotografado (13 folhas, todas com tinta); nenhuma folha saiu de uma impressora | conferência | P | livre |
| 0.6 | Dar folga à rolagem no celular lento, ou decidir que está bom. A medida limpa foi feita na noite de 23/12/2026, com o jogo fechado: em 1440 px a página rola a 60 quadros por segundo, e a versão de antes e a de depois da última mudança medem o mesmo, então a página não ficou mais pesada. Mas `node scripts/varrer/casos.cjs rolagem` (390 px, processador quatro vezes mais lento) fica na beira do critério: de 27 a 30 ms por quadro em média, com cerca de 10% dos quadros acima de 50 ms, ora passando, ora acusando. Quase um terço do tempo vai em layout e estilo. O primeiro passo é ver num celular modesto de verdade (0.3) se a rolagem incomoda; se incomodar, procurar o que refaz o layout durante a rolagem | conferência e site | M | 0.3 |
| 0.8 | Olhar de gente: o dono do projeto rolar a página inteira no computador e no celular e dizer o que não ficou bom. Em 24/12/2026 veio o primeiro retorno, sobre a seção do problema, que foi refeita em pares de problema e solução ([decisão](decisoes/problema-e-solucao.md)): falta quem pediu ver como ficou. As outras seções ainda esperam esse olhar. As fotos da medição em nove navegadores, de 24/12/2026, deixaram uma lista de pontos de acabamento para ele ([ENTREGA.md](ENTREGA.md), seção 8, "Em nove navegadores") | conferência | P | livre |

## Fase 1. O que o dono do projeto precisa fornecer ou decidir

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 1.1 | Achar a fonte da frase "Cerca de 70% das hospedagens ainda operam sem sistema.", do cartão final, ou trocar a frase. Ela é do site do Aura, que não diz de onde vem o número. Enquanto não houver fonte, a página não deve ir ao ar com ela ([dados](decisoes/dados-do-aura.md)) | decisão e texto | P | livre |
| 1.2 | Aprovar os rótulos de exemplo de dentro dos desenhos: nomes de chalé e de hóspede, datas, valores e percentuais. A lista completa está no [ENTREGA.md](ENTREGA.md), seção 7 | texto | P | livre |
| 1.3 | Aprovar a versão em inglês (`scripts/site-novo/textos.cjs`, nas fichas `scripts/desenhos/fichas.cjs`, e o cabeçalho e o rodapé da página avulsa em `scripts/idioma/avulsa.cjs`). Uma pergunta das dúvidas ficou com o inglês que o Aura publica e soa torta: "Does the own website replace my current site?". Dá para ler tudo na própria página: abrir o `index.html` e clicar em "EN" no menu. Onde o português é do Aura, o inglês é o que o Aura publica, com ajustes; o resto é tradução nossa. Escolhas a ver de perto: "Features" para "Ferramentas", "Add-on" para "Adicional", o título dos planos ("No fine print. No billing surprises.") e o título de busca em inglês. Desde 24/12/2026 entram também a legenda e as cinco soluções da seção do problema ("Improvising", "With Homio Stay" e as frases de cada cartão) | texto | P | livre |
| 1.4 | Mandar a foto dos três depoimentos (Fabrício Decuzzi, Eduardo Marianelli e Julio Lira) e confirmar que a autorização de cada um vale também para o site da Homio. Hoje a página mostra a inicial do nome no lugar da foto ([decisão](decisoes/depoimentos-literais.md)) | material | P | os três |
| 1.5 | Dizer qual email de contato usar. O Aura publica um endereço pessoal de Gmail, que não combina com uma página da Homio: por isso a página só tem o WhatsApp | decisão | P | livre |
| 1.6 | Mandar prints melhores do sistema: calendário, housekeeping, extranet do proprietário e site próprio. O site do Aura só publica dois prints, e um deles mostra uma tela vazia. Com prints bons, os desenhos da Plataforma e das Reservas diretas podem dar lugar a telas reais | material | M | livre |
| 1.7 | Decidir se a barra "AURA powered by Homio", que aparece na tela real do financeiro (frente 01 da Plataforma), fica à vista. A tela também tem travessões dentro da imagem. Dá para esconder a barra com um recorte, como já se faz no celular, ou trocar o print (1.6) | decisão | P | livre |
| 1.8 | Decidir o domínio de exemplo do desenho do site próprio: "suapousada.com.br", e "yourinn.com" no inglês. Os dois podem ser de alguém. A saída segura é um nome que não seja domínio de verdade | decisão | P | livre |
| 1.9 | **Liberar o ramo `pagina-homio-stay`** no repositório do site da Homio. Enquanto ele não disser que pode, ninguém cria ramo nem envia nada para lá ([decisão](decisoes/site-da-homio.md)). O ramo pode existir antes das aprovações; o que espera por elas (1.1, 1.2 e 1.3) é a página ir ao ar | decisão | P | livre |
| 1.11 | Instalar o Node no computador, versão 20 ou mais nova (nodejs.org, instalador comum). As ferramentas rodaram em 23/12/2026 com um Node portátil numa pasta temporária, que pode sumir. Depois: `npm install --prefix scripts/sonda` e `npm install --prefix scripts/site-novo` | operação | P | livre |
| 1.12 | Aprovar os textos escritos para esta página, que não estão no site do Aura: a nota do nome anterior junto dos planos, o título das ferramentas, a mensagem pronta do WhatsApp ("Olá! Quero conhecer a Homio Stay."), o rodapé e a página 404. A lista está no fim da seção 7 do [ENTREGA.md](ENTREGA.md). Desde 24/12/2026 entram a legenda "No improviso" e "Com a Homio Stay" e as cinco soluções da seção do problema: o nome da ferramenta e a frase de cada uma, que é a do Aura, encurtada. A tabela com as cinco, e os três pontos a olhar (o par 02 junta duas ferramentas do plano Max, o 03 cita o channel manager, que é adicional, e o 04 responde ao "sócio" com a extranet do proprietário), está em [decisoes/problema-e-solucao.md](decisoes/problema-e-solucao.md) | texto | P | livre |
| 1.13 | Decidir de que lugar do site da Homio o visitante chega a esta página. Ela entra fora do menu, como as páginas de segmento (ver 3.4) | decisão | P | livre |
| 1.14 | Decidir o que fazer com a letra pequena dos desenhos das fichas em telas médias. Em 1024 px, com três fichas por vez, o menor rótulo tem 9,4 px, e as setas cobrem cerca de 27 px do primeiro e do último desenho. As saídas: duas fichas por vez até uns 1180 px, ou as setas embaixo da fileira | decisão e site | P | livre |
| 1.15 | Aprovar a tela do financeiro em inglês. O sistema só existe em português, então a página em inglês mostra uma reprodução da tela real com os textos e os números traduzidos (`assets/telas/financeiro-en-*.webp`, feita por `node scripts/marca/tela-em-ingles.cjs`), com a legenda "System screen, translated". Para ver: abrir o `index.html`, clicar em "EN" e ir até a Plataforma, ou rodar a ferramenta com `--conferir`, que grava as duas telas lado a lado em `.tmp/tela-en/`. Uma escolha a confirmar: a inicial do círculo do usuário passou de "N" para "U" ("User Name"). Se o sistema ganhar inglês, trocar por um print de verdade. Se a reprodução não agradar, a saída é mostrar a tela em português também no inglês | decisão | P | livre |
| 1.16 | Decidir quando as mudanças do fim da tarde de 24/12/2026 (as cenas dos seis cartões de Reservas diretas, o título "Gerir no improviso cansa." e a conta que começa em R$ 1.000) vão para a `main`. A Vercel publica o que está na `main`: enquanto elas não forem gravadas e enviadas, <https://homiostay.vercel.app> mostra a página de antes. Na cópia desta pasta elas passaram no Chrome, no Firefox e no WebKit ([ENTREGA.md](ENTREGA.md), seção 8) | decisão | P | livre |

## Fase 2. Na página

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 2.2 | Pôr no `<head>` do `index.html` as linhas `og:url` e `og:image`, e gravar a imagem com `node scripts/marca/previa-do-link.cjs`. Hoje quem compartilha o link não vê imagem | site | P | livre: o endereço é <https://homiostay.vercel.app> |
| 2.3 | Decidir o que fazer com a rolagem que recua no WebKit e, em passos menores, no Firefox. Descendo com a roda do mouse, a página anda de 2 a 32 px para trás quando um bloco entra na tela: é a âncora de rolagem do navegador, que segue o bloco que está entrando ([decisão](decisoes/navegadores.md), "A rolagem que recua sozinha"). Duas saídas foram provadas na página aberta, sem mexer em arquivo: `overflow-anchor: none` no `html` e no `body` tira o recuo e desliga a âncora na página toda, em todos os navegadores; a mesma regra só nos blocos que entram (`[data-revelar]`) também tirou o recuo, no WebKit e no Firefox, e deixa a âncora valendo no que não está dentro deles. Antes de mexer, vale olhar com os olhos, porque a ferramenta mede a posição da rolagem, e não o que se percebe: no Firefox, girando a roda depressa (0.1), e no Safari de verdade (0.2), que pelas tabelas públicas ainda não tem esse recurso nos aparelhos. Depois de mudar o CSS, `node scripts/navegadores/roda.cjs` tem de sair sem recuo nos três motores | decisão e site | P | livre |
| 2.4 | Segurar "R$" e o número na mesma linha. No WebKit, como Pixel 7, o preço do channel manager se partiu: "Módulo adicional de R$" numa linha e "97 por mês" na outra. O espaço entre "R$" e o número é um espaço comum em todos os preços do `index.html`. Trocar por um espaço que não quebra (`&nbsp;`), ver se o gerador do pacote aceita ([ENTREGA.md](ENTREGA.md), seção 3) e acertar o mesmo texto em `scripts/site-novo/textos.cjs` | site e texto | P | livre |

## Fase 3. Site da Homio e checkout do Aura

| # | Tarefa | Onde | Tam. | Depende de |
| --- | --- | --- | --- | --- |
| 3.1 | Instalar o pacote no ramo, montar o site e provar no navegador (`node scripts/site-novo/provar.cjs`). O passo a passo está em [decisoes/site-da-homio.md](decisoes/site-da-homio.md) | site da Homio | M | 1.9, 1.11 |
| 3.2 | Etiqueta "stay" na agenda da Homio. Hoje os pedidos desta página caem na agenda geral, sem marca. Para separar, é preciso mexer em `components/BookingCalendar.tsx` e em `lib/ghl.js`, que ficam fora do pacote ([LEIA-ME](site-novo/LEIA-ME.md)) | site da Homio | P | 1.9 |
| 3.3 | Link para a página no menu do site. Fica em `constants.tsx` (`PRODUTO_ITENS`) e em `i18n/comum.ts`, também fora do pacote. Depende da 1.13 | site da Homio | P | 1.9, 1.13 |
| 3.4 | Avisar quem cuida do checkout do Aura: os links de Termos de Uso e de Política de Privacidade da tela de assinatura levam a páginas que não existem (404). A landing não aponta para eles, mas é para lá que os botões dos planos levam ([decisão](decisoes/checkout-do-aura.md)) | Aura | P | livre |
| 3.5 | Decidir o nome que o checkout mostra na troca de marca. Hoje o visitante clica em "Homio Stay" e cai numa tela "Aura for Stay", e a nota abaixo dos planos avisa. Quando o checkout ganhar o nome novo, ou passar para o site da Homio: trocar os três endereços e tirar a nota (os lugares estão na [decisão](decisoes/checkout-do-aura.md)) | decisão e Aura | M | livre |
| 3.6 | Ver em que idioma o checkout abre para quem vem de `/en/stay`. Ele só existe em português | Aura | P | livre |
| 3.7 | O channel manager não se contrata pelo checkout: o bloco de adicionais está escondido lá. A página diz o preço (R$ 97 por mês) e não promete contratação na hora. Falta dizer ao visitante como contratar, ou abrir o adicional no checkout | decisão e Aura | P | livre |
| 3.8 | Conferir os preços no dia de publicar. São os do site do Aura em 23/12/2026; se mudarem, o lugar único da conferência é a lista `DADOS_DO_AURA`, em `scripts/conferir/roteiro.js` | conferência | P | 1.11 |
| 3.9 | Decidir o destino da página avulsa quando a do site da Homio for ao ar: continuar fora da busca ou desligar. Duas páginas iguais na busca atrapalham uma à outra | decisão | P | 3.1 |
