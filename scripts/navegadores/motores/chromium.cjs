// Homio Stay: o motor que comanda os navegadores feitos sobre o Chromium
// (Chrome, Edge, Brave, Opera e Vivaldi)
//
// Abre o navegador como um aparelho, do mesmo jeito que o "modo de dispositivo"
// das ferramentas de desenvolvedor: tamanho da página, densidade da tela, tela de
// toque e User-Agent. Usa o puppeteer-core de scripts/sonda, que fala com o
// navegador pelo protocolo das próprias ferramentas de desenvolvedor.
//
// Este arquivo não se roda: é usado pelo navegadores.cjs. Os três motores
// (chromium.cjs, gecko.cjs e webkit.cjs) entregam a mesma coisa:
//
//   abrir({ executavel, receita, aparelho, reduzir, janela })  devolve uma sessão
//     executavel  caminho do programa
//     receita     a receita do navegador portátil ({} para os instalados): nome, args, semJanela
//     aparelho    { nome, largura, altura, densidade, celular, toque, agente } (ver aparelhos.cjs)
//     reduzir     true liga a preferência "reduzir movimento"
//     janela      true abre com janela à vista; false, sem janela
//
//   sessão = {
//     pagina      a página, já no tamanho do aparelho. O roteiro só usa dela o que o
//                 Puppeteer e a Playwright têm com o mesmo nome: goto, url, close,
//                 evaluate(funcao, umArgumento), screenshot({ path }), mouse, keyboard,
//                 click, tap, hover e on('pageerror' | 'console' | 'requestfailed' | 'response')
//     versao      texto, como "Chromium 159.0.8154.113"
//     comJanela   true se abriu com janela
//     notas       frases para o relatório
//     fechar()    fecha o navegador, espera ele sair e apaga o perfil
//     Só neste motor, porque só o Chromium oferece:
//     marcador(ligado)                   o marcador de quadros das ferramentas de desenvolvedor, por cima da página
//     lentidao(vezes)                    processador N vezes mais lento
//     arrastarDedo(x1, y1, x2, y2, ms)   gesto de dedo, de um ponto a outro: um toque que encosta, anda e solta.
//                                        Rolar a página com o dedo é uma série destes, de baixo para cima
//     rastro.comecar() e rastro.terminar()        conta as imagens novas que a placa de vídeo entregou
//   }
//
// O gesto de rolagem pronto do protocolo (Input.synthesizeScrollGesture) não serve
// aqui: sem janela, com o dedo, ele termina sem erro e a página não sai do lugar,
// nem numa página em branco. Os toques mandados um a um rolam a página.
//
// O perfil. O Chrome instalado abre com o perfil temporário que o Puppeteer cria
// e apaga. Navegador portátil, e o Edge, abrem sempre com o mesmo perfil, em
// homio-stay-navegadores/_perfis/<nome>, apagado antes de abrir e depois de
// fechar: alguns (o Opera) anotam no registro do Windows uma chave por pasta de
// perfil usada, e com a pasta fixa a chave é sempre a mesma.
//
// O Edge é aberto de outro jeito (receita.pelaPorta, ver abrirPelaPorta): pelo
// caminho comum do Puppeteer ele abre, mas o Puppeteer não fica sabendo.

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { puppeteer } = require('../../chrome.cjs');
const apoio = require('../apoio.cjs');

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Espera o processo do navegador sair. Se passar do prazo, encerra (é um processo que este motor abriu). */
async function sair(processo, prazo = 12000) {
  if (!processo || processo.exitCode !== null) return;
  await Promise.race([new Promise((ok) => processo.once('exit', ok)), esperar(prazo)]);
  if (processo.exitCode === null) { try { processo.kill(); } catch (e) { /* já saiu */ } await esperar(800); }
}

const vivo = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return false; } };

