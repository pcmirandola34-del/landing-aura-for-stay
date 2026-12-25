# Ferramentas da Homio Stay

Programas que abrem a página no Chrome sem janela (um deles no Firefox, e outro
em todos os navegadores do computador) e dizem se ela está certa. Nenhum deles
faz parte da página: a página é o `index.html` com o `css/style.css`, sem etapa
de build.

## O que é preciso ter

- **Node 20 ou mais novo.**
- **Google Chrome** instalado. O caminho dele mora só em `scripts/chrome.cjs`. Para
  usar outro navegador: `CHROME="C:/caminho/chrome.exe" node scripts/...`
- **Firefox**, só para o `firefox/firefox.cjs` e para a medição em vários
  navegadores. Sem ele, as outras ferramentas rodam do mesmo jeito.
- **Outros navegadores**, só para o `navegadores/navegadores.cjs`: ele usa o
  Chrome, o Edge e o Firefox que estiverem instalados, e o `navegadores/baixar.cjs`
  traz os demais para a pasta temporária do sistema, sem instalar nada.
- Uma vez neste computador:

```sh
npm install --prefix scripts/sonda       # o puppeteer-core, que comanda o Chrome
npm install --prefix scripts/site-novo   # o leitor de HTML do gerador do pacote
npm ci --prefix scripts/navegadores      # só para medir no WebKit, o motor do Safari
```

Todos rodam de qualquer pasta. Relatórios e fotos saem em `.tmp/`, que fica fora do git.

## Antes de entregar uma mudança

Nesta ordem, do mais rápido ao mais demorado. Um programa por vez: vários medem
tempo, e dois Chromes juntos atrasam os quadros um do outro.

1. `node scripts/desenhos/desenhos.cjs --conferir`
2. `node scripts/idioma/ingles.cjs` (refaz a página em inglês; a conferência acusa se ela ficar para trás)
3. `node scripts/texto/texto-da-pagina.cjs`
4. `node scripts/conferir/conferir.cjs --leitura` (durante o trabalho, a cada mudança de texto ou de HTML)
5. `node scripts/conferir/conferir.cjs`
6. `node scripts/varrer/varrer.cjs`
7. `node scripts/varrer/casos.cjs`
8. `node scripts/sonda/sonda3.cjs larguras`
9. `node scripts/site-novo/gerar.cjs` e, com a cópia do site, `node scripts/site-novo/provar.cjs <pasta do site>`

Se um item de movimento falhar com o computador ocupado, repetir antes de mexer no
código. Mexeu numa ferramenta? Rodar `node scripts/conferir/plantados.cjs` antes
de confiar nela.

## Conferência: saem com código 1 quando acham problema

