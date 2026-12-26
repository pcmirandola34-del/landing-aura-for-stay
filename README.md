# Homio Stay

Landing page da **Homio Stay**, o sistema de gestão para pousadas, chalés, hotéis
boutique e aluguel por temporada que até aqui se chamava Aura for Stay
(auraforstay.com.br). O conteúdo é o que o Aura publica (textos, preços, perguntas
e depoimentos); o desenho, a letra e o sistema de interface são os do site da
Homio, como na landing irmã, a Homio Stones.

A página vai morar dentro do site da Homio (homio.com.br), em `/stay` e `/en/stay`.
Aqui ficam a versão avulsa dela, as ferramentas que a conferem e o pacote que a
leva para o site. HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de build.

**Nada foi enviado ao repositório do site.** O ramo de destino, `pagina-homio-stay`,
ainda não existe, e só o dono do projeto libera a criação dele
([por quê e como será](decisoes/site-da-homio.md)).

## Abrir

- Pelo Live Server do VS Code ("Go Live"): abre em <http://127.0.0.1:5500>.
- Ou direto do disco: abrir o `index.html` no navegador. Funciona, mas nesse modo
  o navegador pode barrar a letra do destaque dos títulos, que cai para Georgia
  itálica ([tipografia](decisoes/tipografia.md)).
- Publicada em <https://homiostay.vercel.app>, pelo dono do projeto. A Vercel
  serve o que está na `main`.

## Onde está cada coisa

| Pasta ou arquivo | O que tem |
| --- | --- |
| `index.html` | a página: as nove seções, os textos e a ordem dos scripts |
| `en/index.html` | a mesma página em inglês, para onde o botão "EN" do menu leva. É gerada por `node scripts/idioma/ingles.cjs`: não editar à mão |
| `404.html` | a página de endereço que não existe, para a Vercel |
| `css/style.css` | layout e componentes, numa folha só |
| `tema/` | as cores da página (um tema só, o claro), das cenas escuras e dos desenhos |
| `interface/` | sistema de interface: rolagem, entradas, molas, mapa do topo, conta da comissão, carrossel, dúvidas e adaptação à janela. No celular, também as abas e os pontos das listas que deslizam de lado, a altura da lista dos planos e o atalho de agendar |
| `celular/` | a arte do celular e do tablet: uma folha de estilo a mais, que vale em tela de até 960 px de largura, sobre o mesmo HTML. São duas artes, a do celular (até 640 px) e a do tablet (de 641 a 960 px) ([LEIA-ME](celular/LEIA-ME.md)) |
| `cabecalho-homio/` | réplica do menu do site da Homio, só para ver a página como ela fica lá |
| `assets/` | a letra do destaque dos títulos, as imagens da marca e a tela real do financeiro |
| `site-novo/` | o pacote da landing para o site da Homio. É gerado: não editar à mão ([LEIA-ME](site-novo/LEIA-ME.md)) |
| `scripts/` | ferramentas: conferência, varredura de defeitos, sondas, fotos, imagens, desenhos das fichas, página em inglês, medição em vários navegadores e gerador do pacote ([LEIA-ME](scripts/LEIA-ME.md)) |
| `vercel.json` e `.vercelignore` | a página na Vercel: fora da busca, e só ela sobe |
| `decisoes/` | as decisões do projeto, uma por arquivo, com data e motivo |
| `resumos/` | o resumo de cada dia de trabalho |

## Conferir

Precisa do Node (20 ou mais novo), do Chrome e, uma vez, de
`npm install --prefix scripts/sonda`. O computador em que a página foi feita não
tem o Node instalado: é preciso instalar antes ([TAREFAS.md](TAREFAS.md)).

```sh
node scripts/conferir/conferir.cjs    o combinado funciona? Inclui os dados do Aura
node scripts/varrer/varrer.cjs        transbordo, contraste, toque e foco
node scripts/varrer/casos.cjs         teclado, impressão, voltar, sem JavaScript
node scripts/idioma/ingles.cjs        refaz a página em inglês, depois de mudar texto
node scripts/firefox/firefox.cjs      a página no Firefox, nos dois idiomas
node scripts/navegadores/navegadores.cjs   a página em cada navegador, com quadros por segundo
```

## Para continuar

- [ENTREGA.md](ENTREGA.md): o que existe, as regras, como testar, as armadilhas e
  a lista de rótulos de exemplo que esperam aprovação.
- [TAREFAS.md](TAREFAS.md): o que falta, em ordem.
- [CLAUDE.md](CLAUDE.md): como trabalhar neste repositório.
