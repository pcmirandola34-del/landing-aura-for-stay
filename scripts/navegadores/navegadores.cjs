// Homio Stay: a página em cada navegador, como cada aparelho, com os quadros por segundo
//
// Faz por automação o que se faria à mão nas ferramentas de desenvolvedor: abre a
// página em cada navegador, escolhe o modelo do celular (ou o computador), liga o
// marcador de quadros e usa a página do começo ao fim. Em cada navegador e em cada
// aparelho segue o mesmo roteiro (roteiro.cjs): a entrada do topo, as nove seções,
// a rolagem, o calendário, a conta da comissão, as dúvidas, o carrossel, o menu, o
// voltar ao topo e o botão de idioma. Conta os quadros por segundo em cada momento
// e confere se cada movimento chegou aonde devia. Não conserta nada: mede,
// fotografa e diz o que achou.
//
// Navegadores: Chrome, Edge e Firefox, se instalados, e os portáteis que o
// baixar.cjs traz (Brave, Opera, Vivaldi, LibreWolf, Zen e o WebKit, que é o motor
// do Safari: o Safari mesmo só existe em aparelho da Apple).
//
// Como se roda, de qualquer pasta (Node 20 ou mais novo; uma vez neste computador,
// `npm install --prefix scripts/sonda` e, para o WebKit, `npm ci --prefix scripts/navegadores`):
//   node scripts/navegadores/navegadores.cjs --lista                 navegadores e aparelhos que existem
//   node scripts/navegadores/navegadores.cjs                         todos os navegadores, quatro aparelhos, a página desta pasta
//   node scripts/navegadores/navegadores.cjs chrome,firefox          só esses
//   node scripts/navegadores/navegadores.cjs --aparelhos computador,pixel-7
//   node scripts/navegadores/navegadores.cjs --site https://endereco-publicado/
//                                                                    a página publicada, no lugar da desta pasta
//   node scripts/navegadores/navegadores.cjs chrome --lento 4        processador 4 vezes mais lento (só no Chromium)
//   node scripts/navegadores/navegadores.cjs --janela                com a janela do navegador à vista
//   node scripts/navegadores/navegadores.cjs chrome --telas          outra rodada: a página inteira, de tela em tela, com foto de cada parada
//   node scripts/navegadores/navegadores.cjs --sem-fotos             só as medidas
//   node scripts/navegadores/navegadores.cjs --sem-reduzir           pula a rodada com "reduzir movimento"
//   node scripts/navegadores/navegadores.cjs --resumo                só refaz o resumo com o que já foi medido
//   node scripts/navegadores/navegadores.cjs --pasta C:/Temp/copia   outra cópia da página (ver scripts/chrome.cjs)
//
// O que sai, em .tmp/navegadores/<origem>/ (origem é "local" ou o endereço do
// site; com --janela, ganha "-com-janela" no fim):
//   resumo.txt                          todos os navegadores lado a lado
//   <navegador>/<aparelho>.txt          o que foi conferido e medido naquele aparelho
//   <navegador>/<aparelho>.jpg          uma folha com as fotos daquele aparelho, para olhar
//   <navegador>/reduzir-movimento.txt   a rodada com "reduzir movimento" ligado
//   <navegador>/<aparelho>-telas.txt    com --telas: o que foi medido em cada parada, do topo ao rodapé
//   <navegador>/<aparelho>-telas.jpg    com --telas: a folha com a foto de cada parada
//   <navegador>/medidas.json            tudo, para outra ferramenta ler (e de onde sai o resumo)
// As fotos uma a uma são muitas e grandes: ficam na pasta temporária do sistema,
// em homio-stay-navegadores/_fotos/.
//
// A rodada comum fotografa cada passo e a primeira tela de cada seção. O que fica
// mais abaixo (num celular, mais da metade da página) só aparece com --telas, que
// não usa nada da página: desce, conta os quadros de cada parada e fotografa.
// Antes de cada foto ela lê a rolagem e anota a parada em que a página não ficou
// onde foi posta. A roda do mouse tem ferramenta à parte, o roda.cjs, e a prova
// das duas é o plantado.cjs.
//
// Medir de novo um navegador ou um aparelho só troca a parte dele: o resto do que
// já foi medido continua no resumo, cada linha com a hora em que foi medida.
//
// Um navegador por vez: a medida é de tempo, e dois navegadores abertos dividem o
// processador. Rodadas pedidas juntas entram em fila sozinhas (apoio.vez). Antes
// de cada aparelho a ferramenta olha quanto do processador está ocupado, espera
// até um minuto se estiver alto e marca no resumo se mediu assim mesmo. Medida
// feita com a máquina ocupada não vale: repetir só aquele navegador e aparelho.
//
// Sai com código 1 se alguma conferência falhar.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { RAIZ, servir, esperar } = require('../chrome.cjs');
const apoio = require('./apoio.cjs');
const onde = require('./onde.cjs');
const listaDeAparelhos = require('./aparelhos.cjs');
const roteiro = require('./roteiro.cjs');

