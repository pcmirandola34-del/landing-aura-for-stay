// Homio Stay: receita do Vivaldi portátil, para a medição de scripts/navegadores/
//
// O que é: o jeito de ter o Vivaldi neste computador sem instalar. A receita baixa
// o instalador oficial, desempacota com o 7-Zip sem rodar o instalador e arruma os
// arquivos como a própria Vivaldi arruma a instalação "standalone" (a de pen
// drive). Nada vai para o registro do Windows, nenhum atalho é criado e o
// navegador padrão não muda. Apagar a pasta desfaz tudo.
//
// De onde vem: do site da Vivaldi. A versão estável de 64 bits é lida na hora em
// https://vivaldi.com/download/ e o instalador vem de downloads.vivaldi.com. Se a
// página não responder, a versão é lida do endereço que o próprio Vivaldi consulta
// para se atualizar (update.vivaldi.com). Se os dois falharem, vale a versão
// escrita em RESERVA, logo abaixo.
//
// Como se roda (só no Windows, com o Node 20 ou mais novo e com internet):
//   node scripts/navegadores/baixar.cjs vivaldi             baixa e desempacota
//   node scripts/navegadores/baixar.cjs vivaldi --de-novo   apaga o que havia e repete do zero
// O programa fica em <pasta dos navegadores>/vivaldi/Application/vivaldi.exe e a
// cópia ocupa perto de 530 MB. O download tem perto de 160 MB.
//
// Como o instalador é feito (molde do Chromium): o .exe guarda um pacote 7z, dentro
// dele há um vivaldi.7z, e dentro deste a pasta Vivaldi-bin com o programa. Por
// isso são dois passos de 7-Zip.
//
// Quatro cuidados que esta receita toma, e por quê:
//   1. Não leva o update_notifier.exe. É o programa que procura atualização: o
//      Vivaldi o chama toda vez que abre, e numa cópia que pareça instalada ele
//      cria uma tarefa agendada no Windows e troca a versão sozinho. Sem o
//      arquivo, a chamada falha calada e a versão medida continua a mesma.
//   2. Põe o arquivo marcador stp.viv ao lado do vivaldi.exe, numa pasta chamada
//      Application. É assim que o Vivaldi reconhece a instalação "standalone".
//      Com o marcador, quem abrir o programa à mão tem o perfil gravado em
//      <pasta>/vivaldi/User Data, e não na pasta do usuário do Windows.
//   3. Manda abrir com --auto-test-mode (em `args`). Sem ele o Vivaldi conta o
//      uso: grava o arquivo .vivaldi_reporting_data na pasta do usuário, fora da
//      pasta do navegador, e avisa o servidor da Vivaldi.
//   4. Manda abrir com --disable-vivaldi (também em `args`), que desliga a
//      interface própria do Vivaldi e deixa a do Chromium no lugar. A interface
//      do Vivaldi é uma página, e a aba do site fica dentro dela, sem poder
//      passar do tamanho da janela: com ela ligada, a foto da página inteira sai
//      repetida em faixas e os primeiros segundos depois de abrir ficam com
//      poucos quadros. O motor que desenha o site é o mesmo nos dois casos. Para
//      medir com a interface ligada: tirar o argumento de `args` e dar à janela
//      a moldura do Vivaldi a mais (63 px de largura e 126 px de altura na prova
//      de 24/12/2026). A foto da página inteira continua saindo errada.
//
// O que sobra fora da pasta: o Vivaldi, como o Chrome, anota estado próprio no
// registro do usuário, em HKCU\Software\Vivaldi (BLBeacon, PreferenceMACs,
// StabilityMetrics, ThirdParty, ToastActivatorCLSID e os valores metricsid e
// FirstNotDefault). Não é instalação e não aparece em lugar nenhum do Windows.

const fs = require('fs');
const path = require('path');

const PAGINA = 'https://vivaldi.com/download/';
const AVISO_DE_VERSAO = 'https://update.vivaldi.com/update/1.0/public/appcast.x64.xml';
const instaladorDe = (versao) => `https://downloads.vivaldi.com/stable/Vivaldi.${versao}.x64.exe`;

// Versão usada quando a descoberta falha. Era a estável em 24/12/2026.
const RESERVA = '8.3.4191.64';

