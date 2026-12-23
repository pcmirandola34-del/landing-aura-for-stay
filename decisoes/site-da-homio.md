# A landing dentro do site da Homio (23/12/2026)

A Homio Stay vai morar no site da Homio (homio.com.br), em `/stay` e `/en/stay`,
do mesmo jeito que a landing irmã, a Homio Stones. O site fica em outro
repositório, o `Homio-CRM/sitenovo`, e é feito em React, com Vite e Tailwind. Esta
decisão diz como a página daqui chega lá.

**Estado em 23/12/2026: nada foi para o site.** O repositório do site foi só lido.
O ramo de destino, `pagina-homio-stay`, ainda não existe. O dono do projeto
proibiu criar ramo ou enviar qualquer coisa ao repositório do site até ele liberar
("n é pra vc fazer nenhuma branch ainda"). Publicar na Vercel também fica para
depois, por conta dele.

## Uma página avulsa, convertida por um gerador

O site é feito em React e a nossa página é HTML puro. Há dois motivos para manter
a página avulsa como o original:

- **Ela se abre, se testa e se mostra sozinha.** Não precisa do site, de login nem
  de etapa de build. As ferramentas de `scripts/` conferem a página em minutos.
- **Duas versões mantidas à mão ficam diferentes em poucos dias.** Por isso a
  versão em React não é escrita: ela é gerada. O `scripts/site-novo/gerar.cjs` lê
  o `index.html`, as folhas de estilo e os arquivos de `interface/` e escreve a
  pasta `site-novo/arquivos/`. Mudou a página, roda de novo.

O gerador para, sem gravar nada, quando encontra na página algo que não sabe
converter (um atributo, um link para fora, um texto sem inglês). A lista do que ele
aceita está no [ENTREGA.md](../ENTREGA.md), seção 3.

## Os nomes

| O quê | Nome | Por quê |
| --- | --- | --- |
| Endereço | `/stay` e `/en/stay` | curto, no padrão das rotas do site, que não levam prefixo de produto |
| Ramo sugerido | `pagina-homio-stay` | o padrão de nome da casa (`pagina-granito`, `pagina-construtora`) |
| Página | `pages/HomioStayPage.tsx` | uma página por arquivo, como as outras do site |
| Blocos | `components/homio-stay/*.tsx` | um arquivo por seção: `Topo`, `Plataforma`, `Reservas`, `Depoimento`, `ParaQuem`, `Ferramentas`, `Planos`, `Duvidas`, `Agendar` e `VoltarAoTopo` |
| Estilo | `components/homio-stay/estilo.css` | uma folha só, com tudo dentro de `.homio-stay` |
| Movimento | `components/homio-stay/interface/` | os mesmos arquivos de `interface/` daqui, como módulos |
| Textos | `i18n/homioStay.ts`, que exporta `HOMIO_STAY` | português e inglês, no formato dos dicionários do site |
| Arquivos públicos | `public/homio-stay/` | a letra do destaque dos títulos, a licença dela e a tela real do financeiro |
| Classe da caixa | `.homio-stay` | toda regra de estilo começa com ela |
| Animações | prefixo `hst-` | para o nome de um quadro-chave nosso não trocar com um do site |

Quem define esses nomes é o começo do `scripts/site-novo/gerar.cjs`. O instalador,
os moldes e as provas repetem os mesmos nomes: mudar num lugar é mudar em todos.

## Como a landing não atrapalha o site

| Escolha | Por quê |
| --- | --- |
| Todo o estilo começa com `.homio-stay` | Nenhuma outra página do site muda |
| O estilo vai dentro da própria página, num `<style>` | Só quem abre a landing baixa, e ela já chega pronta, sem piscar |
| Medidas em px, e não em rem | O site usa letra base de 14 px; em rem, tudo encolheria. O gerador converte |
| As regras do site para todo `p`, `h1`, `h2` e `h3` são desfeitas dentro da caixa | Sem isso, a entrelinha e o espaço entre letras do site valeriam por cima dos nossos |
| O movimento liga ao entrar na página e desliga ao sair | No site se troca de página sem recarregar: nada nosso pode ficar rodando na página seguinte |
| O brilho do fundo corre num trilho da altura da landing | Solto, ele passaria por cima do rodapé do site |
| A letra do destaque vem de `public/homio-stay/`, pedida logo ao abrir | Nada muda no `index.html` do site, nada é pedido a terceiros e o título não troca de letra na frente do visitante |
| As imagens são servidas por endereço, de `public/homio-stay/` | A pré-renderização do site não sabe importar `.webp` como módulo |
| A página traz o `Header` e o `Footer` do site | É o contrato das páginas de lá. O menu daqui (`cabecalho-homio/`) é só uma réplica para ver como fica, e não vai no pacote |
| `interface/chegada.js` fica fora do pacote | Recarregar, voltar pelo navegador e a espera pela letra são trabalho do próprio site |