const MOTORES = { chromium: './motores/chromium.cjs', gecko: './motores/gecko.cjs', webkit: './motores/webkit.cjs' };
const OCUPADA = 30;          // % do processador em uso, com o navegador fechado, acima do qual a máquina conta como ocupada
const DISPUTA = 70;          // % do processador em uso durante um momento medido (navegador e o resto), acima do qual o momento ganha um asterisco
const ESPERA = 60;           // segundos de espera, no máximo, para a máquina acalmar antes de cada aparelho
const PRAZO = 9 * 60e3;      // nenhum aparelho leva mais que isto: passou, o navegador travou

/* ── O que foi pedido ────────────────────────────────────────────── */

const args = process.argv.slice(2);
const valor = (nome) => { const i = args.indexOf(nome); if (i < 0) return ''; const v = args[i + 1] || ''; args.splice(i, 2); return v; };
const ligado = (nome) => { const i = args.indexOf(nome); if (i < 0) return false; args.splice(i, 1); return true; };
const SITE = valor('--site');
const APARELHOS_PEDIDOS = valor('--aparelhos').split(',').filter(Boolean);
const LENTO = Number(valor('--lento')) || 0;
const LISTA = ligado('--lista');
const JANELA = ligado('--janela');
const SEM_FOTOS = ligado('--sem-fotos');
const SEM_REDUZIR = ligado('--sem-reduzir');
const TELAS = ligado('--telas');
const SO_RESUMO = ligado('--resumo');
const NOMES = args.filter((a) => !a.startsWith('--')).flatMap((a) => a.split(',')).filter(Boolean);

const ORIGEM = (SITE ? new URL(SITE).host.replace(/[^a-z0-9.-]/gi, '_') : 'local') + (JANELA ? '-com-janela' : '');
const SAIDA = path.join(RAIZ, '.tmp', 'navegadores', ORIGEM);
const FOTOS = path.join(apoio.PASTA, '_fotos', ORIGEM);

/* ── Apoio ───────────────────────────────────────────────────────── */

// A pasta do projeto fica no OneDrive, que segura arquivo enquanto sincroniza
async function gravar(arquivo, conteudo) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(arquivo, conteudo); return; } catch (e) {
      if (vez >= 4 || !/EBUSY|EPERM/.test(e.code || '')) throw e;
      await esperar(2000);
    }
  }
}

const dois = (n) => String(n).padStart(2, '0');
const agora = () => { const d = new Date(); return `${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()} ${dois(d.getHours())}:${dois(d.getMinutes())}`; };
const virgula = (n, casas = 1) => (n === null || n === undefined ? '' : n.toFixed(casas).replace('.', ','));
const primeiraLinha = (e) => String(e && e.message ? e.message : e).split('\n')[0];
const vistoEmTexto = (visto) => (visto === null || visto === undefined ? '' : `: ${typeof visto === 'string' ? visto : JSON.stringify(visto)}`);

// Um erro solto, que ninguém esperava (a limpeza de um perfil que o navegador
// ainda segura, por exemplo), não derruba a rodada de todos os navegadores: é
// dito na tela, e a rodada segue
for (const tipo of ['unhandledRejection', 'uncaughtException']) {
  process.on(tipo, (e) => console.log(`  aviso: erro solto, a rodada segue: ${primeiraLinha(e)}`));
}

/** Navegador de teste que deixa atalho no menu Iniciar de quem usa o computador: a ferramenta tira, e diz. */
function tirarAtalhos(nav, dados, dizer) {
  if (!nav.portatil || !nav.executavel) return;
  const atalhos = apoio.atalhosDe(path.dirname(nav.executavel), { apagar: true });
  if (!atalhos.length) return;
  const nomes = atalhos.map((a) => `"${a.nome}"`).join(' e ');
  const ficaram = atalhos.filter((a) => !a.apagado).map((a) => `"${a.nome}"`);
  dizer(`  nota: o ${nav.titulo} criou ${atalhos.length === 1 ? 'um atalho' : `${atalhos.length} atalhos`} no menu Iniciar deste computador (${nomes}). ${ficaram.length ? `Não deu para apagar: ${ficaram.join(', ')}.` : 'A ferramenta apagou.'}`);
  const nota = `Só de rodar, o ${nav.titulo} cria atalho no menu Iniciar de quem usa o computador (${nomes}). A ferramenta apaga esses atalhos depois de cada rodada.`;
  if (!dados.notas.includes(nota)) dados.notas.push(nota);
}

async function carga(ms = 2500) {
  const antes = roteiro.cpu();
  await esperar(ms);
  return roteiro.ocupacao(antes, roteiro.cpu());
}

/** Os programas que mais usam o processador agora, pelo nome (só no Windows). Serve para dizer quem ocupava a máquina. */
function quemOcupa() {
  if (process.platform !== 'win32') return [];
  try {
    const saida = apoio.rodar('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
      '$n=(Get-CimInstance Win32_ComputerSystem).NumberOfLogicalProcessors; $a=Get-Process | Select-Object Id,ProcessName,CPU; Start-Sleep -Seconds 2; Get-Process | ForEach-Object { $p=$_; $x=$a | Where-Object Id -eq $p.Id | Select-Object -First 1; if ($x -and $null -ne $p.CPU -and $null -ne $x.CPU) { [pscustomobject]@{ N=$p.ProcessName; P=(($p.CPU-$x.CPU)/2/$n)*100 } } } | Group-Object N | ForEach-Object { "{0}={1:N0}" -f $_.Name, ($_.Group | Measure-Object P -Sum).Sum } ']);
    return saida.split(/\r?\n/).map((l) => l.trim().split('=')).filter((p) => p.length === 2 && Number(p[1]) >= 3).sort((a, b) => Number(b[1]) - Number(a[1])).slice(0, 4).map(([nome, pct]) => `${nome} ${pct}%`);
  } catch (e) { return []; }
}

