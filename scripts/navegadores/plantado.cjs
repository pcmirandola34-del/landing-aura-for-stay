// Homio Stay: a prova das ferramentas que acusam a rolagem que recua
//
// Planta o defeito numa cópia da página e vê se as duas ferramentas acusam. O
// defeito plantado é um arquivo de script a mais que, dois segundos depois de
// cada rolagem, sobe a página 40 px sem ninguém pedir. A prova roda no Chrome,
// que sozinho não recua (visto em 24/12/2026): o que aparecer é do defeito.
//
//   roda.cjs chrome                                         tem de contar o recuo e sair com código 1
//   navegadores.cjs chrome --aparelhos computador --telas   tem de anotar as paradas em que a página não
//                                                           ficou onde a rolagem foi pedida, na rodada e no resumo
//
// Como se roda, de qualquer pasta, com o computador livre:
//   node scripts/navegadores/plantado.cjs
//
// Leva perto de 7 minutos e meio (medido em 24/12/2026). Uns 5 são da descida
// depressa do roda.cjs: com o recuo plantado a página nunca fica parada no fim,
// e a roda gira até o limite de 800 giros.
//
// A cópia vai para a pasta temporária do sistema (homio-stay-plantados/), uma
// pasta nova por rodada, como no scripts/conferir/plantados.cjs. O que as duas
// ferramentas gravam fica dentro da cópia, e não no .tmp/ do projeto, e a rodada
// de tela em tela vai sem fotos, para não trocar as da página de verdade. Este
// programa não apaga nada: quem quiser, apaga a pasta.
//
// MEXEU no roda.cjs ou na rodada de tela em tela (rodarTelas, em roteiro.cjs)?
// Rodar este programa antes de confiar neles.
//
// Sai com código 1 se alguma das duas não acusou.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { PROJETO } = require('../chrome.cjs');

const COPIAS = path.join(os.tmpdir(), 'homio-stay-plantados');
// O que a página precisa para abrir: é isto que vai para a cópia (a mesma lista do scripts/conferir/plantados.cjs)
const DA_PAGINA = ['index.html', '404.html', 'en', 'css', 'tema', 'interface', 'celular', 'assets', 'cabecalho-homio'];
const RECUO = 40;      // px que o defeito sobe
const DEMORA = 2000;   // ms depois da última rolagem: a página já parou, e as duas ferramentas ainda estão olhando

const DEFEITO = `// Defeito plantado, só nesta cópia: ${DEMORA} ms depois de cada rolagem, a página sobe ${RECUO} px sem ninguém pedir
(() => {
  let espera = 0;
  let meu = -1; // onde o passo do próprio defeito vai parar: esse evento de rolagem não conta
  window.addEventListener('scroll', () => {
    if (Math.round(window.scrollY) === meu) return;
    clearTimeout(espera);
    espera = setTimeout(() => {
      meu = Math.round(Math.max(0, window.scrollY - ${RECUO}));
      window.scrollBy({ top: -${RECUO}, left: 0, behavior: 'instant' });
    }, ${DEMORA});
  }, { passive: true });
})();
`;

/** A cópia da página, com o defeito. Devolve a pasta. */
function plantar() {
  fs.mkdirSync(COPIAS, { recursive: true });
  const pasta = fs.mkdtempSync(path.join(COPIAS, 'recuo-'));
  for (const nome of DA_PAGINA) fs.cpSync(path.join(PROJETO, nome), path.join(pasta, nome), { recursive: true });
  fs.writeFileSync(path.join(pasta, 'interface', 'plantado.js'), DEFEITO);
  const html = path.join(pasta, 'index.html');
  const antes = fs.readFileSync(html, 'utf8');
  if (!antes.includes('</body>')) throw new Error('não achei onde plantar no index.html: "</body>"');
  fs.writeFileSync(html, antes.replace('</body>', () => '  <script src="interface/plantado.js"></script>\n</body>'));
  return pasta;
}

function rodar(args) {
  const r = spawnSync(process.execPath, args, { cwd: PROJETO, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return { codigo: r.status, texto: `${r.stdout || ''}${r.stderr || ''}` };
}

const linhasCom = (texto, padrao, quantas = 3) => texto.split('\n').filter((l) => padrao.test(l)).slice(0, quantas).map((l) => `      ${l.trim().slice(0, 260)}`);

(() => {
  const pasta = plantar();
  console.log('Prova das ferramentas da rolagem, com o defeito plantado');
  console.log(`Cópia: ${pasta.replace(/\\/g, '/')}`);
  let falhas = 0;

  // 1. A roda do mouse
  const roda = rodar([path.join('scripts', 'navegadores', 'roda.cjs'), 'chrome', '--pasta', pasta]);
  const contou = /a rolagem recuou|a página se mexeu|antes do fim da página/.test(roda.texto);
  const acusouRoda = contou && roda.codigo === 1;
  if (!acusouRoda) falhas++;
  console.log(`\n  roda do mouse (roda.cjs chrome): ${acusouRoda ? 'ACUSOU' : 'NÃO ACUSOU'} (saiu com código ${roda.codigo})`);
  linhasCom(roda.texto, /devagar|depressa|não deu para medir/, 4).forEach((l) => console.log(l));
  if (!acusouRoda && !/devagar|depressa/.test(roda.texto)) console.log(`      ${roda.texto.trim().split('\n').slice(-6).join('\n      ')}`);

  // 2. A rodada de tela em tela
  const telas = rodar([path.join('scripts', 'navegadores', 'navegadores.cjs'), 'chrome', '--aparelhos', 'computador', '--telas', '--sem-fotos', '--pasta', pasta]);
  const naRodada = /nota\s+a página não ficou onde a rolagem foi pedida/.test(telas.texto);
  const noResumo = /Paradas em que a página não ficou onde a rolagem foi pedida/.test(telas.texto);
  if (!naRodada || !noResumo) falhas++;
  console.log(`\n  tela por tela (navegadores.cjs chrome --telas): ${naRodada ? 'ACUSOU na rodada' : 'NÃO ACUSOU na rodada'}, ${noResumo ? 'ACUSOU no resumo' : 'NÃO ACUSOU no resumo'} (saiu com código ${telas.codigo})`);
  linhasCom(telas.texto, /a página não ficou onde a rolagem foi pedida|pedida a \d+ px do alto/, 3).forEach((l) => console.log(l));
  if (!naRodada && !noResumo) console.log(`      ${telas.texto.trim().split('\n').slice(-6).join('\n      ')}`);

  console.log(falhas ? `\n${falhas} das 2 ferramentas não acusou o defeito plantado.` : '\nAs 2 ferramentas acusaram o defeito plantado.');
  process.exit(falhas ? 1 : 0);
})();