| Ferramenta | O que responde | Como se roda | Demora |
| --- | --- | --- | --- |
| `conferir/conferir.cjs` | O combinado funciona? Estrutura, dados do Aura (preços, prazos, depoimentos, perguntas), o que não pode aparecer, links, cada seção, celular, reduzir movimento, sem JavaScript | `node scripts/conferir/conferir.cjs` | 4 a 5 min |
| a mesma, só a leitura | Estrutura, dados do Aura, proibidos e links, sem esperar movimento | `node scripts/conferir/conferir.cjs --leitura` | 5 a 15 s |
| `varrer/varrer.cjs` | Há defeito em alguma largura? Erro de JavaScript, transbordo, texto cortado, bloco escondido, contraste, alvo de toque, foco sem marca, estrutura | `node scripts/varrer/varrer.cjs` (nove larguras) ou `... 390,1440` | 2 a 4 min |
| `varrer/casos.cjs` | A página aguenta o uso real? Teclado, celular deitado, alto contraste, impressão, voltar, link quebrado, sem JavaScript, celular lento, imagem do link | `node scripts/varrer/casos.cjs`; `--lista` mostra os casos | 3 a 4 min |
| `sonda/sonda3.cjs larguras` | Em que largura a página transborda ou corta texto, de 1920 a 280 px, e onde a letra dá salto | `node scripts/sonda/sonda3.cjs larguras` | 1 min |
| `texto/texto-da-pagina.cjs` | O texto da página, corrido: palavras por seção, frases repetidas, travessão, nome antigo | `node scripts/texto/texto-da-pagina.cjs` | 1 s |
| `desenhos/desenhos.cjs --conferir` | Os desenhos das fichas no `index.html` são os de `fichas.cjs`? | `node scripts/desenhos/desenhos.cjs --conferir` | 1 s |
| `idioma/provar.cjs` | O botão de idioma troca o idioma desta página? Clica nele: ida e volta no computador e no celular, no meio da leitura (tem de continuar na mesma seção), sem JavaScript e do disco | `node scripts/idioma/provar.cjs` | 1 min |
| `idioma/ingles.cjs --conferir` | O `en/index.html` é o que sai do `index.html` e do dicionário de hoje? | `node scripts/idioma/ingles.cjs --conferir` | 1 s |
| `firefox/firefox.cjs` | A página funciona no Firefox? Abre o Firefox sem janela (o caminho dele mora nesse arquivo; `FIREFOX="C:/caminho/firefox.exe"` troca) em 1366 e 390 px, em português e em inglês: erro de JavaScript, transbordo, letra, grifo de título partido em duas linhas, mapa do topo, conta da comissão, dúvidas, carrossel, planos e botão de idioma. Depois fotografa tela por tela em `.tmp/firefox/`, para olhar | `node scripts/firefox/firefox.cjs`; `--ingles` ou `--portugues` para uma página só; `--sem-fotos`; `--medir "conta"` imprime uma medida avulsa, como o `sonda/medir.cjs` faz no Chrome | 3 a 6 min (sem fotos: 2 a 3 min) |
| `conferir/plantados.cjs` | As ferramentas acima acusam um defeito quando ele existe? Planta dezesseis defeitos, um por vez, em cópias da página, e roda uma cópia sem defeito como controle | `node scripts/conferir/plantados.cjs`; `--lista` mostra os defeitos | 6 min |

## Medida e foto: só informam

| Ferramenta | O que responde | Como se roda | Demora |
| --- | --- | --- | --- |
| `foto.cjs` | Como a página ficou? Foto da janela, por seção ou da página toda | `node scripts/foto.cjs --largura 390 --altura 844 --seletor "#planos"` | 10 s |
| `sonda/sonda3.cjs` (outros casos) | A entrada do topo quadro a quadro, a contagem dos números, voltar pelo navegador, custo da rolagem | `node scripts/sonda/sonda3.cjs entrada,contagem,voltar,rolagem` | 1 min |
| `sonda/calendario.cjs` | O pisca do calendário do topo, com o mouse de verdade: o rodízio dos canais, a reserva apontada e a volta. Fotografa cada momento em `.tmp/calendario/` | `node scripts/sonda/calendario.cjs` | 20 s |
| `sonda/fps.cjs` | Quadros por segundo do calendário do topo com o mouse andando, em uma ou mais versões alternadas | `node scripts/sonda/fps.cjs [pasta de antes] .` | 30 s por versão |
| `sonda/peso.cjs` | Quanto a página pesa em cada seção: quadros por segundo, trabalho por tipo, animações fora da tela | `node scripts/sonda/peso.cjs [largura] [lentidão]` | 1 min e meio |
| `sonda/aparelhos.cjs` | Como fica em cada celular da lista do Chrome: sobra, menor letra, toque, texto na borda, palavra partida | `node scripts/sonda/aparelhos.cjs` (16 aparelhos) ou `... se,12pro --sem-fotos` | 6 min (abre dois Chromes) |
| `sonda/medir.cjs` | Uma conta avulsa dentro da página, numa largura (largura de um texto, cor calculada) | `node scripts/sonda/medir.cjs 1440 claro "document.querySelector('.titulo').offsetWidth"` | 10 s |
| `sonda/recorte.cjs` | Um elemento de perto, ampliado | `node scripts/sonda/recorte.cjs ".conta" conta 390 claro 3` | 10 s |
| `sonda/pdf-foto.cjs` | O que sai no papel: uma foto por folha do PDF da impressão | `node scripts/sonda/pdf-foto.cjs .tmp/varrer/impressao.pdf` | 20 s |

