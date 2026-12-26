// Homio Stay: a prova das ferramentas: elas acusam um defeito quando ele existe?
//
// Uma ferramenta que diz "tudo certo" só vale se disser "errado" quando a página
// está errada. Este programa faz uma CÓPIA da página na pasta temporária do
// sistema (nunca mexe no index.html de verdade), planta um defeito de cada vez
// na cópia e roda nela a ferramenta que devia acusar (com --pasta, ver
// scripts/chrome.cjs). Para cada defeito diz "acusou" ou "NÃO ACUSOU". Roda
// também uma cópia sem defeito nenhum, o controle: nela a ferramenta tem de
// passar, senão o "acusou" das outras não prova nada.
//
// Como se roda, de qualquer pasta (precisa do Chrome e, uma vez, de
// `npm install --prefix scripts/sonda`):
//   node scripts/conferir/plantados.cjs              todos (uns 6 minutos)
//   node scripts/conferir/plantados.cjs --lista      só mostra quais são
//   node scripts/conferir/plantados.cjs a,b,controle só estes
//   node scripts/conferir/plantados.cjs e --mostrar  mostra também o que a ferramenta disse
//
// Um Chrome por vez. Sai com código 1 se alguma ferramenta não acusar (ou se o
// controle for acusado). As cópias ficam em <pasta temporária>/homio-stay-plantados/,
// uma pasta nova por rodada (este programa não apaga nada: quem quiser, apaga a pasta).
//
// MEXEU NUMA FERRAMENTA de scripts/conferir, scripts/varrer, scripts/sonda ou
// scripts/texto, ou no scripts/celular/fileira.cjs? Rodar este programa antes de
// confiar nela. MUDOU A PÁGINA e um
// defeito "não achei onde plantar"? O trecho procurado mudou: acertar em DEFEITOS.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { PROJETO } = require('../chrome.cjs');

const COPIAS = path.join(os.tmpdir(), 'homio-stay-plantados');
// O que a página precisa para abrir: é isto que vai para a cópia
const DA_PAGINA = ['index.html', '404.html', 'en', 'css', 'tema', 'interface', 'celular', 'assets', 'cabecalho-homio'];

/* ── Mexer na cópia ── */
// Troca um trecho por outro, uma vez só; se o trecho não existe mais, o defeito não foi plantado e a prova não vale
function trocar(pasta, arquivo, de, para) {
  const caminho = path.join(pasta, arquivo);
  const antes = fs.readFileSync(caminho, 'utf8');
  if (!antes.includes(de)) throw new Error(`não achei onde plantar em ${arquivo}: "${de.slice(0, 60)}"`);
  fs.writeFileSync(caminho, antes.replace(de, () => para));
}
// Uma regra a mais no fim do css/style.css, como quem erra uma linha de CSS
const regra = (pasta, css) => fs.appendFileSync(path.join(pasta, 'css', 'style.css'), `\n/* defeito plantado */\n${css}\n`);

/* ── As ferramentas ── */
const CONFERIR = ['scripts/conferir/conferir.cjs', '--leitura'];
const TEXTO = ['scripts/texto/texto-da-pagina.cjs'];
const VARRER = (larguras) => ['scripts/varrer/varrer.cjs', larguras];
const CASOS = (quais) => ['scripts/varrer/casos.cjs', quais];
const LARGURAS = ['scripts/sonda/sonda3.cjs', 'larguras'];
const FILEIRA = (lista) => ['scripts/celular/fileira.cjs', '--lista', lista];

/* ── Os defeitos ──
   plantar(pasta) estraga a cópia; cada prova é [ferramenta, o que ela tem de dizer].
   "Acusou" é a ferramenta sair com código diferente de zero E dizer isso. */