/** Espera a máquina acalmar, até ESPERA segundos. Devolve quanto do processador ficou em uso e, se ficou alto, quem o usava. */
async function maquinaLivre(dizer) {
  let ocupada = await carga();
  const comeco = Date.now();
  let avisou = false;
  while (ocupada > OCUPADA && Date.now() - comeco < ESPERA * 1000) {
    if (!avisou) { dizer(`  máquina ocupada (${ocupada}% do processador em uso): esperando acalmar, até ${ESPERA} s`); avisou = true; }
    await esperar(4000);
    ocupada = await carga();
  }
  return { ocupada, quem: ocupada > OCUPADA ? quemOcupa() : [] };
}

const arquivoDeMedidas = (nome) => path.join(SAIDA, nome, 'medidas.json');
const lerMedidas = (nome) => { try { return JSON.parse(fs.readFileSync(arquivoDeMedidas(nome), 'utf8')); } catch (e) { return null; } };
const semFuncoes = (registro) => { for (const funcao of ['conferir', 'nota']) delete registro[funcao]; return registro; };
const estavaOcupada = (r) => r.cargaAntes > OCUPADA || r.cargaDepois > OCUPADA;
// Quantos momentos de um aparelho foram medidos com o processador disputado (o asterisco do resumo)
const disputados = (r) => (r.quadros || []).filter((q) => q.maquina > DISPUTA).length;

/* ── Um navegador ────────────────────────────────────────────────── */