/**
 * Abre o navegador por conta própria e liga o Puppeteer a ele pela porta de comando.
 *
 * Para o navegador que o Puppeteer não consegue abrir do jeito comum. O Edge
 * instalado neste computador é assim (visto em 24/12/2026, com o Edge 159): o
 * Puppeteer chama o programa, não recebe dele o endereço de comando e desiste em
 * menos de um segundo, com "Failed to launch the browser process!". Só que o Edge
 * abriu: fica rodando sem janela e sem dono, e cada tentativa deixa mais um.
 *
 * Aqui o programa é chamado direto, com os mesmos argumentos que o Puppeteer
 * usaria. O endereço de comando é lido do arquivo DevToolsActivePort, que o
 * navegador grava na pasta do perfil, e o Puppeteer se liga a ele. Para fechar,
 * pede-se ao navegador que saia, espera-se o processo dele acabar (o número do
 * processo vem do próprio navegador) e, se não acabar, ele é encerrado.
 *
 * Devolve { navegador, encerrar }.
 */
async function abrirPelaPorta({ executavel, perfil, args, comJanela, comBarra }) {
  const padrao = puppeteer().defaultArgs({ headless: !comJanela, args, userDataDir: perfil })
    .filter((a) => a !== 'about:blank' && !(comBarra && a === '--hide-scrollbars'));
  const filho = spawn(executavel, [...padrao, '--remote-debugging-port=0', 'about:blank'], { stdio: 'ignore', windowsHide: !comJanela });
  filho.on('error', () => {});
  const marca = path.join(perfil, 'DevToolsActivePort');
  let navegador = null;
  let pid = 0;
  const encerrar = async () => {
    if (navegador) await navegador.close().catch(() => {});
    const prazo = Date.now() + 12000;
    while (pid && vivo(pid) && Date.now() < prazo) await esperar(200);
    if (pid && vivo(pid)) { try { process.kill(pid); } catch (e) { /* já saiu */ } await esperar(800); }
    if (filho.exitCode === null) { try { filho.kill(); } catch (e) { /* já saiu */ } }
    await apoio.apagar(perfil).catch(() => {});
  };
  try {
    let endereco = '';
    for (const comeco = Date.now(); !endereco;) {
      if (Date.now() - comeco > 45000) throw new Error('o navegador não gravou o endereço de comando (DevToolsActivePort) em 45 s');
      await esperar(200);
      try {
        const [porta, caminho] = fs.readFileSync(marca, 'utf8').split(/\r?\n/);
        if (Number(porta) > 0 && caminho) endereco = `ws://127.0.0.1:${Number(porta)}${caminho.trim()}`;
      } catch (e) { /* ainda não gravou */ }
    }
    navegador = await puppeteer().connect({ browserWSEndpoint: endereco, defaultViewport: null, protocolTimeout: 180000 });
    const cdp = await navegador.target().createCDPSession();
    const { processInfo } = await cdp.send('SystemInfo.getProcessInfo');
    pid = (processInfo.find((p) => p.type === 'browser') || {}).id || 0;
    await cdp.detach().catch(() => {});
    return { navegador, encerrar };
  } catch (e) {
    // Sem o número do processo não há como encerrar só este navegador: o que dá para saber é o processo chamado
    if (!pid && filho.pid && filho.exitCode === null) pid = filho.pid;
    await encerrar();
    throw e;
  }
}