## Fazem ou refazem arquivos

| Ferramenta | O que faz | Como se roda | Demora |
| --- | --- | --- | --- |
| `idioma/ingles.cjs` | Refaz a página em inglês, `en/index.html`: o `index.html` com o inglês de `site-novo/textos.cjs` (seções) e de `idioma/avulsa.cjs` (cabeçalho, rodapé e `<head>`). Para se um texto ficou sem inglês | `node scripts/idioma/ingles.cjs` | 1 s |
| `idioma/copia.cjs` | Faz na pasta temporária uma cópia em que o `index.html` é o inglês, para o `varrer.cjs` e o `sonda3.cjs` medirem o layout em inglês com `--pasta` | `node scripts/idioma/copia.cjs` | 1 s |
| `desenhos/desenhos.cjs` | Grava no `index.html` os desenhos das fichas de Ferramentas, escritos em `fichas.cjs`; `--galeria`, `--foto` e `--tira` fotografam | `node scripts/desenhos/desenhos.cjs` | 1 s (fotos: 15 s) |
| `marca/previa-do-link.cjs` | A imagem do link compartilhado, 1200 × 630 px, a partir do topo da página | `node scripts/marca/previa-do-link.cjs --saida=.tmp/marca/previa.jpg` | 15 s |
| `marca/tela-em-ingles.cjs` | A tela do financeiro em inglês (`assets/telas/financeiro-en-*.webp`): parte da captura real e troca só as palavras e o formato dos números. Precisa de internet, para buscar as letras. `--conferir` grava em `.tmp/tela-en/` a captura e a reprodução lado a lado | `node scripts/marca/tela-em-ingles.cjs` | 30 s |
| `marca/reduzir-imagem.cjs` | Reduz uma imagem da marca, em PNG | ver o começo do arquivo | 5 s |
| `marca/reduzir-foto.cjs` | Reduz uma foto ou captura de tela, em WebP ou JPEG | ver o começo do arquivo | 5 s |
| `marca/desfocar-fundo.cjs` | Desfoca o fundo de um retrato (a página ainda não usa) | ver o começo do arquivo | 5 s |
| `site-novo/gerar.cjs` | Refaz o pacote React da landing para o site da Homio; `--conferir` só diz se está em dia | `node scripts/site-novo/gerar.cjs` | ver `site-novo/LEIA-ME.md` |
| `site-novo/provar.cjs` | Prova a landing dentro de uma cópia do site, com o build feito | `node scripts/site-novo/provar.cjs <pasta do site>` | ver `site-novo/LEIA-ME.md` |

## A página em vários navegadores

O `navegadores/navegadores.cjs` faz por automação o que se faria à mão nas
ferramentas de desenvolvedor: abre a página em cada navegador, escolhe o modelo
do celular, conta os quadros por segundo e usa a página do começo ao fim, sempre
pelo mesmo roteiro. Mede e fotografa: não conserta nada. O que cada número vale
está em `decisoes/navegadores.md`.