async function medirNavegador(nav, aparelhos, url) {
  const motor = require(MOTORES[nav.motor]);
  const pasta = path.join(SAIDA, nav.nome);
  const programa = apoio.versao(nav.executavel);
  // O que já foi medido deste navegador continua: só troca o aparelho medido agora
  const dados = lerMedidas(nav.nome) || { aparelhos: [] };
  dados.navegador = { nome: nav.nome, titulo: nav.titulo, motor: nav.motor, programa, portatil: nav.portatil, versao: (dados.navegador && dados.navegador.versao) || '' };
  dados.pagina = url;
  dados.notas = [...(nav.receita.notas || [])];
  const guardar = () => gravar(arquivoDeMedidas(nav.nome), JSON.stringify(dados, null, 1));
  let falhas = 0;

  console.log(`\n════ ${nav.titulo}${programa ? ` ${programa}` : ''} (motor ${nav.motor}${nav.portatil ? ', portátil' : ''}) ════`);

  for (const aparelho of aparelhos) {
    const linhas = [];
    const dizer = (texto = '') => { console.log(texto); linhas.push(texto); };
    const comeco = Date.now();
    const registro = { aparelho, quando: agora(), conferencias: [], notas: [], quadros: [], erros: [], fotos: [] };
    dizer(`\n── ${nav.titulo}${programa ? ` ${programa}` : ''} · ${aparelho.titulo} (${aparelho.largura} × ${aparelho.altura}, densidade ${String(aparelho.densidade).replace('.', ',')}${aparelho.toque ? ', toque' : ', mouse'})${TELAS ? ' · tela por tela' : ''} ──`);
    dizer(`  programa: ${nav.executavel}`);
    dizer(`  página: ${url}`);
    dizer(`  quando: ${registro.quando}`);
    (nav.receita.notas || []).forEach((n) => dizer(`  nota do navegador: ${n}`));

    const antes = await maquinaLivre(dizer);
    registro.cargaAntes = antes.ocupada;
    registro.quemOcupava = antes.quem;
    dizer(antes.ocupada > OCUPADA
      ? `  AVISO: a medida começa com a máquina ocupada (${antes.ocupada}% do processador em uso${antes.quem.length ? `: ${antes.quem.join(', ')}` : ''}). Os quadros por segundo deste aparelho não valem sem repetir.`
      : `  máquina antes de abrir: ${antes.ocupada}% do processador em uso`);

    const pastaDasFotos = SEM_FOTOS ? '' : path.join(FOTOS, nav.nome, `${aparelho.nome}${TELAS ? '-telas' : ''}`);
    if (pastaDasFotos) { await apoio.apagar(pastaDasFotos); fs.mkdirSync(pastaDasFotos, { recursive: true }); }
    let sessao = null;
    try {
      sessao = await motor.abrir({ executavel: nav.executavel, receita: nav.receita, aparelho, reduzir: false, janela: JANELA });
      sessao.errosDoPrograma = nav.receita.errosDoPrograma || [];
      dados.navegador.versao = sessao.versao;
      registro.versao = sessao.versao;
      registro.comJanela = sessao.comJanela;
      dizer(`  ${sessao.versao}, ${sessao.comJanela ? 'com janela' : 'sem janela'}`);
      if (sessao.esperaDaRede) { registro.esperaDaRede = Math.round(sessao.esperaDaRede / 1000); dizer(`  o navegador levou ${registro.esperaDaRede} s para aceitar a primeira navegação depois de abrir (ver as notas dele)`); }
      sessao.notas.forEach((n) => { if (!dados.notas.includes(n)) dados.notas.push(n); dizer(`  nota do motor: ${n}`); });
      if (aparelho.lento) {
        if (sessao.lentidao) await sessao.lentidao(aparelho.lento);
        else dizer('  nota: este navegador não oferece o processador mais lento por automação. A medida saiu na velocidade normal.');
      }
      let relogio = null;
      const prazo = new Promise((_, falhar) => { relogio = setTimeout(() => falhar(new Error(`passou de ${PRAZO / 60e3} minutos: o navegador travou`)), PRAZO); });
      try {
        Object.assign(registro, await Promise.race([(TELAS ? roteiro.rodarTelas : roteiro.rodar)(sessao, { url, aparelho, pastaDasFotos, dizer }), prazo]));
      } finally { clearTimeout(relogio); }
    } catch (e) {
      registro.conferencias.push({ certo: false, oQue: 'o navegador abriu e a rodada chegou ao fim', visto: primeiraLinha(e) });
      dizer(`    FALHOU o navegador abriu e a rodada chegou ao fim: ${primeiraLinha(e)}`);
    } finally {
      if (sessao) await sessao.fechar().catch(() => {});
    }
    semFuncoes(registro);
    registro.levou = Math.round((Date.now() - comeco) / 1000);
    await esperar(3000); // o navegador termina de sair
    tirarAtalhos(nav, dados, dizer);
    // Um navegador com janela gasta processador por alguns segundos depois de fechado (o Firefox chegou a
    // 50%). Isso é dele, e passa. Outro programa ocupando a máquina não passa: por isso, se a primeira
    // leitura vier alta, mede-se de novo até duas vezes antes de marcar a medida como feita com a máquina ocupada
    registro.cargaDepois = await carga();
    for (let vez = 0; vez < 2 && registro.cargaDepois > OCUPADA; vez++) { await esperar(4000); registro.cargaDepois = await carga(); }
    tabela(registro, dizer);
    dizer(`  máquina depois de fechar: ${registro.cargaDepois}% do processador em uso${registro.cargaDepois > OCUPADA ? '. AVISO: a máquina terminou ocupada, e parte desta medida pode ter sido feita assim.' : ''}`);
    if (!SEM_FOTOS) await folha(nav, programa, registro, pasta, dizer, TELAS ? '-telas' : '');

    const erradas = registro.conferencias.filter((c) => !c.certo);
    falhas += erradas.length;
    const qual = `${nav.titulo} · ${aparelho.titulo}${TELAS ? ', tela por tela' : ''}`;
    dizer('');
    dizer(erradas.length ? `${qual}: ${erradas.length} de ${registro.conferencias.length} conferências falharam:` : `${qual}: ${registro.conferencias.length} de ${registro.conferencias.length} conferências certas.`);
    erradas.forEach((f) => dizer(`  - ${f.oQue}${vistoEmTexto(f.visto)}`));

    // A rodada de tela em tela é guardada à parte: não toma o lugar da rodada completa do mesmo aparelho
    if (TELAS) dados.telas = [...(dados.telas || []).filter((a) => a.aparelho.nome !== aparelho.nome), registro];
    else dados.aparelhos = [...dados.aparelhos.filter((a) => a.aparelho.nome !== aparelho.nome), registro];
    await gravar(path.join(pasta, `${aparelho.nome}${TELAS ? '-telas' : ''}.txt`), `${linhas.join('\n')}\n`);
    await guardar();
  }

  if (!SEM_REDUZIR && !TELAS) {
    const linhas = [];
    const dizer = (texto = '') => { console.log(texto); linhas.push(texto); };
    const computador = listaDeAparelhos.APARELHOS.find((a) => a.nome === 'computador');
    dizer(`\n── ${nav.titulo}${programa ? ` ${programa}` : ''} · com "reduzir movimento" ligado (${computador.titulo}) ──`);
    dizer(`  página: ${url}`);
    let sessao = null;
    let reduzido = null;
    try {
      sessao = await motor.abrir({ executavel: nav.executavel, receita: nav.receita, aparelho: computador, reduzir: true, janela: JANELA });
      sessao.errosDoPrograma = nav.receita.errosDoPrograma || [];
      sessao.escondeReduzir = nav.receita.escondeReduzirMovimento || '';
      reduzido = semFuncoes(await roteiro.rodarReduzido(sessao, { url, dizer }));
    } catch (e) {
      reduzido = { conferencias: [{ certo: false, oQue: 'a rodada com reduzir movimento abriu', visto: primeiraLinha(e) }], notas: [], quadros: [], erros: [] };
      dizer(`    FALHOU a rodada com reduzir movimento abriu: ${primeiraLinha(e)}`);
    } finally {
      if (sessao) await sessao.fechar().catch(() => {});
    }
    await esperar(2000);
    tirarAtalhos(nav, dados, dizer);
    reduzido.quando = agora();
    dados.reduzido = reduzido;
    falhas += reduzido.conferencias.filter((c) => !c.certo).length;
    await gravar(path.join(pasta, 'reduzir-movimento.txt'), `${linhas.join('\n')}\n`);
    await guardar();
  }
  return falhas;
}

