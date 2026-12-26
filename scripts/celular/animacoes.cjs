// Diz QUAIS animações estão rodando em cada seção da página, e quais delas
// rodam fora da tela. O `scripts/sonda/peso.cjs` só dá a conta ("38/35": 38
// rodando, 35 fora da tela); esta ferramenta dá o nome de cada uma e a peça em
// que ela roda, para achar de onde vem o trabalho à toa.
//
//   node scripts/celular/animacoes.cjs                       em 390 px, todas as seções
//   node scripts/celular/animacoes.cjs --largura 1440
//   node scripts/celular/animacoes.cjs --paradas plataforma,depoimento
//   node scripts/celular/animacoes.cjs --arquivo en/index.html
//   node scripts/celular/animacoes.cjs --pasta C:/Temp/copia   outra cópia da página (ver scripts/chrome.cjs)
//
// Para em cada seção do mesmo jeito que o peso.cjs (rola até 60 px acima dela e
// espera 3,5 s) e lista as animações em andamento, agrupadas por nome e por
// peça. "Fora" é a mesma conta do peso.cjs: a peça inteira mais de 50 px acima
// ou abaixo da tela. "De lado" é a peça que está na altura da tela, mas além da
// borda esquerda ou direita (cartão de uma fileira que desliza, por exemplo): o
// peso.cjs não conta essas como fora.
//
// Só lê, não grava nada. É o Chrome de computador numa janela estreita, e não
// um celular de verdade.

const { abrir, esperar, servir } = require('../chrome.cjs');

const args = process.argv.slice(2);
const valor = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : padrao;
};
const largura = Number(valor('largura', 390));
const arquivo = valor('arquivo', 'index.html');
const TODAS = ['topo', 'plataforma', 'reservas', 'depoimento', 'para-quem', 'resultados', 'planos', 'duvidas', 'agendar'];
const paradas = String(valor('paradas', TODAS.join(','))).split(',');

(async () => {
  if (!Number.isInteger(largura) || largura < 1) throw new Error('--largura pede um número inteiro maior que zero.');
  const site = await servir();
  const altura = largura < 700 ? 844 : 900;
  const navegador = await abrir({ largura: largura + 40, altura: 1100 });
  try {
    const pagina = await navegador.newPage();
    await pagina.setViewport({ width: largura, height: altura });
    await pagina.goto(`${site.url}/${arquivo}`, { waitUntil: 'load' });
    await esperar(4500); // a entrada do topo termina
    console.log(`${arquivo}, ${largura} x ${altura} px`);
    for (const id of paradas) {
      const achou = await pagina.evaluate((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        scrollTo({ top: id === 'topo' ? 0 : el.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' });
        return true;
      }, id);
      if (!achou) { console.log(`\n${id}: não existe nesta página`); continue; }
      await esperar(id === 'topo' ? 500 : 3500);
      const lista = await pagina.evaluate(() => {
        const dizer = (el) => {
          const partes = [];
          for (let no = el; no && no !== document.body && partes.length < 3; no = no.parentElement) {
            const classe = typeof no.className === 'string' && no.className.trim() ? `.${no.className.trim().split(/\s+/).slice(0, 2).join('.')}` : '';
            partes.unshift(`${no.tagName.toLowerCase()}${no.id ? `#${no.id}` : ''}${classe}`);
          }
          const secao = el.closest('section[id], header, footer');
          return `${partes.join(' > ')}${secao ? `  [em ${secao.id ? `#${secao.id}` : secao.tagName.toLowerCase()}]` : ''}`;
        };
        return document.getAnimations()
          .filter((a) => a.playState === 'running' && a.effect && a.effect.target)
          .map((a) => {
            const alvo = a.effect.target;
            const r = alvo.getBoundingClientRect();
            const tempo = a.effect.getComputedTiming();
            const fora = r.bottom < -50 || r.top > innerHeight + 50;
            const deLado = !fora && (r.right < 0 || r.left > innerWidth);
            return {
              nome: a.animationName || (a.transitionProperty ? `transição de ${a.transitionProperty}` : 'sem nome'),
              semFim: tempo.iterations === Infinity,
              pseudo: a.effect.pseudoElement || '',
              alvo: dizer(alvo),
              onde: fora ? 'fora' : deLado ? 'de lado' : 'na tela',
              descanso: !!alvo.closest('.em-descanso'),
            };
          });
      });
      const conta = (onde) => lista.filter((a) => a.onde === onde).length;
      console.log(`\n${id}: ${lista.length} rodando, ${conta('fora')} fora da tela, ${conta('de lado')} de lado, ${conta('na tela')} na tela`);
      const grupos = new Map();
      for (const a of lista) {
        const chave = `${a.onde.padEnd(8)} ${a.nome}${a.semFim ? ' (sem fim)' : ''}${a.descanso ? ' (dentro de .em-descanso)' : ''}  ${a.alvo}${a.pseudo}`;
        grupos.set(chave, (grupos.get(chave) || 0) + 1);
      }
      for (const [chave, vezes] of [...grupos].sort()) console.log(`  ${String(vezes).padStart(3)} x ${chave}`);
    }
  } finally {
    await navegador.close();
    await site.fechar();
  }
})().catch((e) => { console.error(e.message || e); process.exit(1); });
