// Gera o pacote da landing para o site oficial da Homio (site-novo/arquivos/).
//
//   node scripts/site-novo/gerar.cjs              refaz o pacote
//   node scripts/site-novo/gerar.cjs --conferir   só diz se o pacote está em dia
//                                                 (sai com 1 se não estiver)
//
// Na primeira vez neste computador:  npm install --prefix scripts/site-novo
//
// A landing é escrita uma vez só, aqui (index.html, tema/, css/, interface/,
// celular/). O site da Homio é em React; este programa converte:
//   index.html        → components/homio-stay/*.tsx   (html.cjs)
//   os textos         → i18n/homioStay.ts, PT e EN    (textos.cjs)
//   tema + css + ...  → components/homio-stay/estilo.css (css.cjs)
//   interface/*.js    → components/homio-stay/interface/ (js.cjs)
//   assets/ em uso    → public/homio-stay/             (a letra do grifo, as imagens)
//   moldes/           → a página e o que liga os módulos, escritos à mão
// Mudou a landing: rodar de novo. Mudou um texto: mudar também em textos.cjs.
// A fonte é o index.html e o css/style.css, editados direto (não há mais partes).
//
// Não editar site-novo/arquivos/ à mão: a próxima rodada desfaz. O instalador e
// o LEIA-ME de site-novo/ são escritos à mão e este programa não mexe neles.
// Por que assim: decisoes/site-da-homio.md

const fs = require('fs');
const path = require('path');
const html = require('./html.cjs');
const css = require('./css.cjs');
const js = require('./js.cjs');
const TEXTOS = require('./textos.cjs');

const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, 'site-novo', 'arquivos');
const existe = (nome) => fs.existsSync(path.join(RAIZ, nome));
const ler = (nome) => fs.readFileSync(path.join(RAIZ, nome), 'utf8').replace(/\r\n/g, '\n');

// Os nomes da landing no site. O instalador (site-novo/instalar.cjs), as provas
// (provar*.cjs) e os moldes repetem estes nomes: mudar aqui é mudar lá
const PASTA = 'components/homio-stay';
const PAGINA = 'HomioStayPage';
const DICIONARIO = 'HOMIO_STAY';
const I18N = 'i18n/homioStay';
const PUBLICO = '/homio-stay';
const REPOSITORIO = 'landing-aura-for-stay';

// Um componente por bloco da página, achado no index.html por "#id" ou ".classe"
const COMPONENTES = [
  ['Topo', '#topo', 'O topo: o título, a frase que diz o que é a Homio Stay, os dois botões (os planos e\n * como funciona) e, ao lado, o mapa de reservas (no celular, embaixo).\n *\n * O mapa é enfeite (aria-hidden): os nomes e as datas dele são exemplos.'],
  ['Plataforma', '#plataforma', 'A plataforma em quatro frentes: financeiro, comunicação automatizada, housekeeping e\n * manutenção, e revenue management. Cada uma com um número, um título, uma frase e\n * uma arte ao lado.\n *\n * Os desenhos são enfeite (aria-hidden) e os rótulos deles são exemplos.'],
  ['Reservas', '#reservas', 'As reservas diretas, numa faixa escura: a conta da comissão, a extranet do\n * proprietário e o que vem junto (channel manager, prazo, site próprio, migração,\n * suporte e contrato).\n *\n * A conta parte de uma diária de R$ 1.000 com 15% de comissão, escrita no HTML: sem\n * JavaScript ela se lê inteira. Com ele, o controle muda a diária e as barras e os\n * valores seguem (interface/conta.js). Por isso o controle leva defaultValue.'],
  ['Depoimento', '#depoimento', 'O problema e a solução, um par por vez: as cinco situações do improviso, cada uma ao\n * lado da ferramenta que a resolve, e depois o fecho e os três depoimentos.\n *\n * A fala de cada cliente está palavra por palavra, e eles dizem "Aura", o nome que o\n * produto tinha: não mudar o texto em português. A nota do fim explica o nome.'],
  ['ParaQuem', '#para-quem', 'Para quem é: os três perfis de quem opera hospedagem e, em pílulas, os tipos de hospedagem.'],
  ['Ferramentas', '#resultados', 'As ferramentas dos planos, uma ficha cada, num carrossel que passa de lado sozinho\n * (interface/vitrine.js). A etiqueta de baixo diz em qual plano a ferramenta entra.\n *\n * Com o mouse em cima ele para, e as duas setas passam uma ficha por vez. Sem JavaScript, ou\n * com "reduzir movimento", é uma fileira que rola de lado. Os desenhos são enfeite\n * (aria-hidden) e os rótulos deles são exemplos.'],
  ['Planos', '#planos', 'Os três planos, com preço por mês e por ano, o que cada um inclui e o onboarding assistido.\n *\n * O botão de cada plano abre o checkout do Aura for Stay em outra aba: é onde a\n * contratação acontece hoje. Os preços são os publicados lá.'],
  ['Duvidas', '#duvidas', 'As dúvidas, em <details> do navegador: abrem e fecham também sem JavaScript.'],
  ['Agendar', '#agendar', 'O cartão final: o convite, o botão para a agenda do site, o caminho de volta aos\n * planos e a conversa pelo WhatsApp.'],
  ['VoltarAoTopo', '.topo', 'O botão de voltar ao topo. O anel em volta mostra quanto da página já foi lido.'],
];