/** A tabela de quadros por segundo de um aparelho, e as animações que rodavam em cada parada. */
function tabela(registro, dizer) {
  if (!registro.quadros.length) return;
  const imagens = registro.quadros.some((q) => q.imagens !== null);
  dizer(`\n  Quadros por segundo (régua: ${registro.regua || '?'} numa página em branco)`);
  dizer(`  ${'momento'.padEnd(46)}${'qps'.padStart(5)}${'lentos'.padStart(8)}${'pior'.padStart(7)}${'maior'.padStart(7)}${imagens ? 'imagens'.padStart(9) : ''}${'anim'.padStart(7)}${'máq.'.padStart(6)}`);
  for (const q of registro.quadros) {
    dizer(`  ${q.nome.padEnd(46)}${String(Math.round(q.qps)).padStart(5)}${(q.lentos === null ? '' : `${Math.round(q.lentos)}%`).padStart(8)}${virgula(q.pior, 0).padStart(7)}${virgula(q.maior, 0).padStart(7)}${imagens ? String(q.imagens === null ? '' : q.imagens).padStart(9) : ''}${q.anim.padStart(7)}${`${q.maquina}%`.padStart(6)}`);
  }
  const comAnimacao = registro.quadros.filter((q) => q.animacoes && q.animacoes.length);
  if (comAnimacao.length) {
    dizer('\n  Animações que rodavam em cada parada');
    comAnimacao.forEach((q) => dizer(`  ${q.nome}: ${q.animacoes.join('; ')}`));
  }
  dizer(`\n  Levou ${registro.levou} s.`);
}

/* ── A folha de fotos ────────────────────────────────────────────── */

// Uma folha por aparelho, com as fotos lado a lado e a legenda de cada uma. Quem
// monta é um navegador do Chromium, qualquer que seja o navegador medido. O
// sufixo separa a folha da rodada de tela em tela ("-telas") da folha da rodada completa
async function folha(nav, programa, registro, pasta, dizer, sufixo = '') {
  if (!registro.fotos || !registro.fotos.length) return;
  const montador = onde.todos().find((n) => n.motor === 'chromium' && n.executavel && !n.portatil) || onde.todos().find((n) => n.motor === 'chromium' && n.executavel);
  if (!montador) return;
  let sessao = null;
  const rascunho = path.join(os.tmpdir(), `homio-stay-folha-${process.pid}.html`);
  try {
    sessao = await require(MOTORES.chromium).abrir({ executavel: montador.executavel, receita: montador.receita, aparelho: { nome: 'folha', largura: 1500, altura: 900, densidade: 1, celular: false, toque: false, agente: '' } });
    const a = registro.aparelho;
    const largura = a.largura < 600 ? 200 : 480;
    const menor = registro.quadros.length ? registro.quadros.reduce((m, q) => (q.qps < m.qps ? q : m)) : null;
    const cabeca = `${nav.titulo} ${programa || ''} · ${a.titulo} (${a.largura} × ${a.altura})${sufixo ? ' · tela por tela' : ''} · ${registro.quando} · régua ${registro.regua || '?'} qps${menor ? ` · menor medida: ${Math.round(menor.qps)} qps em "${menor.nome}"` : ''}`;
    const figuras = registro.fotos.map((f) => `<figure><img src="file:///${f.arquivo.replace(/\\/g, '/')}" width="${largura}"><figcaption>${f.legenda}</figcaption></figure>`).join('');
    fs.writeFileSync(rascunho, `<!doctype html><meta charset="utf-8"><body style="margin:0;padding:10px;background:#555;color:#fff;font:13px/1.3 sans-serif"><h1 style="font-size:15px;margin:0 0 10px">${cabeca}</h1><div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start">${figuras}</div><style>figure{margin:0;width:${largura}px}img{display:block;height:auto}figcaption{padding:3px 0 6px}</style></body>`);
    await sessao.pagina.goto(`file:///${rascunho.replace(/\\/g, '/')}`, { waitUntil: 'load' });
    const arquivo = path.join(pasta, `${a.nome}${sufixo}.jpg`);
    fs.mkdirSync(pasta, { recursive: true });
    await sessao.pagina.screenshot({ path: arquivo, fullPage: true, type: 'jpeg', quality: 78 });
    registro.folha = arquivo;
    dizer(`  folha de fotos: ${arquivo.replace(/\\/g, '/')}`);
  } catch (e) {
    dizer(`  nota: não deu para montar a folha de fotos (${primeiraLinha(e)}). As fotos soltas estão em ${FOTOS.replace(/\\/g, '/')}`);
  } finally {
    if (sessao) await sessao.fechar().catch(() => {});
    try { fs.unlinkSync(rascunho); } catch (e) { /* fica para a limpeza do sistema */ }
  }
}

