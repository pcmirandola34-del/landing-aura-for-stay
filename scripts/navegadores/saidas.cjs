// Homio Stay: as saídas da página respondem?
//
// A página leva o visitante para fora em alguns pontos: o checkout do Aura (um
// botão por plano), a agenda de demonstração da Homio, o WhatsApp e os endereços
// do cabeçalho e do rodapé da Homio. Esta ferramenta lê a página em português e
// em inglês, junta os endereços de fora e pede cada um, uma vez, como um
// navegador pediria. Diz o que cada um respondeu, para onde foi levado e o título
// da página que chegou. Não clica em nada, não preenche nada e não compra nada.
//
// O endereço do WhatsApp não é pedido: ele leva o número e a mensagem pronta, e
// pedir seria mandar isso para fora. Dele confere-se a forma (número só com
// algarismos, mensagem escrita) e mostra-se a mensagem que o visitante veria.
//
// Como se roda, de qualquer pasta (Node 20 ou mais novo, com internet):
//   node scripts/navegadores/saidas.cjs                                  a página desta pasta
//   node scripts/navegadores/saidas.cjs --site https://endereco-publicado/   a página publicada
//   node scripts/navegadores/saidas.cjs --pasta C:/Temp/copia            outra cópia (ver scripts/chrome.cjs)
//
// O que sai: a tabela na tela e em .tmp/navegadores/<origem>/saidas.txt (origem é
// "local" ou o endereço do site). Sai com código 1 se alguma saída não responder
// ou responder com erro.

const fs = require('fs');
const path = require('path');
const { RAIZ, esperar } = require('../chrome.cjs');

const args = process.argv.slice(2);
const SITE = (() => { const i = args.indexOf('--site'); return i < 0 ? '' : (args[i + 1] || ''); })();
const ORIGEM = SITE ? new URL(SITE).host.replace(/[^a-z0-9.-]/gi, '_') : 'local';
const SAIDA = path.join(RAIZ, '.tmp', 'navegadores', ORIGEM, 'saidas.txt');
// Um navegador comum, sem nada que diga de quem é o pedido
const AGENTE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const PRAZO = 25000;

async function pedir(url) {
  const controle = new AbortController();
  const relogio = setTimeout(() => controle.abort(), PRAZO);
  try {
    const resposta = await fetch(url, { redirect: 'follow', signal: controle.signal, headers: { 'user-agent': AGENTE, accept: 'text/html,application/xhtml+xml,*/*;q=0.8', 'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8' } });
    const tipo = (resposta.headers.get('content-type') || '').split(';')[0];
    let titulo = '';
    if (/html/.test(tipo)) {
      const texto = await resposta.text();
      titulo = ((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(texto) || [])[1] || '').replace(/\s+/g, ' ').trim().slice(0, 70);
    }
    return { estado: resposta.status, final: resposta.url, tipo, titulo };
  } catch (e) {
    return { estado: 0, erro: e.name === 'AbortError' ? `não respondeu em ${PRAZO / 1000} s` : String((e.cause && e.cause.code) || e.message) };
  } finally {
    clearTimeout(relogio);
  }
}

/** O HTML da página em português e em inglês: do site, ou da pasta. */
async function paginas() {
  if (SITE) {
    const base = SITE.endsWith('/') ? SITE : `${SITE}/`;
    const lidas = [];
    for (const [idioma, url] of [['português', base], ['inglês', `${base}en/`]]) {
      const resposta = await fetch(url, { headers: { 'user-agent': AGENTE } });
      if (!resposta.ok) throw new Error(`${url} respondeu ${resposta.status}`);
      lidas.push({ idioma, html: await resposta.text() });
    }
    return lidas;
  }
  return [['português', 'index.html'], ['inglês', 'en/index.html']].map(([idioma, arquivo]) => ({ idioma, html: fs.readFileSync(path.join(RAIZ, arquivo), 'utf8') }));
}

(async () => {
  // Os endereços de fora que estão em links de clicar (<a href>), com o texto de cada um e em que idioma aparecem
  const achados = new Map();
  for (const { idioma, html } of await paginas()) {
    const semComentario = html.replace(/<!--[\s\S]*?-->/g, '');
    for (const m of semComentario.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const url = m[1].replace(/&amp;/g, '&');
      const texto = m[2].replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().slice(0, 34);
      const item = achados.get(url) || { url, textos: new Set(), idiomas: new Set() };
      if (texto) item.textos.add(texto);
      item.idiomas.add(idioma);
      achados.set(url, item);
    }
  }
  const lista = [...achados.values()];
  const L = [];
  let falhas = 0;
  L.push(`Homio Stay: as saídas da página (${SITE || 'a desta pasta'})`);
  L.push(`${lista.length} endereços de fora, nas páginas em português e em inglês.`);
  L.push('');
  for (const item of lista) {
    const onde = `[${[...item.idiomas].join(' e ')}] ${[...item.textos].slice(0, 3).map((t) => `"${t}"`).join(', ')}`;
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(item.url)) {
      const u = new URL(item.url);
      const numero = u.hostname === 'wa.me' ? u.pathname.slice(1) : (u.searchParams.get('phone') || '');
      const mensagem = u.searchParams.get('text') || '';
      const certo = /^\d{12,13}$/.test(numero) && mensagem.length > 0;
      if (!certo) falhas++;
      L.push(`${certo ? 'ok    ' : 'FALHOU'} WhatsApp (não pedido, só a forma): número com ${numero.length} algarismos, mensagem "${mensagem}"`);
      L.push(`       ${onde}`);
      continue;
    }
    const r = await pedir(item.url);
    const certo = r.estado >= 200 && r.estado < 400;
    if (!certo) falhas++;
    L.push(`${certo ? 'ok    ' : 'FALHOU'} ${r.estado || '---'}  ${item.url}`);
    L.push(`       ${onde}`);
    if (r.erro) L.push(`       ${r.erro}`);
    else L.push(`       ${r.final === item.url ? 'ficou no mesmo endereço' : `foi levado a ${r.final}`}${r.titulo ? `, título "${r.titulo}"` : ''}`);
    await esperar(300); // sem pressa: são poucos pedidos, um de cada vez
  }
  L.push('');
  L.push(falhas ? `${falhas} de ${lista.length} saídas com problema.` : `As ${lista.length} saídas responderam.`);
  console.log(L.join('\n'));
  fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
  for (let vez = 1; ; vez++) {
    try { fs.writeFileSync(SAIDA, `${L.join('\n')}\n`); break; } catch (e) {
      if (vez >= 4 || !/EBUSY|EPERM/.test(e.code || '')) throw e;
      await esperar(2000); // o OneDrive segura arquivo enquanto sincroniza
    }
  }
  console.log(`\nGravado em ${SAIDA.replace(/\\/g, '/')}`);
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