const DEFEITOS = {
  a: ['preço errado: o plano Core por R$ 249 em vez de R$ 247',
    (p) => trocar(p, 'index.html', '<span class="plano__valor">247</span>', '<span class="plano__valor">249</span>'),
    [[CONFERIR, /FALHOU\s+Dados do Aura: planos.*plano Core falta R\$ 247/]]],

  b: ['travessão num parágrafo (a introdução de #plataforma)',
    (p) => trocar(p, 'index.html', 'Cada ferramenta foi pensada para eliminar', 'Cada ferramenta foi pensada \u2014 e bem pensada \u2014 para eliminar'),
    [[CONFERIR, /FALHOU\s+O que não pode aparecer.*travessão no texto/], [TEXTO, /Travessões no texto: ACHEI em 1 linha/]]],

  c: ['palavra trocada num depoimento ("WhatsApp" virou "e-mail")',
    (p) => trocar(p, 'index.html', 'eu dependia de planilha, WhatsApp e memória', 'eu dependia de planilha, e-mail e memória'),
    [[CONFERIR, /FALHOU\s+Depoimentos literais.*Fabrício Decuzzi muda a partir de/]]],

  d: ['botão do plano Core sem rel="noopener"',
    (p) => trocar(p, 'index.html', 'checkout?plano=core" class="btn btn--primary plano__botao" target="_blank" rel="noopener"', 'checkout?plano=core" class="btn btn--primary plano__botao" target="_blank"'),
    [[CONFERIR, /FALHOU\s+Links.*botão do Core está sem rel="noopener"/]]],

  e: ['parágrafo com width: 120vw (a introdução de #plataforma passa da janela)',
    (p) => regra(p, '#plataforma .secao__intro { width: 120vw; max-width: none; }'),
    [[VARRER('390,1440'), /transbordo\s+390 px.*secao__intro[\s\S]*transbordo\s+1440 px.*secao__intro/], [LARGURAS, /Com transbordo ou texto cortado: [1-9]\d*[\s\S]*p\.secao__intro em #plataforma/]]],

  f: ['texto cinza claro (#bbb) sobre branco (a introdução de #planos)',
    (p) => regra(p, '#planos .secao__intro { color: #bbb; }'),
    [[VARRER('1440'), /contraste\s+1440 px\s+p\.secao__intro.*\(mínimo 4\.5\)/]]],

  g: ['botão de 24 × 24 px (posto em #planos)',
    (p) => {
      trocar(p, 'index.html', 'Você pode mudar de plano a qualquer momento.</p>', 'Você pode mudar de plano a qualquer momento.</p>\n          <button type="button" class="plantado-toque" aria-label="Botão plantado">+</button>');
      regra(p, '.plantado-toque { display: block; width: 24px; height: 24px; padding: 0; border: 1px solid currentColor; background: none; }');
    },
    [[VARRER('390'), /toque\s+390 px\s+button\.plantado-toque.*24 × 24 px/]]],

  h: ['outline: none no foco do botão dos planos',
    (p) => regra(p, '.planos .plano__botao:focus-visible { outline: none; }'),
    [[VARRER('1440'), /foco\s+1440 px\s+a\.btn\.btn--primary\.plano__botao.*sem marca visível/]]],

  h2: ['outline: none no foco das perguntas de #duvidas',
    (p) => regra(p, '#duvidas .pergunta summary:focus-visible { outline: none; }'),
    [[CASOS('duvida-teclado'), /DEFEITO\s+duvida-teclado.*sem marca visível/], [VARRER('1440'), /foco\s+1440 px\s+summary.*sem marca visível/]]],

  i: ['id repetido (reservas-titulo também num parágrafo de #planos)',
    (p) => trocar(p, 'index.html', '<p class="secao__intro" data-revelar>Escolha o plano', '<p class="secao__intro" id="reservas-titulo" data-revelar>Escolha o plano'),
    [[CONFERIR, /FALHOU\s+Estrutura.*id repetido: #reservas-titulo \(2 vezes\)/], [VARRER('1440'), /estrutura\s+1440 px\s+#reservas-titulo: id repetido 2 vezes/]]],

  j: ['seção sem aria-labelledby (#duvidas)',
    (p) => trocar(p, 'index.html', 'id="duvidas" aria-labelledby="duvidas-titulo"', 'id="duvidas"'),
    [[CONFERIR, /FALHOU\s+Estrutura.*seção sem título ligado por aria-labelledby: #duvidas/]]],

  k: ['og:image apontando para uma imagem do tamanho errado (o ícone da aba no lugar da prévia de 1200 × 630)',
    (p) => {
      fs.copyFileSync(path.join(p, 'assets', 'marca', 'favicon.png'), path.join(p, 'assets', 'marca', 'previa-do-link.png'));
      trocar(p, 'index.html', '<meta name="twitter:card"', '<meta property="og:image" content="https://www.homio.com.br/assets/marca/previa-do-link.png" />\n  <meta name="twitter:card"');
    },
    [[CASOS('previa-do-link'), /DEFEITO\s+previa-do-link.*o certo é 1200 × 630/]]],

  k2: ['og:image apontando para um arquivo que não existe',
    (p) => trocar(p, 'index.html', '<meta name="twitter:card"', '<meta property="og:image" content="https://www.homio.com.br/assets/marca/previa-do-link.jpg" />\n  <meta name="twitter:card"'),
    [[CASOS('previa-do-link'), /DEFEITO\s+previa-do-link.*não existe ou não abre/]]],

  l: ['botão de idioma da barra levando ao site da Homio em vez de trocar o idioma da página',
    (p) => trocar(p, 'index.html', 'href="en/index.html" class="cabecalho__idioma"', 'href="https://www.homio.com.br/en" class="cabecalho__idioma"'),
    [[CONFERIR, /FALHOU\s+Botão de idioma.*da barra leva a https:\/\/www\.homio\.com\.br\/en/]]],

  m: ['frase mudada no index.html sem refazer a página em inglês',
    (p) => trocar(p, 'index.html', 'Cada ferramenta foi pensada para eliminar', 'Cada ferramenta foi feita para eliminar'),
    [[CONFERIR, /FALHOU\s+Página em inglês/]]],

  // (O mesmo defeito feito pelo CSS, com o cartão escondido, quem acusa é a conferência
  // completa, no item "Problema e depoimentos": leva cinco minutos, e por isso não mora aqui)
  n: ['um problema sem a solução dele (o terceiro par de #depoimento sem a frase da solução)',
    (p) => trocar(p, 'index.html', 'A ocupação de todas as unidades em um calendário. Com o channel manager, <strong>sincronização bidirecional</strong> com Airbnb, Booking, Expedia e mais 40 canais.', ''),
    [[CONFERIR, /FALHOU\s+Estrutura.*par de problema e solução incompleto: o 3 está sem a frase da solução/]]],

  // No celular as quatro frentes da plataforma ficam numa fileira que desliza de lado
  // (celular/celular.css), e as ferramentas não acusam o cartão que espera o gesto lá
  // dentro. Se a fileira deixa de deslizar, os cartões passam da janela: aí têm de
  // acusar. (A regra leva o #plataforma para pesar mais que a da folha do celular, que
  // vem depois.) Quem acusa é a sonda das larguras
  o: ['a fileira das frentes da plataforma sem poder deslizar: no celular os cartões passam da janela',
    (p) => regra(p, '#plataforma .frentes { overflow-x: visible; }'),
    [[LARGURAS, /Com transbordo ou texto cortado: [1-9]\d*[\s\S]*em #plataforma/]]],

  // O mesmo cuidado pelo outro lado: dentro de uma fileira, o texto que vaza do
  // próprio cartão não é "quem espera o gesto", é letra cortada, e tem de ser acusado.
  // Aqui, só no celular, o nome de um plano ganha uma largura fixa maior que o cartão
  o2: ['texto vazando do próprio cartão dentro de uma fileira do celular (o nome de um plano mais largo que o cartão)',
    (p) => regra(p, '@media (max-width: 640px) { #planos .plano:last-child .plano__nome { width: 520px; } }'),
    [[LARGURAS, /Com transbordo ou texto cortado: [1-9]\d*[\s\S]*em #planos/]]],

  // No celular a fileira dos planos tem a altura do plano da vez: o interface/celular.js
  // mede cada cartão e escreve a altura da lista (--altura-da-vez). Se a medida sai menor
  // que o cartão, ele corta o próprio pé e some texto do plano: aqui a altura é presa
  // num valor menor que qualquer um dos três
  o3: ['o cartão do plano da vez cortado no pé (a altura da fileira menor que o conteúdo do cartão)',
    (p) => regra(p, '@media (max-width: 640px) { #planos .planos__lista > li { max-height: 380px !important; } }'),
    [[FILEIRA('.planos__lista'), /COM O PÉ CORTADO/]]],

  // E pelo outro lado: sem a altura da vez, os três cartões ficam com a altura do maior
  // e o plano em destaque, que traz menos itens, volta a ter um pé vazio
  o4: ['o plano em destaque com pé vazio (os três cartões com a altura do maior, sem a altura da vez)',
    (p) => regra(p, '@media (max-width: 640px) { #planos .planos__lista > li { max-height: none !important; } }'),
    [[FILEIRA('.planos__lista'), /COM PÉ VAZIO/]]],

  // Sem defeito: a ferramenta tem de passar (a prova de que não acusa sempre)
  controle: ['cópia sem defeito nenhum: a ferramenta tem de passar',
    () => {},
    [[CONFERIR, null], [TEXTO, null], [VARRER('390,1440'), null], [CASOS('duvida-teclado'), null], [FILEIRA('.planos__lista'), null]]],
};

const args = process.argv.slice(2);
const mostrar = args.includes('--mostrar');
if (args.includes('--lista')) {
  for (const [letra, [oQue, , provas]] of Object.entries(DEFEITOS)) console.log(`${letra.padEnd(9)} ${oQue}  [${provas.map(([c]) => path.basename(c[0], '.cjs') + (c[1] ? ' ' + c[1] : '')).join('; ')}]`);
  process.exit(0);
}
const pedidos = (args.find((a) => !a.startsWith('--')) || Object.keys(DEFEITOS).join(',')).split(',').filter(Boolean);
const desconhecidos = pedidos.filter((p) => !DEFEITOS[p]);
if (desconhecidos.length) { console.error(`Defeito desconhecido: ${desconhecidos.join(', ')}. Veja a lista com --lista.`); process.exit(1); }

let ruins = 0;
const linhas = [];
for (const letra of pedidos) {
  const [oQue, plantar, provas] = DEFEITOS[letra];
  // Cada rodada faz uma cópia nova, de nome próprio, e não apaga nada: as cópias
  // antigas (menos de 1 MB cada) ficam para a limpeza da pasta temporária
  fs.mkdirSync(COPIAS, { recursive: true });
  const pasta = fs.mkdtempSync(path.join(COPIAS, letra + '-'));
  for (const nome of DA_PAGINA) fs.cpSync(path.join(PROJETO, nome), path.join(pasta, nome), { recursive: true });
  try { plantar(pasta); } catch (e) {
    ruins++;
    linhas.push(`${letra.padEnd(9)} ${oQue}: NÃO PLANTADO (${e.message})`);
    console.log(linhas[linhas.length - 1]);
    continue;
  }
  for (const [comando, acusa] of provas) {
    const ferramenta = path.basename(comando[0], '.cjs') + (comando.length > 1 ? ' ' + comando.slice(1).join(' ') : '');
    const t0 = Date.now();
    // Sem HOMIO_PASTA de fora: quem diz a pasta é só o --pasta desta chamada
    const r = spawnSync(process.execPath, [path.join(PROJETO, comando[0]), ...comando.slice(1), '--pasta', pasta],
      { cwd: PROJETO, encoding: 'utf8', timeout: 600000, env: { ...process.env, HOMIO_PASTA: '' } });
    const dito = (r.stdout || '') + (r.stderr || '');
    let veredito;
    if (acusa) {
      const disse = acusa.test(dito);
      const ok = disse && r.status !== 0;
      if (!ok) ruins++;
      veredito = ok ? 'acusou' : disse ? 'NÃO ACUSOU: disse, mas saiu com código 0' : `NÃO ACUSOU (saiu com código ${r.status})`;
    } else {
      const ok = r.status === 0;
      if (!ok) ruins++;
      veredito = ok ? 'passou, como devia' : `ACUSOU SEM DEFEITO (saiu com código ${r.status})`;
    }
    const linha = `${letra.padEnd(9)} ${oQue}  |  ${ferramenta}  |  ${veredito}  (${Math.round((Date.now() - t0) / 1000)} s)`;
    linhas.push(linha);
    console.log(linha);
    if (mostrar || /^N|^ACUSOU SEM/.test(veredito)) console.log(dito.split('\n').filter((l) => l.trim()).map((l) => '            ' + l.slice(0, 400)).join('\n'));
  }
}
console.log(`\n${linhas.length} prova(s): ${ruins ? ruins + ' com problema' : 'todas como deviam'}. Cópias em ${COPIAS.replace(/\\/g, '/')}`);
process.exitCode = ruins ? 1 : 0;