/* ── O resumo: todos os navegadores lado a lado ──────────────────── */

async function resumir() {
  if (!fs.existsSync(SAIDA)) { console.log(`Ainda não há medida em ${SAIDA}`); return; }
  const ordem = onde.todos().map((n) => n.nome);
  const lugar = (nome) => { const i = ordem.indexOf(nome); return i < 0 ? ordem.length : i; };
  const ordemDosAparelhos = listaDeAparelhos.APARELHOS.map((a) => a.nome);
  const lugarDoAparelho = (nome) => { const i = ordemDosAparelhos.indexOf(nome.replace(/-lento\d+$/, '')); return (i < 0 ? ordemDosAparelhos.length : i) + (/-lento/.test(nome) ? 0.5 : 0); };
  const dados = fs.readdirSync(SAIDA, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => lerMedidas(d.name)).filter(Boolean)
    .sort((a, b) => lugar(a.navegador.nome) - lugar(b.navegador.nome));
  dados.forEach((d) => { d.aparelhos = d.aparelhos || []; d.telas = d.telas || []; });
  dados.forEach((d) => [d.aparelhos, d.telas].forEach((lista) => lista.sort((a, b) => lugarDoAparelho(a.aparelho.nome) - lugarDoAparelho(b.aparelho.nome))));
  if (!dados.length) { console.log(`Ainda não há medida em ${SAIDA}`); return; }

  const L = [];
  const nome = (d) => `${d.navegador.titulo} ${d.navegador.programa || ''}`.trim();
  const certas = (lista) => `${lista.filter((c) => c.certo).length}/${lista.length}`;
  L.push(`Homio Stay em ${dados.length} ${dados.length === 1 ? 'navegador' : 'navegadores'}`);
  L.push(`Página: ${SITE || 'a desta pasta, servida no próprio computador'}`);
  L.push(`Resumo feito em ${agora()}. Cada linha traz a hora em que foi medida.`);
  L.push('');
  L.push('1. Por navegador e aparelho');
  L.push('   conf. = conferências certas de feitas; régua = quadros por segundo do navegador numa página em branco;');
  L.push('   menor = a menor medida do roteiro e onde; rolando = rolando a página inteira; dedo = rolando com o dedo;');
  L.push('   máq. = processador em uso com o navegador fechado, antes e depois da medida;');
  L.push(`   com * = quantos momentos daquela medida tiveram mais de ${DISPUTA}% do processador em uso (ver a parte 2).`);
  L.push('');
  L.push(`   ${'navegador'.padEnd(30)}${'aparelho'.padEnd(27)}${'conf.'.padStart(7)}${'régua'.padStart(7)}${'menor'.padStart(7)}  ${'onde'.padEnd(42)}${'rolando'.padStart(8)}${'dedo'.padStart(6)}${'máq.'.padStart(10)}  medido em`);
  for (const d of dados) {
    for (const a of d.aparelhos) {
      const menor = a.quadros.length ? a.quadros.reduce((m, q) => (q.qps < m.qps ? q : m)) : null;
      const de = (n) => { const q = a.quadros.find((x) => x.nome === n); return q ? String(Math.round(q.qps)) : ''; };
      L.push(`   ${nome(d).padEnd(30)}${a.aparelho.titulo.padEnd(27)}${certas(a.conferencias).padStart(7)}${String(a.regua || '').padStart(7)}${String(menor ? Math.round(menor.qps) : '').padStart(7)}  ${(menor ? menor.nome : '').padEnd(42)}${de('rolando a página inteira').padStart(8)}${de('rolando com o dedo').padStart(6)}${`${a.cargaAntes}% ${a.cargaDepois}%`.padStart(10)}  ${a.quando}${estavaOcupada(a) ? '  MÁQUINA OCUPADA' : ''}${disputados(a) ? `  ${disputados(a)} com *` : ''}`);
    }
    // Navegador que esconde da página o pedido de reduzir movimento: não há conferência, e a linha diz por quê
    if (d.reduzido) L.push(`   ${nome(d).padEnd(30)}${'reduzir movimento'.padEnd(27)}${(d.reduzido.naoRepassa ? '' : certas(d.reduzido.conferencias)).padStart(7)}${''.padStart(14)}  ${(d.reduzido.naoRepassa ? 'o navegador esconde o pedido da página' : '').padEnd(42)}${''.padStart(24)}  ${d.reduzido.quando || ''}`);
  }

  L.push('');
  L.push('2. Quadros por segundo em cada momento, navegador ao lado de navegador');
  L.push(`   Um asterisco marca o momento medido com mais de ${DISPUTA}% do processador em uso, somando o navegador e o que mais`);
  L.push('   rodava no computador. Se o mesmo momento não tem asterisco nos outros aparelhos, havia outro programa disputando');
  L.push('   a máquina: aquele número não vale sem repetir.');
  const aparelhos = [...new Set(dados.flatMap((d) => d.aparelhos.map((a) => a.aparelho.nome)))].sort((a, b) => lugarDoAparelho(a) - lugarDoAparelho(b));
  for (const nomeDoAparelho of aparelhos) {
    const com = dados.map((d) => ({ d, a: d.aparelhos.find((x) => x.aparelho.nome === nomeDoAparelho) })).filter((x) => x.a && x.a.quadros.length);
    if (!com.length) continue;
    L.push('');
    L.push(`   ${com[0].a.aparelho.titulo} (${com[0].a.aparelho.largura} × ${com[0].a.aparelho.altura})`);
    L.push(`   ${'momento'.padEnd(46)}${com.map((x) => x.d.navegador.titulo.split(' ')[0].slice(0, 9).padStart(10)).join('')}`);
    L.push(`   ${'régua (página em branco)'.padEnd(46)}${com.map((x) => String(x.a.regua || '').padStart(10)).join('')}`);
    const momentos = [...new Set(com.flatMap((x) => x.a.quadros.map((q) => q.nome)))];
    for (const m of momentos) {
      L.push(`   ${m.padEnd(46)}${com.map((x) => { const q = x.a.quadros.find((y) => y.nome === m); return (q ? `${Math.round(q.qps)}${q.maquina > DISPUTA ? '*' : ''}` : '').padStart(10); }).join('')}`);
    }
    if (com.some((x) => estavaOcupada(x.a))) L.push(`   ${'(máquina ocupada na medida)'.padEnd(46)}${com.map((x) => (estavaOcupada(x.a) ? 'sim' : '').padStart(10)).join('')}`);
  }

  L.push('');
  L.push('3. O que falhou');
  let falhas = 0;
  for (const d of dados) {
    // Falha de uma medida com momentos disputados leva o aviso junto: com a máquina ocupada um movimento
    // atrasa e uma conferência de tempo falha sem a página ter defeito
    const aviso = (a) => (estavaOcupada(a) || disputados(a) ? ` [medida com ${estavaOcupada(a) ? 'a máquina ocupada' : `${disputados(a)} ${disputados(a) === 1 ? 'momento disputado' : 'momentos disputados'}`}: repetir antes de concluir]` : '');
    const lista = [
      ...d.aparelhos.flatMap((a) => a.conferencias.filter((c) => !c.certo).map((c) => ({ ...c, onde: a.aparelho.titulo, aviso: aviso(a) }))),
      ...d.telas.flatMap((a) => a.conferencias.filter((c) => !c.certo).map((c) => ({ ...c, onde: `${a.aparelho.titulo}, tela por tela`, aviso: aviso(a) }))),
      ...((d.reduzido && d.reduzido.conferencias) || []).filter((c) => !c.certo).map((c) => ({ ...c, onde: 'reduzir movimento', aviso: '' })),
    ];
    falhas += lista.length;
    lista.forEach((f) => L.push(`   ${nome(d)} · ${f.onde}: ${f.oQue}${vistoEmTexto(f.visto)}${f.aviso}`));
  }
  if (!falhas) L.push('   Nada.');

  let secao = 4;
  if (dados.some((d) => d.telas.length)) {
    L.push('');
    L.push(`${secao++}. A página inteira, tela por tela (--telas)`);
    L.push('   Do topo ao rodapé, parando de tela em tela. telas = quantas paradas; chegando = a menor medida logo depois de');
    L.push('   chegar a uma tela, com os blocos dela entrando; parada = a menor medida com a tela já parada; ao lado, em que tela.');
    L.push('');
    L.push(`   ${'navegador'.padEnd(30)}${'aparelho'.padEnd(27)}${'conf.'.padStart(7)}${'telas'.padStart(7)}${'régua'.padStart(7)}${'chegando'.padStart(10)}  ${'onde'.padEnd(24)}${'parada'.padStart(8)}  ${'onde'.padEnd(24)}${'máq.'.padStart(10)}  medido em`);
    for (const d of dados) {
      for (const a of d.telas) {
        const menorDe = (fim) => { const l = a.quadros.filter((q) => q.nome.endsWith(fim)); return l.length ? l.reduce((m, q) => (q.qps < m.qps ? q : m)) : null; };
        const celula = (fim) => { const q = menorDe(fim); return q ? [String(Math.round(q.qps)), q.nome.slice(0, -fim.length)] : ['', '']; };
        const [chegando, ondeChegando] = celula(', chegando');
        const [parada, ondeParada] = celula(', parada');
        L.push(`   ${nome(d).padEnd(30)}${a.aparelho.titulo.padEnd(27)}${certas(a.conferencias).padStart(7)}${String(a.paradas || '').padStart(7)}${String(a.regua || '').padStart(7)}${chegando.padStart(10)}  ${ondeChegando.padEnd(24)}${parada.padStart(8)}  ${ondeParada.padEnd(24)}${`${a.cargaAntes}% ${a.cargaDepois}%`.padStart(10)}  ${a.quando}${estavaOcupada(a) ? '  MÁQUINA OCUPADA' : ''}${disputados(a) ? `  ${disputados(a)} com *` : ''}`);
      }
    }
  }
  // O movimento curto que tocou fora da tela não é falha, mas é coisa para o dono da página saber
  const curtos = dados.flatMap((d) => [
    ...d.aparelhos.map((a) => ({ a, onde: a.aparelho.titulo })),
    ...d.telas.map((a) => ({ a, onde: `${a.aparelho.titulo}, tela por tela` })),
  ].filter(({ a }) => (a.curtas || []).length).map(({ a, onde }) => `   ${nome(d)} · ${onde}: ${a.curtas.slice(0, 4).join(' | ')}`));
  if (curtos.length) {
    L.push('');
    L.push(`${secao++}. Movimento curto que tocou com o elemento ainda fora da tela`);
    L.push('   Não é falha: é um movimento com começo e fim (uma dica, por exemplo), que acaba sozinho em poucos segundos e não');
    L.push('   pesa. Fica anotado porque quem estava olhando não viu. A leitura depende do instante e de onde a rolagem parou:');
    L.push('   não aparecer aqui não quer dizer que o movimento sempre toca à vista.');
    curtos.forEach((linha) => L.push(linha));
  }
  // A página que não fica onde a rolagem foi pedida também não é falha da rodada, mas muda a foto
  const desviadas = dados.flatMap((d) => d.telas.filter((a) => (a.desvios || []).length).map((a) => `   ${nome(d)} · ${a.aparelho.titulo}: ${a.desvios.slice(0, 4).join(' | ')}`));
  if (desviadas.length) {
    L.push('');
    L.push(`${secao++}. Paradas em que a página não ficou onde a rolagem foi pedida`);
    L.push('   A rodada de tela em tela rola até um ponto e não mexe mais. Se na hora da foto a página está em outro, quem');
    L.push('   moveu foi o navegador ou a página, e a foto mostra outro trecho. Para contar esses recuos com a roda do mouse:');
    L.push('   node scripts/navegadores/roda.cjs');
    desviadas.forEach((linha) => L.push(linha));
  }
  if (dados.some((d) => (d.notas || []).length)) {
    L.push('');
    L.push(`${secao++}. O que saber de cada navegador`);
    for (const d of dados) (d.notas || []).forEach((n) => L.push(`   ${d.navegador.titulo}: ${n}`));
  }
  const ocupados = dados.flatMap((d) => d.aparelhos.filter(estavaOcupada).map((a) => ({ d, a })));
  if (ocupados.length) {
    L.push('');
    L.push(`${secao++}. Medidos com a máquina ocupada (os quadros por segundo não valem sem repetir)`);
    ocupados.forEach(({ d, a }) => L.push(`   ${nome(d)} · ${a.aparelho.titulo}: ${a.cargaAntes}% do processador em uso antes de abrir e ${a.cargaDepois}% depois de fechar${a.quemOcupava && a.quemOcupava.length ? ` (${a.quemOcupava.join(', ')})` : ''}`));
    L.push(`   Para repetir um: node scripts/navegadores/navegadores.cjs <navegador> --aparelhos <aparelho>${SITE ? ` --site ${SITE}` : ''} --sem-reduzir`);
  }
  L.push('');
  L.push('Não é medido aqui: Safari de verdade (só o motor dele, o WebKit), celular de verdade e o olhar de gente.');
  await gravar(path.join(SAIDA, 'resumo.txt'), `${L.join('\n')}\n`);
  console.log(`\n${L.join('\n')}`);
  console.log(`\nResumo em ${path.join(SAIDA, 'resumo.txt').replace(/\\/g, '/')}`);
}