| Ferramenta | O que responde | Como se roda | Demora |
| --- | --- | --- | --- |
| `navegadores/navegadores.cjs` | A página roda bem em cada navegador? Chrome, Edge e Firefox, se instalados, e os que o `baixar.cjs` traz (Brave, Opera, Vivaldi, LibreWolf, Zen e o WebKit, que é o motor do Safari). Em cada um, como computador e como três celulares: quadros por segundo em cada momento, cada movimento conferido e uma rodada com "reduzir movimento". Sai com código 1 se uma conferência falhar | `node scripts/navegadores/navegadores.cjs` (todos, na página desta pasta); `chrome,firefox` escolhe; `--aparelhos computador,pixel-7`; `--site https://endereco/` mede a página publicada; `--janela` abre a janela; `--lista` mostra o que há | 2 a 3 min por navegador e aparelho |
| a mesma, tela por tela | Como a página inteira fica em cada navegador? Desce de tela em tela, do topo ao rodapé, conta os quadros de cada parada e fotografa | `node scripts/navegadores/navegadores.cjs chrome,firefox,webkit --aparelhos computador,pixel-7 --telas` | 1 min e meio por navegador e aparelho |
| `navegadores/roda.cjs` | A rolagem anda para trás sozinha? Desce a página com a roda do mouse, devagar e depressa, no Chrome, no Firefox e no WebKit, e conta cada passo para cima que ninguém pediu. Sai com código 1 se houve recuo | `node scripts/navegadores/roda.cjs` (a página desta pasta); `webkit` escolhe; `--site https://endereco/`; `--sem-ancora` desliga a âncora de rolagem do navegador na página aberta; `--css "regra"` prova um conserto; `--controle` mede numa página em branco | 1 min e meio por navegador |
| `navegadores/plantado.cjs` | A roda do mouse e a rodada de tela em tela acusam uma rolagem que recua? Planta o recuo numa cópia da página, na pasta temporária do sistema, e roda as duas no Chrome. Sai com código 1 se alguma não acusou | `node scripts/navegadores/plantado.cjs` | 7 min e meio |
| `navegadores/saidas.cjs` | Os endereços para onde a página manda o visitante respondem? O checkout do Aura, a agenda da Homio e os links do cabeçalho e do rodapé. Não clica nem preenche nada | `node scripts/navegadores/saidas.cjs --site https://endereco/` | menos de 1 min |
| `navegadores/baixar.cjs` | Traz os navegadores que não estão instalados para a pasta temporária do sistema, conferindo a origem de cada um (cerca de 940 MB de download, 2,6 GB no disco). `--apagar` tira tudo | `node scripts/navegadores/baixar.cjs todos` | depende da internet |

Um navegador por vez, com o computador livre e sem rodar outro comando enquanto
ele mede: um comando junto já derrubou uma medida de 59 para 11 quadros por
segundo. O resultado fica em `.tmp/navegadores/<origem>/resumo.txt`, com os
navegadores lado a lado, e as fotos, na pasta temporária do sistema
(`homio-stay-navegadores/_fotos/`).

## Outra cópia da página

Toda ferramenta que usa `scripts/chrome.cjs` aceita `--pasta <caminho>` (ou a
variável `HOMIO_PASTA`): passa a olhar a página que está nessa pasta e grava os
relatórios na `.tmp` dela. Serve para comparar o antes e o depois de uma mudança
e é como o `plantados.cjs` prova as ferramentas sem tocar no `index.html` de verdade.

```sh
node scripts/varrer/varrer.cjs 390,1440 --pasta C:/Temp/copia
```

## Como ler as saídas

- `conferir`: cada linha diz `ok`, `FALHOU` ou `AVISO` (parte ainda não feita, que não derruba a rodada).
- `varrer`: uma linha por achado, com o tipo, a largura e o elemento. Nem todo achado é defeito: o começo de `varrer/varredura.js` diz o que cada tipo mede e o que fica de fora.
- `casos`: cada medida diz `ok`, `DEFEITO` ou `nota`. Nota é só um número ou uma pendência combinada, e não derruba a saída. Hoje a imagem do link (`og:image`) é nota: a página já tem endereço público, e falta pôr a linha no `<head>` (`TAREFAS.md`, 2.2). Quando a linha entrar no `<head>`, o caso passa a conferir sozinho o endereço, o arquivo e o tamanho.
- `navegadores`: o `resumo.txt` traz a tabela por navegador e aparelho (conferências certas, a menor medida de quadros por segundo e onde), depois os quadros por segundo de cada momento, navegador ao lado de navegador, o que falhou, a rodada de tela em tela, se houve, e as notas de cada navegador. Um asterisco marca o momento medido com o processador disputado, e "MÁQUINA OCUPADA", a medida que começou ou terminou assim: nos dois casos, repetir antes de concluir.
- Onde os dados do Aura estão escritos: `DADOS_DO_AURA`, no começo de `conferir/roteiro.js`. Mudou preço, prazo ou depoimento: mudar lá e no `index.html`.