// Nome que tem de aparecer na assinatura digital do instalador e do programa
const ASSINANTE = /CN=Vivaldi Technologies AS(,|$)/;

/** Compara duas versões escritas como 8.3.4191.64. Devolve número positivo se a primeira é a mais nova. */
function compararVersoes(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
  }
  return 0;
}

async function texto(url) {
  const resposta = await fetch(url, { redirect: 'follow' });
  if (!resposta.ok) throw new Error(`${resposta.status} ao ler ${url}`);
  return resposta.text();
}

/**
 * A versão estável de 64 bits que está no ar, e o endereço do instalador.
 * A página de download lista também uma versão antiga, para Windows 7 e 8: vale a
 * mais nova das que aparecem.
 */
async function ultima() {
  try {
    const achadas = [...(await texto(PAGINA)).matchAll(/https:\/\/downloads\.vivaldi\.com\/stable\/Vivaldi\.(\d+(?:\.\d+){2,3})\.x64\.exe/g)].map((m) => m[1]);
    if (!achadas.length) throw new Error('a página não traz o endereço do instalador de 64 bits');
    const versao = achadas.sort(compararVersoes).pop();
    return { versao, url: instaladorDe(versao), fonte: PAGINA };
  } catch (e) {
    console.log(`  a página de download não serviu (${e.message}); tento o aviso de versão`);
  }
  try {
    const achada = (await texto(AVISO_DE_VERSAO)).match(/<enclosure\s+url="(https:\/\/downloads\.vivaldi\.com\/[^"]+\.x64\.exe)"\s+sparkle:version="(\d+(?:\.\d+){2,3})"/);
    if (!achada) throw new Error('o aviso não traz o instalador de 64 bits');
    return { versao: achada[2], url: achada[1], fonte: AVISO_DE_VERSAO };
  } catch (e) {
    console.log(`  o aviso de versão não serviu (${e.message}); uso a versão de reserva, ${RESERVA}`);
  }
  return { versao: RESERVA, url: instaladorDe(RESERVA), fonte: 'versão de reserva, escrita na receita' };
}

/** Repete o que falhar por um instante: antivírus lendo arquivo recém-criado, ou duas rodadas baixando o 7-Zip juntas. */
async function insistir(fazer, apoio, vezes = 3) {
  for (let vez = 1; ; vez++) {
    try { return await fazer(); } catch (e) {
      if (vez >= vezes) throw e;
      await apoio.esperar(3000);
    }
  }
}

/** Para com erro se o arquivo não tiver assinatura digital válida da Vivaldi. */
function exigirAssinatura(arquivo, apoio) {
  const assinado = apoio.assinatura(arquivo);
  if (!assinado.vale || !ASSINANTE.test(assinado.quem)) {
    throw new Error(`${path.basename(arquivo)} não tem assinatura válida da Vivaldi (estado: ${assinado.estado}; assinado por: ${assinado.quem || 'ninguém'}). Nada foi aproveitado.`);
  }
}