## O que o instalador mexe no site

O `site-novo/instalar.cjs` recebe a pasta do site e:

1. copia os arquivos de `site-novo/arquivos/` para os mesmos caminhos no site.
   São todos arquivos novos;
2. no `App.tsx`, acrescenta duas linhas: a importação da página, logo depois da
   última página de segmento, e a rota `stay`, antes da rota `agendar-demo`;
3. no `scripts/rotas.js`, acrescenta a página no mapa do site, com título e
   descrição em português e inglês, indexável e fora do menu, como as páginas de
   segmento.

Ele calcula tudo antes da primeira gravação e, se algo não estiver como esperado,
para e deixa o site como estava. Não usa o git, não cria ramo, não apaga nada e
não publica. Rodar de novo atualiza a landing e não repete os trechos.

O `site-novo/instalados.json` guarda a marca de cada versão que já saiu daqui
para um site. Com ele, o instalador sabe quando um arquivo da landing foi editado
direto no site: nesse caso para e diz qual, porque gravar por cima apagaria a
edição. Hoje o arquivo está vazio, porque nada foi instalado.

A rota da landing irmã é outra, com pastas e classes de nomes diferentes: as duas
convivem no mesmo site.

## O que fica fora do pacote

São mudanças em arquivos que o site já tem. O instalador não toca neles, e cada
uma é uma decisão de quem cuida do site (estão no [TAREFAS.md](../TAREFAS.md)):

- **Etiqueta "stay" na agenda.** O botão "Agendar demonstração" leva a
  `/agendar-demo`, a agenda geral. Para os pedidos desta página nascerem
  etiquetados, é preciso mexer em `components/BookingCalendar.tsx` e em
  `lib/ghl.js`.
- **Link no menu.** A página entra fora do menu. O link fica em `constants.tsx`
  (`PRODUTO_ITENS`) e em `i18n/comum.ts`.
- **Checkout.** O checkout do site só conhece os planos da Homio. Os botões dos
  planos abrem o checkout do Aura, em outra aba
  ([decisão](checkout-do-aura.md)).
- **Imagem ao compartilhar o link.** No site, ela é uma só por idioma, para todas
  as páginas.

Também ficam só aqui os documentos, as ferramentas, a página 404 e a réplica do
menu.

## Quando o ramo for liberado

Nada disto se faz antes de o dono do projeto dizer, com todas as letras, que
pode. O passo a passo, para esse dia:

1. Conferir a página (`node scripts/conferir/conferir.cjs`) e refazer o pacote
   (`node scripts/site-novo/gerar.cjs`; com `--conferir` ele só diz se o pacote
   está em dia).
2. Numa pasta com o repositório do site atualizado, criar o ramo
   `pagina-homio-stay` a partir da `main`.
3. Ver o que o instalador faria, sem gravar:
   `node site-novo/instalar.cjs "C:\caminho\do\site" --conferir`. Depois, o mesmo
   comando sem `--conferir`.
4. Na pasta do site: `npm run build`, `npm run acessibilidade` e `npm run dev`.
   Abrir `/stay` e `/en/stay`.
5. Provar no navegador, daqui:
   `node scripts/site-novo/provar.cjs "C:\caminho\do\site"`. Ele compara a página
   do site com a nossa, medida por medida, e testa menu, âncoras, idioma, botões
   e a troca de página.
6. Só então enviar o ramo. A `main` do site vai ao ar: não se envia para ela, e
   o pull request é decisão do dono do projeto e do time do site.

Antes da liberação, a mesma prova pode ser feita numa cópia do site na pasta
temporária do sistema, sem ramo e sem envio. O que essa prova já mostrou está no
[ENTREGA.md](../ENTREGA.md), seção 8.

## Como conferir

- `node scripts/site-novo/gerar.cjs --conferir` diz se o pacote está em dia com a
  página.
- `node scripts/site-novo/provar.cjs <pasta do site>` abre o site com a landing e
  compara com a nossa página.
- `node scripts/site-novo/provar-instalador.cjs <pasta do site>` prova as travas
  do instalador numa cópia descartável. O site tem de já ter a landing.

O que o pacote traz, como se comporta e o que falta aprovar antes de ir ao ar
está no [LEIA-ME do pacote](../site-novo/LEIA-ME.md).
