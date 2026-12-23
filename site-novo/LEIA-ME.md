# Homio Stay: a landing pronta para o site da Homio

Este pacote põe a landing da Homio Stay dentro do site oficial, em `/stay` e
`/en/stay`, com o menu e o rodapé que o site já tem.

**Ainda não foi instalado em lugar nenhum.** O ramo sugerido no repositório do
site é o `pagina-homio-stay`, no padrão de nome da casa (`pagina-granito`,
`pagina-construtora`), e ele AINDA NÃO FOI CRIADO. Nada daqui foi enviado ao
repositório do site.

A rota `/stones` é de outra landing, a Homio Stones, que tem o pacote dela em
outro repositório. As duas convivem: pastas, classes e rotas com nomes diferentes.

## Instalar

Crie um ramo no repositório do site e rode, desta pasta:

```
node instalar.cjs "C:\caminho\do\site"
```

Depois, na pasta do site:

```
npm run build
npm run acessibilidade
npm run dev
```

Abra `/stay` e `/en/stay`. Para só ver se está tudo no lugar, sem gravar
nada: `node instalar.cjs "C:\caminho\do\site" --conferir`.

O instalador:

- copia os arquivos da tabela abaixo, todos novos;
- acrescenta a importação e a rota no `App.tsx`;
- acrescenta a página na lista do `scripts/rotas.js`, com título e descrição em
  português e inglês;
- não usa o git, não cria ramo e não mexe em mais nada. Rodar de novo não repete
  nada;
- para, sem gravar, se a rota `/stay` já for de outra página. Para usar outro
  endereço: `--rota nome`;
- para, sem gravar, se algum arquivo da landing foi editado no site, e diz qual.

## O que vem no pacote

| Arquivo | O que é |
|---|---|
| `pages/HomioStayPage.tsx` | a página: o estilo, os blocos na ordem e o que liga o movimento |
| `components/homio-stay/*.tsx` | um arquivo por bloco: `Topo`, `Plataforma`, `Reservas`, `Depoimento`, `ParaQuem`, `Ferramentas`, `Planos`, `Duvidas`, `Agendar` e `VoltarAoTopo` |
| `components/homio-stay/estilo.css` | o estilo da landing |
| `components/homio-stay/interface/` | o movimento da página: um arquivo por comportamento e o `index.js`, que liga e desliga todos |
| `i18n/homioStay.ts` | os textos em português e inglês |
| `public/homio-stay/cormorant-garamond-italico.woff2` | a letra do grifo dos títulos (Cormorant Garamond itálica) |
| `public/homio-stay/OFL-cormorant-garamond.txt` | a licença da letra, que tem de ir junto com ela |
| `public/homio-stay/*.webp` | as imagens da página (a tela real do financeiro, em dois tamanhos) |

A pasta `arquivos/` é gerada: não edite ali. O `instalados.json` guarda a marca
de cada versão que o instalador já levou a um site, e entra no git junto.

## Como se comporta

- **O menu do site não muda**, fica sempre por cima e é o único: a landing não tem
  menu próprio.
- O botão de agendar do menu leva ao cartão do fim da página. O botão do cartão
  abre `/agendar-demo`, sem recarregar.
- **Os botões dos planos abrem o checkout do Aura for Stay** em outra aba
  (`auraforstay.com.br/checkout?plano=start`, `core` e `max`).
- `/stay#plataforma`, `#reservas`, `#depoimento`, `#para-quem`, `#resultados`,
  `#planos`, `#duvidas` e `#agendar` levam direto à seção, para uma chamada do
  site ou um link de e-mail.
- O estilo só vale dentro da landing: toda regra começa com `.homio-stay`, e
  nenhuma outra página muda.
- A letra do grifo vem do próprio site (`public/homio-stay/`), sem pedido a
  terceiros, e a página a pede logo ao abrir, para o título não trocar de letra
  na frente do visitante.
- O movimento liga ao entrar na página e desliga ao sair dela.
- Sem JavaScript, ou com "reduzir movimento" ligado, o texto todo aparece. A
  conta da comissão se lê inteira, com a diária de R$ 500.

## Antes de ir ao ar

- **Provar no site.** O pacote foi gerado e conferido no texto. Falta instalar
  numa cópia do site, rodar `npm run build` e a prova no navegador
  (`node scripts/site-novo/provar.cjs <pasta da cópia>`, no repositório da
  landing), que compara a página daqui com a do site, medida por medida.
- **Inglês:** é proposta. Onde o português é o do site do Aura for Stay, o inglês
  é o que o Aura publica, com ajustes (Homio Stay no lugar de Aura, sem travessão,
  15% de comissão, preços em reais). O resto é tradução nossa. Ninguém aprovou
  ainda.
- **Rótulos dos desenhos:** os nomes de chalé e de hóspede, as datas e os valores
  de dentro dos desenhos (o mapa do topo, as artes da plataforma e das reservas,
  as fichas das ferramentas) são exemplos nossos, nos dois idiomas. Vale aprovar.
- **Planos:** o botão de cada plano abre o checkout do Aura for Stay em outra
  aba, com o nome antigo do produto. A página avisa isso logo abaixo dos planos.
  Os preços são os publicados lá: vale conferir no dia de publicar. Vale ver
  também em que idioma o checkout abre para quem vem de `/en/stay`.
- **Agenda:** os pedidos caem na agenda geral. Para etiquetar os da Homio Stay
  com "stay", é preciso mexer no `components/BookingCalendar.tsx` e no
  `lib/ghl.js` do site, que ficam fora do pacote.
- **Menu do site:** a página entra fora do menu, como as de segmento. O link no
  menu fica no `constants.tsx` (`PRODUTO_ITENS`) e no `i18n/comum.ts`, também
  fora do pacote.
- **"Cerca de 70% das hospedagens ainda operam sem sistema"**, no cartão do
  fim, não tem fonte: é a frase do site do Aura. Vale achar a fonte ou trocar a
  frase.
- **Depoimentos:** os três são os publicados no site do Aura, palavra por
  palavra, e dizem "Aura". Vale confirmar que a autorização de cada um vale
  também para o site da Homio.
- **Título e descrição de busca:** são os da página avulsa, e o inglês é
  proposta. Vale revisar.
- **Chamada:** falta decidir de que lugar do site o visitante chega aqui.

## Atualizar

A landing pode mudar na página avulsa ou direto no ramo do site.

- **Mudou na página avulsa:** no repositório dela, rode
  `node scripts/site-novo/gerar.cjs` e instale de novo. Se um texto mudou, o
  gerador para e diz qual: acerte em `scripts/site-novo/textos.cjs`, nos dois
  idiomas. `node scripts/site-novo/gerar.cjs --conferir` diz se o pacote está em
  dia com a página.
- **Mudou direto no site:** a mudança fica só lá. Na próxima instalação, o
  instalador para e diz quais arquivos foram editados, para nada se perder. Leve a
  mudança à mão; `--por-cima` grava mesmo assim e apaga a edição.

Arquivo que deixou de ser usado não some sozinho: o instalador lista, e você apaga.

## Tirar

Apague os arquivos da tabela (as pastas `components/homio-stay/` e
`public/homio-stay/`, a página e o arquivo de textos), a importação e a rota no
`App.tsx` e a entrada da página no `scripts/rotas.js`.