module.exports = {
  nome: 'vivaldi',
  titulo: 'Vivaldi',
  motor: 'chromium',
  origem: PAGINA,

  /** Caminho inteiro do programa dentro de `pasta`, ou '' se ainda não foi baixado. */
  executavel(pasta) {
    const exe = path.join(pasta, 'Application', 'vivaldi.exe');
    return fs.existsSync(exe) ? exe : '';
  },

  /** Baixa o instalador e desempacota em `pasta`, sem rodar o instalador. */
  async baixar(pasta, apoio) {
    if (process.platform !== 'win32') throw new Error('Esta receita só serve para o Windows: ela desempacota o instalador .exe da Vivaldi.');
    const { versao, url, fonte } = await ultima();
    console.log(`  versão ${versao} (lida em ${fonte})`);

    // Tudo o que é de passagem fica numa pasta à parte, apagada no fim
    const obra = path.join(pasta, '_baixado');
    const destino = path.join(pasta, 'Application');
    await apoio.apagar(obra);
    await apoio.apagar(destino);
    try {
      const instalador = await apoio.baixar(url, path.join(obra, `Vivaldi.${versao}.x64.exe`));
      exigirAssinatura(instalador, apoio);

      // Primeiro passo: do instalador sai o vivaldi.7z
      const passo1 = path.join(obra, 'passo1');
      await insistir(() => apoio.extrair7z(instalador, passo1), apoio);
      const pacote = apoio.achar(passo1, 'vivaldi.7z', 3);
      if (!pacote) throw new Error('o instalador não trouxe o vivaldi.7z: a Vivaldi mudou o jeito de empacotar, e a receita precisa ser revista');

      // Segundo passo: do vivaldi.7z sai a pasta do programa (Vivaldi-bin)
      const passo2 = path.join(obra, 'passo2');
      await insistir(() => apoio.extrair7z(pacote, passo2), apoio);
      const desempacotado = apoio.achar(passo2, 'vivaldi.exe', 3);
      if (!desempacotado) throw new Error('o vivaldi.7z não trouxe o vivaldi.exe: a Vivaldi mudou o jeito de empacotar, e a receita precisa ser revista');

      // A pasta do programa passa a se chamar Application, como na instalação "standalone" da Vivaldi
      await insistir(() => fs.renameSync(path.dirname(desempacotado), destino), apoio, 5);

      // Cuidado 1: a cópia não leva o programa que procura atualização
      for (let vez = 0; vez < 4 && apoio.achar(destino, 'update_notifier.exe'); vez++) {
        await apoio.apagar(apoio.achar(destino, 'update_notifier.exe'));
      }
      if (apoio.achar(destino, 'update_notifier.exe')) throw new Error('não consegui tirar o update_notifier.exe da cópia');

      // Cuidado 2: o marcador da instalação "standalone". O Vivaldi só olha se o arquivo existe.
      fs.writeFileSync(path.join(destino, 'stp.viv'), 'Marcador da instalação "standalone" do Vivaldi, criado por scripts/navegadores/receitas/vivaldi.cjs.\r\n');

      exigirAssinatura(path.join(destino, 'vivaldi.exe'), apoio);
    } catch (e) {
      await apoio.apagar(destino); // programa pela metade não fica: a próxima rodada começa do zero
      throw e;
    } finally {
      await apoio.apagar(obra);
    }
  },

  // Roda sem janela. Os dois argumentos são do próprio Vivaldi:
  //   --auto-test-mode    "desliga o código que atrapalha teste automático": o contador de uso não liga
  //   --disable-vivaldi   desliga a interface do Vivaldi (cuidado 4, no começo do arquivo)
  semJanela: true,
  args: ['--auto-test-mode', '--disable-vivaldi'],
  notas: [
    'A medição abre o Vivaldi com a interface própria dele desligada (argumento --disable-vivaldi). No Vivaldi a interface (abas, barra de endereço, painéis) é ela mesma uma página, e a aba do site fica dentro dela, sem poder passar do tamanho da janela: com a interface ligada, a foto da página inteira sai repetida em faixas. Quem desenha o site é o mesmo motor nos dois casos, o Chromium que vem dentro do Vivaldi.',
    'Fica de fora o que a interface do Vivaldi gasta do processador. Na prova de 24/12/2026, numa rodada só e com o computador ocupado, num celular de 390 por 844, a página fez 1 e depois 27 quadros nos dois primeiros períodos de 2 segundos com a interface ligada, contra 70 e 118 com ela desligada. Depois de uns 4 segundos as duas ficaram em 60 quadros por segundo.',
    'O relatório traz duas versões: ao lado do nome do navegador, a do próprio Vivaldi (8.3 em 24/12/2026), e na linha que começa com "Chromium", a do Chromium que vem dentro dele (156 na mesma data, três versões atrás do Chrome medido no mesmo dia). O User-Agent diz Chrome e não cita o Vivaldi.',
    'A cópia não se atualiza sozinha, porque não leva o programa de atualização: a versão medida é a do dia em que foi baixada. Para trocar pela versão nova: node scripts/navegadores/baixar.cjs vivaldi --de-novo.',
    'Fora da pasta, o Vivaldi só deixa anotações de estado no registro do usuário, em HKCU\\Software\\Vivaldi, como o Chrome deixa na chave dele. Não houve instalação, atalho, tarefa agendada nem troca do navegador padrão.',
  ],
};
