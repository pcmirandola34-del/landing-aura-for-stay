// Homio Stay: onde está cada navegador que a medição sabe abrir
//
// Junta os navegadores instalados no computador (Chrome, Edge e Firefox) com os
// portáteis, que o baixar.cjs põe na pasta temporária do sistema (Brave, Opera,
// Vivaldi, LibreWolf, Zen e o WebKit, que é o motor do Safari). Cada um diz o
// motor: é ele que decide como o navegador é comandado.
//   chromium   Chrome, Edge, Brave, Opera e Vivaldi: pelo puppeteer-core
//   gecko      Firefox, LibreWolf e Zen: pelo puppeteer-core, por WebDriver BiDi
//   webkit     o WebKit da Playwright, no lugar do Safari
//
// Este arquivo não se roda: é usado pelo navegadores.cjs.
//   node scripts/navegadores/navegadores.cjs --lista     mostra quais existem neste computador
//
// O caminho do Chrome mora em scripts/chrome.cjs e vem de lá. Os do Edge e do
// Firefox moram aqui (o do Firefox está também em scripts/firefox/firefox.cjs,
// que é uma ferramenta à parte). Para usar outro programa:
//   EDGE="C:/caminho/msedge.exe" FIREFOX="C:/caminho/firefox.exe" node scripts/navegadores/navegadores.cjs
// Os portáteis não têm caminho escrito: cada receita diz onde o programa fica
// dentro da pasta dela.

const fs = require('fs');
const path = require('path');
const { CHROME } = require('../chrome.cjs');
const apoio = require('./apoio.cjs');

const RECEITAS = path.join(__dirname, 'receitas');
const primeiro = (lista) => lista.filter(Boolean).find((c) => fs.existsSync(c)) || '';

// A ordem em que aparecem na lista e no relatório: por motor
const ORDEM = ['chrome', 'edge', 'brave', 'opera', 'vivaldi', 'firefox', 'librewolf', 'zen', 'webkit'];

function instalados() {
  return [
    // O chrome.cjs aceita o Edge no lugar do Chrome quando o Chrome falta: aqui só vale o Chrome mesmo
    { nome: 'chrome', titulo: 'Chrome', motor: 'chromium', executavel: /chrome/i.test(path.basename(CHROME || '')) ? CHROME : '' },
    {
      nome: 'edge', titulo: 'Edge', motor: 'chromium',
      executavel: primeiro([process.env.EDGE, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/microsoft-edge']),
      // O Edge não abre pelo caminho comum do Puppeteer: o motor o chama direto e se
      // liga pela porta de comando (motores/chromium.cjs, abrirPelaPorta). O nome dá a
      // pasta do perfil, que é sempre a mesma e é apagada antes e depois
      receita: {
        nome: 'edge',
        pelaPorta: true,
        notas: ['O Edge instalado neste computador não abre pelo caminho comum da automação (o Puppeteer desiste em menos de um segundo, e o Edge fica aberto, sem janela e sem dono). A medição o chama direto e se liga a ele pela porta de comando. Para a página não muda nada: é o mesmo Edge, com um perfil vazio.'],
      },
    },
    {
      nome: 'firefox', titulo: 'Firefox', motor: 'gecko',
      executavel: primeiro([process.env.FIREFOX, 'C:/Program Files/Mozilla Firefox/firefox.exe', 'C:/Program Files (x86)/Mozilla Firefox/firefox.exe', '/Applications/Firefox.app/Contents/MacOS/firefox', '/usr/bin/firefox']),
    },
  ].map((n) => ({ ...n, receita: n.receita || {}, portatil: false }));
}

function portateis() {
  if (!fs.existsSync(RECEITAS)) return [];
  return fs.readdirSync(RECEITAS).filter((f) => f.endsWith('.cjs')).map((f) => {
    const receita = require(path.join(RECEITAS, f));
    return { nome: receita.nome, titulo: receita.titulo, motor: receita.motor, executavel: receita.executavel(path.join(apoio.PASTA, receita.nome)) || '', receita, portatil: true };
  });
}

/** Todos os navegadores que a medição conhece, existam ou não neste computador (executavel vazio: não existe). */
function todos() {
  const lista = [...instalados(), ...portateis()];
  const lugar = (n) => { const i = ORDEM.indexOf(n.nome); return i < 0 ? ORDEM.length : i; };
  return lista.sort((a, b) => lugar(a) - lugar(b) || a.nome.localeCompare(b.nome));
}

/** Os pedidos pelo nome. Sem pedido, todos os que existem. Para com erro se um nome pedido não existe ou não está no computador. */
function escolher(nomes) {
  const lista = todos();
  if (!nomes || !nomes.length || nomes.includes('todos')) return lista.filter((n) => n.executavel);
  return nomes.map((nome) => {
    const n = lista.find((x) => x.nome === nome);
    if (!n) throw new Error(`Não conheço o navegador "${nome}". Conheço: ${lista.map((x) => x.nome).join(', ')}`);
    if (!n.executavel) throw new Error(`O ${n.titulo} não está neste computador.${n.portatil ? ` Para baixar: node scripts/navegadores/baixar.cjs ${n.nome}` : ''}`);
    return n;
  });
}

module.exports = { escolher, todos };
