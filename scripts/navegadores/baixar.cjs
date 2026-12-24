// Homio Stay: baixa os navegadores que não estão instalados no computador
//
// A medição de scripts/navegadores/ abre a página em vários navegadores. Chrome,
// Edge e Firefox costumam estar instalados. Os outros (Brave, Opera, Vivaldi,
// LibreWolf, Zen e o WebKit, que é o motor do Safari) esta ferramenta baixa para
// a pasta temporária do sistema e desempacota lá, sem instalar nada no Windows e
// sem trocar o navegador padrão. Apagar a pasta desfaz o download. O que alguns
// deles escrevem fora da pasta quando rodam (atalho no menu Iniciar, que a
// medição apaga, e uma chave no registro do usuário, que fica) está no começo do
// apoio.cjs e nas notas da receita de cada um.
//
// Como se roda, de qualquer pasta (precisa do Node 20 ou mais novo e de internet):
//   node scripts/navegadores/baixar.cjs --lista           o que há para baixar e o que já está baixado
//   node scripts/navegadores/baixar.cjs brave             baixa um
//   node scripts/navegadores/baixar.cjs brave vivaldi     baixa vários
//   node scripts/navegadores/baixar.cjs todos             baixa todos os que faltam
//   node scripts/navegadores/baixar.cjs brave --de-novo   apaga o que havia e baixa outra vez
//   node scripts/navegadores/baixar.cjs --apagar          apaga a pasta inteira dos navegadores portáteis
//
// Cada navegador tem a sua receita em scripts/navegadores/receitas/<nome>.cjs: de
// onde vem, como se desempacota e onde fica o programa. Navegador novo é receita
// nova, e este arquivo não muda.
//
// Onde ficam: na pasta temporária do sistema, em homio-stay-navegadores/<nome>/.
// Para pôr em outro lugar: HOMIO_NAVEGADORES="D:/navegadores" node scripts/navegadores/baixar.cjs todos

const fs = require('fs');
const path = require('path');
const apoio = require('./apoio.cjs');

const RECEITAS = path.join(__dirname, 'receitas');

/** As receitas que existem, em ordem alfabética. */
function receitas() {
  if (!fs.existsSync(RECEITAS)) return [];
  return fs.readdirSync(RECEITAS).filter((f) => f.endsWith('.cjs')).sort().map((f) => require(path.join(RECEITAS, f)));
}

(async () => {
  const args = process.argv.slice(2);
  const deNovo = args.includes('--de-novo');
  const todas = receitas();

  if (args.includes('--apagar')) {
    await apoio.apagar(apoio.PASTA);
    console.log(`Apagada: ${apoio.PASTA}`);
    return;
  }

  if (!args.length || args.includes('--lista')) {
    console.log(`Navegadores portáteis, em ${apoio.PASTA}\n`);
    for (const r of todas) {
      const exe = r.executavel(path.join(apoio.PASTA, r.nome));
      console.log(`  ${r.nome.padEnd(11)} ${r.titulo.padEnd(11)} ${r.motor.padEnd(9)} ${exe ? `baixado: ${exe}` : 'não baixado'}`);
    }
    console.log('\nPara baixar: node scripts/navegadores/baixar.cjs <nome>   (ou "todos")');
    return;
  }

  const nomes = args.filter((a) => !a.startsWith('--'));
  const pedidas = nomes.includes('todos') ? todas : nomes.map((n) => {
    const r = todas.find((x) => x.nome === n);
    if (!r) { console.error(`Não há receita para "${n}". Existem: ${todas.map((x) => x.nome).join(', ')}`); process.exit(1); }
    return r;
  });

  let falhas = 0;
  for (const r of pedidas) {
    const pasta = path.join(apoio.PASTA, r.nome);
    try {
      if (deNovo) await apoio.apagar(pasta);
      let exe = r.executavel(pasta);
      if (exe) {
        console.log(`${r.titulo}: já estava baixado.`);
      } else {
        console.log(`${r.titulo}: baixando de ${r.origem}`);
        fs.mkdirSync(pasta, { recursive: true });
        await r.baixar(pasta, apoio);
        exe = r.executavel(pasta);
        if (!exe) throw new Error('a receita terminou, mas o programa não está onde ela diz');
      }
      const assinado = apoio.assinatura(exe);
      console.log(`  programa:   ${exe}`);
      console.log(`  versão:     ${apoio.versao(exe) || 'não informada'}`);
      console.log(`  assinatura: ${assinado.vale ? `vale, de ${assinado.quem}` : `NÃO CONFERE (${assinado.estado})`}`);
      console.log(`  ocupa:      ${apoio.tamanho(pasta)} MB`);
    } catch (e) {
      falhas++;
      console.error(`${r.titulo}: FALHOU. ${e.message}`);
    }
  }
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