// Os arquivos de interface/ que vão para o site, na ordem em que ligam (a mesma
// dos <script> do index.html e do moldes/index.js). O chegada.js é só da página avulsa
const PARTES = ['nucleo', 'fisica', 'rolagem', 'cena', 'mapa', 'conta', 'celular', 'adaptacao', 'vitrine', 'descanso', 'duvidas', 'revelar'];

// O que vai junto com um arquivo de assets/ sem ninguém pedir: a licença da letra
const ACOMPANHA = {
  'assets/fontes/cormorant-garamond-italico.woff2': ['assets/fontes/OFL-cormorant-garamond.txt'],
};

/* ── As folhas de estilo de onde o estilo.css sai ────────────────── */

// Na ordem em que a página as carrega (os <link> do index.html): o tema, a folha
// da página, a do sistema de interface e a arte do celular e do tablet
const FOLHAS = ['tema/tema.css', 'css/style.css', 'interface/interface.css', 'celular/celular.css'];

// Só da página avulsa: a prévia do menu da Homio (no site, o menu é o dele)
const FOLHAS_SO_DAQUI = ['cabecalho-homio/cabecalho.css'];

// A página tem de pedir estas folhas, nesta ordem, e nenhuma outra daqui: uma
// folha nova no index.html que não entrasse no pacote sumiria no site sem aviso
function folhasDeEstilo(pagina) {
  const pedidas = [...pagina.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)]
    .map((m) => (m[0].match(/\bhref="([^"]+)"/) || [])[1])
    .filter((href) => href && !/^(https?:)?\/\//.test(href) && !FOLHAS_SO_DAQUI.includes(href));
  if (pedidas.join() !== FOLHAS.join()) {
    throw new Error(`O index.html pede as folhas ${pedidas.join(', ')}; o pacote leva ${FOLHAS.join(', ')}. Acertar FOLHAS (gerar.cjs).`);
  }
  return FOLHAS;
}

/* ── Os arquivos de assets/ que a página usa ─────────────────────── */

// 'assets/telas/x.webp' → '/homio-stay/x.webp'. Cada arquivo pedido pelo HTML ou
// pelo CSS entra na lista, e o pacote o leva para public/homio-stay/
function arquivosPublicos() {
  const enderecos = new Map();
  const donos = new Map();
  const publico = (daqui, quem) => {
    if (enderecos.has(daqui)) return enderecos.get(daqui);
    if (!/^assets\/[\w./-]+$/.test(daqui) || daqui.includes('..')) throw new Error(`${quem}: ${daqui} não é um arquivo de assets/.`);
    if (!existe(daqui)) throw new Error(`${quem}: pede ${daqui}, que não existe.`);
    const nome = path.posix.basename(daqui);
    // No site eles ficam todos na mesma pasta
    if (donos.has(nome)) throw new Error(`${quem}: ${daqui} e ${donos.get(nome)} têm o mesmo nome e iriam para o mesmo lugar no site. Mudar o nome de um.`);
    donos.set(nome, daqui);
    enderecos.set(daqui, `${PUBLICO}/${nome}`);
    (ACOMPANHA[daqui] || []).forEach((junto) => publico(junto, daqui));
    return enderecos.get(daqui);
  };
  return { enderecos, publico };
}

/* ── Componentes ─────────────────────────────────────────────────── */

function componente([nome, seletor, doc], achar, publico) {
  if (!TEXTOS[nome]) throw new Error(`textos.cjs não tem o bloco do componente ${nome}.`);
  const { secao, textos } = TEXTOS[nome];
  const { corpo, usa, problemas, ids, ancoras } = html.converter(achar(seletor), { nome, textos, publico });
  const doI18n = [usa.link && 'useCaminho', usa.t && 'useTextos'].filter(Boolean).join(', ');
  const arquivo = [
    `// Gerado do index.html do repositório ${REPOSITORIO} (scripts/site-novo/gerar.cjs).`,
    '',
    "import React from 'react';",
    usa.link && "import { Link } from 'react-router-dom';",
    doI18n ? `import { ${doI18n} } from '../../i18n';` : false,
    usa.t && `import { ${DICIONARIO} } from '../../${I18N}';`,
    '',
    doc.includes('\n') ? `/**\n * ${doc}\n */` : `/** ${doc} */`,
    `const ${nome}: React.FC = () => {`,
    usa.t && `  const t = useTextos(${DICIONARIO}).${secao};`,
    usa.link && '  const comIdioma = useCaminho();',
    (usa.t || usa.link) && '',
    '  return (',
    corpo,
    '  );',
    '};',
    '',
    `export default ${nome};`,
    '',
  ].filter((linha) => linha !== false).join('\n');
  return { arquivo, problemas, ids, ancoras };
}

/* ── Textos ──────────────────────────────────────────────────────── */

// Um valor do dicionário que é endereço de imagem ("assets/a.webp", ou a lista de um
// srcset, "assets/a-720.webp 720w, assets/a-1200.webp 1200w") vai para o site com os
// endereços de lá, e os arquivos entram no pacote
const eImagem = (valor) => /^assets\/[\w./-]+(\s|,|$)/.test(valor);
function imagemNoSite(valor, publico, quem) {
  return valor.split(',').map((parte) => parte.trim()).filter(Boolean).map((parte) => {
    const [endereco, ...medida] = parte.split(/\s+/);
    return [publico(endereco, quem), ...medida].join(' ');
  }).join(', ');
}

function arvore(coluna, publico) {
  const tudo = {};
  for (const { secao, textos } of Object.values(TEXTOS)) {
    if (tudo[secao]) throw new Error(`textos.cjs: dois componentes com a seção "${secao}".`);
    tudo[secao] = {};
    for (const linha of textos) {
      const passos = linha[0].split('.');
      let no = tudo[secao];
      passos.forEach((p, i) => {
        if (i === passos.length - 1) {
          if (no[p] !== undefined) throw new Error(`textos.cjs: ${secao}.${linha[0]} está repetido.`);
          no[p] = eImagem(linha[coluna]) ? imagemNoSite(linha[coluna], publico, `textos.cjs, ${secao}.${linha[0]}`) : linha[coluna];
        } else {
          no = no[p] = no[p] || (/^\d+$/.test(passos[i + 1]) ? [] : {});
          if (typeof no === 'string') throw new Error(`textos.cjs: ${secao}.${linha[0]} passa por uma chave que já é um texto.`);
        }
      });
    }
  }
  return tudo;
}

function literal(valor, recuo = '') {
  if (typeof valor === 'string') {
    return `'${valor.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\u00a0/g, '\\u00a0')}'`;
  }
  const dentro = recuo + '  ';
  if (Array.isArray(valor)) {
    if ([...valor.keys()].some((i) => valor[i] === undefined)) throw new Error('textos.cjs: lista com número pulado.');
    return `[\n${valor.map((v) => `${dentro}${literal(v, dentro)},\n`).join('')}${recuo}]`;
  }
  return `{\n${Object.entries(valor).map(([k, v]) => `${dentro}${k}: ${literal(v, dentro)},\n`).join('')}${recuo}}`;
}

function textos(publico) {
  for (const [nome, { textos: linhas }] of Object.entries(TEXTOS)) {
    if (!COMPONENTES.some((c) => c[0] === nome)) throw new Error(`textos.cjs: o bloco ${nome} não é de nenhum componente (COMPONENTES, em gerar.cjs).`);
    for (const [chave, pt, en] of linhas) {
      if (!pt || !en) throw new Error(`textos.cjs: ${nome}.${chave} sem um dos idiomas.`);
      if (eImagem(pt) !== eImagem(en)) throw new Error(`textos.cjs: ${nome}.${chave} é imagem num idioma e texto no outro.`);
      if (/[—–]/.test(pt + en)) throw new Error(`textos.cjs: ${nome}.${chave} tem travessão.`);
      if (!/^[A-Za-z_]\w*(\.(\d+|[A-Za-z_]\w*))*$/.test(chave)) throw new Error(`textos.cjs: a chave "${chave}", de ${nome}, não serve de nome no TypeScript.`);
    }
  }
  return `import { Dicionario } from './index';

/**
 * Homio Stay, a landing do sistema de gestão para pousadas, hotéis boutique e
 * aluguel por temporada (o Aura for Stay, com o nome novo).
 *
 * Gerado de scripts/site-novo/textos.cjs do repositório ${REPOSITORIO}. O português
 * é o da página avulsa. O inglês vem do site do Aura for Stay onde o texto é o
 * mesmo, e é proposta nossa no resto. Os dois ainda esperam a aprovação final.
 *
 * Regra de copy da casa: sem travessão. Vírgula ou ponto no lugar.
 */
const pt = ${literal(arvore(1, publico))};

const en: typeof pt = ${literal(arvore(2, publico))};

export const ${DICIONARIO}: Dicionario<typeof pt> = { pt, en };
`;
}

/* ── Tudo junto ──────────────────────────────────────────────────── */

function montar() {
  const pacote = new Map();
  const pagina = ler('index.html');
  const achar = html.abrir(pagina);
  const { enderecos, publico } = arquivosPublicos();

  const problemas = [];
  const ids = new Map();
  const ancoras = [];
  for (const c of COMPONENTES) {
    const feito = componente(c, achar, publico);
    problemas.push(...feito.problemas);
    ancoras.push(...feito.ancoras);
    for (const [id, onde] of feito.ids) {
      if (ids.has(id)) throw new Error(`O id "${id}" está em dois lugares: ${ids.get(id)} e ${onde}. No site as seções dividem a mesma página.`);
      ids.set(id, onde);
    }
    pacote.set(`${PASTA}/${c[0]}.tsx`, feito.arquivo);
  }
  if (problemas.length) throw new Error(`Textos a acertar em scripts/site-novo/textos.cjs (${problemas.length}):\n  ${problemas.join('\n  ')}`);

  // Um botão que leva a uma seção que mudou de nome não leva a lugar nenhum
  const moldeDaPagina = ler(`scripts/site-novo/moldes/${PAGINA}.tsx`);
  const daPagina = [...moldeDaPagina.matchAll(/\bid="([\w-]+)"/g)].map((m) => m[1]);
  for (const [id, onde] of ancoras) {
    if (!ids.has(id) && !daPagina.includes(id)) throw new Error(`${onde}: o link para #${id} não tem para onde ir.`);
  }
  const ancoraDoMenu = (moldeDaPagina.match(/ANCORA_AGENDA = '([\w-]+)'/) || [])[1];
  if (!ancoraDoMenu || !ids.has(ancoraDoMenu)) throw new Error(`moldes/${PAGINA}.tsx: o botão de agendar do menu leva a #${ancoraDoMenu}, que não existe na página.`);

  pacote.set(`${I18N}.ts`, textos(publico));
  pacote.set(`${PASTA}/estilo.css`, css.converter(folhasDeEstilo(pagina).map((nome) => ({ nome, texto: ler(nome) })), { publico }));
  for (const nome of PARTES) pacote.set(`${PASTA}/interface/${nome}.js`, js.converter(nome, ler(`interface/${nome}.js`)));
  pacote.set(`${PASTA}/interface/index.js`, ler('scripts/site-novo/moldes/index.js'));
  pacote.set(`pages/${PAGINA}.tsx`, moldeDaPagina);
  for (const [daqui, la] of enderecos) pacote.set(`public${la}`, fs.readFileSync(path.join(RAIZ, daqui)));

  // O que o molde da página pede de public/ (a letra do grifo, adiantada) tem de estar no pacote
  for (const [pedido] of moldeDaPagina.matchAll(new RegExp(`(?<=["'])${PUBLICO}/[\\w.-]+(?=["'])`, 'g'))) {
    if (!pacote.has(`public${pedido}`)) throw new Error(`moldes/${PAGINA}.tsx pede ${pedido}, que a página não usa mais.`);
  }

  // Arquivo novo em interface/ que ninguém pôs na lista (o chegada.js é só daqui),
  // e a lista igual, e na mesma ordem, na página e no molde que liga tudo
  const naPagina = [...pagina.matchAll(/<script src="interface\/([\w-]+)\.js"><\/script>/g)].map((m) => m[1]).filter((f) => f !== 'chegada');
  if (naPagina.join() !== PARTES.join()) throw new Error(`O index.html liga ${naPagina.join(', ')}; PARTES (gerar.cjs) diz ${PARTES.join(', ')}. Deixar os dois iguais.`);
  const daqui = fs.readdirSync(path.join(RAIZ, 'interface')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
  const faltam = daqui.filter((f) => f !== 'chegada' && !PARTES.includes(f));
  if (faltam.length) throw new Error(`Arquivo de interface/ fora do pacote: ${faltam.join(', ')}. Pôr em PARTES (gerar.cjs) e em moldes/index.js.`);
  const noMolde = [...pacote.get(`${PASTA}/interface/index.js`).matchAll(/^import (\w+) from '\.\/\1\.js';$/gm)].map((m) => m[1]);
  if (noMolde.join() !== PARTES.join()) throw new Error(`moldes/index.js importa ${noMolde.join(', ')}; PARTES (gerar.cjs) diz ${PARTES.join(', ')}. Deixar os dois iguais.`);
  return pacote;
}

const listar = (pasta) => (!fs.existsSync(pasta) ? [] : fs.readdirSync(pasta, { withFileTypes: true, recursive: true })
  .filter((d) => d.isFile())
  .map((d) => path.relative(SAIDA, path.join(d.parentPath || d.path, d.name)).replace(/\\/g, '/')));

// A pasta fica no OneDrive, que às vezes segura um arquivo por um instante
function insistir(gravar) {
  for (let vez = 1; ; vez++) {
    try { return gravar(); } catch (erro) {
      if (vez === 5 || !['EBUSY', 'EPERM'].includes(erro.code)) throw erro;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 2000);
    }
  }
}

// O git do Windows pode ter trocado o fim das linhas: não conta como diferença
const igual = (arquivo, conteudo) => {
  const la = fs.readFileSync(arquivo);
  return typeof conteudo === 'string' ? la.toString('utf8').replace(/\r\n/g, '\n') === conteudo : la.equals(conteudo);
};

try {
  const pacote = montar();
  const sobram = listar(SAIDA).filter((f) => !pacote.has(f));
  const mudam = [...pacote].filter(([f, c]) => {
    const arquivo = path.join(SAIDA, f);
    return !fs.existsSync(arquivo) || !igual(arquivo, c);
  });

  if (process.argv.includes('--conferir')) {
    if (mudam.length || sobram.length) {
      mudam.forEach(([f]) => console.log(`atrasado: ${f}`));
      sobram.forEach((f) => console.log(`sobrando: ${f}`));
      console.log('O pacote não está em dia. Rodar: node scripts/site-novo/gerar.cjs');
      process.exitCode = 1;
    } else {
      console.log(`Pacote em dia (${pacote.size} arquivos).`);
    }
  } else {
    for (const [f, c] of mudam) {
      const arquivo = path.join(SAIDA, f);
      fs.mkdirSync(path.dirname(arquivo), { recursive: true });
      insistir(() => fs.writeFileSync(arquivo, c));
      console.log(`gravado: ${f}`);
    }
    for (const f of sobram) {
      insistir(() => fs.unlinkSync(path.join(SAIDA, f)));
      console.log(`apagado: ${f}`);
    }
    console.log(`Pacote em site-novo/arquivos/: ${pacote.size} arquivos, ${mudam.length} mudaram.`);
  }
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
}