async function abrir({ executavel, receita = {}, aparelho, reduzir = false, janela = false }) {
  const comJanela = janela || receita.semJanela === false;
  const notas = [];
  const perfil = receita.nome ? path.join(apoio.PASTA, '_perfis', receita.nome) : '';
  if (perfil) { await apoio.apagar(perfil); fs.mkdirSync(perfil, { recursive: true }); }
  const args = [
    // A janela tem de caber a página: o que passa dela o navegador nem desenha.
    // A folga cobre a moldura de quem tem mais interface (a do Opera toma até 76 px de largura e 130 de altura)
    `--window-size=${Math.max(aparelho.largura + 100, 700)},${aparelho.altura + 160}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--force-color-profile=srgb',
    // Sem janela, o navegador desiste da placa de vídeo com facilidade. Estes três a mantêm
    '--ignore-gpu-blocklist',
    '--enable-gpu-rasterization',
    '--use-angle=d3d11',
    ...(receita.args || []),
  ];
  let navegador = null;
  let processo = null;
  let encerrar = null;
  if (receita.pelaPorta) {
    if (!perfil) throw new Error('o navegador aberto pela porta de comando precisa de um nome na receita, para a pasta do perfil');
    // No computador a barra de rolagem fica à vista (ver abaixo)
    ({ navegador, encerrar } = await abrirPelaPorta({ executavel, perfil, args, comJanela, comBarra: !aparelho.celular }));
  } else {
    navegador = await puppeteer().launch({
      executablePath: executavel,
      headless: !comJanela,
      defaultViewport: null,
      protocolTimeout: 180000,
      ...(perfil ? { userDataDir: perfil } : {}),
      // No computador a barra de rolagem fica à vista, como numa janela comum do
      // Windows: a página perde uns 15 px de largura. O Puppeteer a esconderia
      ignoreDefaultArgs: aparelho.celular ? [] : ['--hide-scrollbars'],
      args,
    });
    processo = navegador.process();
  }
  const fechar = async () => {
    if (encerrar) { await encerrar(); return; }
    await navegador.close().catch(() => {});
    await sair(processo);
    if (perfil) await apoio.apagar(perfil).catch(() => {});
  };
  try {
    const pagina = await navegador.newPage();
    await pagina.setViewport({ width: aparelho.largura, height: aparelho.altura, deviceScaleFactor: aparelho.densidade, isMobile: aparelho.celular, hasTouch: aparelho.toque });
    if (aparelho.agente) await pagina.setUserAgent(aparelho.agente);
    if (reduzir) await pagina.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const cdp = await pagina.createCDPSession();
    if (comJanela && aparelho.altura > 700) notas.push('Com janela à vista, o aparelho é mais alto que a tela deste computador: a parte da página que passa da janela não é desenhada, e os quadros por segundo saem um pouco melhores do que seriam.');

    let marcadorPronto = false;
    let rastreando = false;
    return {
      pagina,
      // O Edge se apresenta como "Edg/159...": o nome inteiro lê melhor no relatório
      versao: (await navegador.version()).replace('/', ' ').replace(/^HeadlessChrome/, 'Chrome').replace(/^Chrome /, 'Chromium ').replace(/^Edg /, 'Edge '),
      comJanela,
      notas,
      fechar,

      async marcador(ligado) {
        try {
          if (!marcadorPronto) { await cdp.send('DOM.enable'); await cdp.send('Overlay.enable'); marcadorPronto = true; }
          await cdp.send('Overlay.setShowFPSCounter', { show: !!ligado });
          return true;
        } catch (e) { return false; }
      },

      lentidao: (vezes) => pagina.emulateCPUThrottling(vezes),

      async arrastarDedo(x1, y1, x2, y2, ms = 300) {
        const passos = Math.max(6, Math.round(ms / 16));
        await pagina.touchscreen.touchStart(x1, y1);
        for (let i = 1; i <= passos; i++) {
          await pagina.touchscreen.touchMove(x1 + ((x2 - x1) * i) / passos, y1 + ((y2 - y1) * i) / passos);
          await esperar(ms / passos);
        }
        await pagina.touchscreen.touchEnd();
      },

      rastro: {
        async comecar() {
          try { await pagina.tracing.start({ categories: ['viz'] }); rastreando = true; } catch (e) { rastreando = false; }
        },
        // Devolve { porSegundo }: quantas imagens novas saíram por segundo. Com a tela parada sai perto de zero, e está certo
        async terminar() {
          if (!rastreando) return null;
          rastreando = false;
          try {
            const dados = await pagina.tracing.stop();
            const { traceEvents } = JSON.parse(Buffer.from(dados).toString('utf8'));
            const tempos = traceEvents.filter((e) => e.ts > 0).map((e) => e.ts);
            const novas = traceEvents.filter((e) => e.name === 'DirectRenderer::DrawFrame' && (e.ph === 'X' || e.ph === 'B')).length;
            if (!tempos.length) return null;
            let menor = Infinity;
            let maior = -Infinity;
            for (const t of tempos) { if (t < menor) menor = t; if (t > maior) maior = t; }
            const segundos = (maior - menor) / 1e6;
            return segundos > 0.2 ? { porSegundo: novas / segundos, imagens: novas, segundos } : null;
          } catch (e) { return null; }
        },
      },
    };
  } catch (e) {
    await fechar();
    throw e;
  }
}

module.exports = { abrir };