/* ── A rodada ────────────────────────────────────────────────────── */

(async () => {
  if (LISTA) {
    console.log('Navegadores:');
    for (const n of onde.todos()) console.log(`  ${n.nome.padEnd(11)}${n.titulo.padEnd(26)}${n.motor.padEnd(10)}${n.executavel ? n.executavel : `não está neste computador${n.portatil ? ` (node scripts/navegadores/baixar.cjs ${n.nome})` : ''}`}`);
    console.log('\nAparelhos (com * os que rodam quando nada é pedido):');
    for (const a of listaDeAparelhos.APARELHOS) console.log(`  ${listaDeAparelhos.PADRAO.includes(a.nome) ? '*' : ' '} ${a.nome.padEnd(27)}${a.titulo.padEnd(28)}${`${a.largura} × ${a.altura}`.padEnd(12)}densidade ${String(a.densidade).replace('.', ',')}${a.toque ? ', toque' : ', mouse'}`);
    return;
  }
  if (SO_RESUMO) { await resumir(); return; }

  const navegadores = onde.escolher(NOMES);
  let aparelhos = listaDeAparelhos.escolher(APARELHOS_PEDIDOS);
  if (LENTO > 1) aparelhos = aparelhos.map((a) => ({ ...a, nome: `${a.nome}-lento${LENTO}`, titulo: `${a.titulo}, lento ${LENTO}x`, lento: LENTO }));
  if (!navegadores.length) { console.error('Nenhum navegador para medir neste computador.'); process.exit(1); }

  const local = SITE ? null : await servir();
  const url = SITE || local.url;
  let falhas = 0;
  try {
    for (const nav of navegadores) {
      falhas += await apoio.vez(() => medirNavegador(nav, aparelhos, url), { quem: `medição do ${nav.titulo}` });
    }
  } finally {
    if (local) await local.fechar();
  }
  await resumir();
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
