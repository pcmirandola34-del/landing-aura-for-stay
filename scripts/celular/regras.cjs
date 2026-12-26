// Homio Stay: mostra as regras de CSS que citam um seletor
//
// Para quem vai mexer na arte do celular (celular/celular.css): antes de trocar
// a arrumação de um bloco, ver tudo o que as outras folhas já dizem dele, com a
// condição de tela (@media) em que cada regra vale. Só lê, não grava nada.
//
//   node scripts/celular/regras.cjs ".frente"            as regras cujo seletor contém ".frente"
//   node scripts/celular/regras.cjs "\.plano(__|\b)"     o argumento é uma expressão regular
//   node scripts/celular/regras.cjs ".dif" --folha css/style.css
//                                                        só uma folha (o padrão são as quatro da página)
//   node scripts/celular/regras.cjs ".mapa" --curto      corta cada regra em 160 letras
//
// Sai no terminal: a folha, a linha, a condição de tela e a regra.

const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..');
const FOLHAS = ['tema/tema.css', 'css/style.css', 'interface/interface.css', 'celular/celular.css'];

const args = process.argv.slice(2);
const curto = args.includes('--curto');
const iFolha = args.indexOf('--folha');
const folhas = iFolha > -1 ? [args[iFolha + 1]] : FOLHAS;
const pedido = args.find((a, i) => !a.startsWith('--') && (iFolha < 0 || i !== iFolha + 1));
if (!pedido) {
  console.error('Dizer o seletor: node scripts/celular/regras.cjs ".frente"');
  process.exit(1);
}
// Um seletor simples (".frente") vira expressão que não pega ".frentes"
const expressao = /[\\()|\[\]^$+*?]/.test(pedido)
  ? new RegExp(pedido)
  : new RegExp(pedido.replace(/[.]/g, '\\.') + '(?![\\w-])');

for (const folha of folhas) {
  const texto = fs.readFileSync(path.join(RAIZ, folha), 'utf8').replace(/\r\n/g, '\n');
  // Tira os comentários sem mudar a contagem das linhas
  const limpo = texto.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  const pilha = []; // as condições (@media, @supports) abertas
  let comeco = 0;
  let achadas = 0;
  for (let i = 0; i < limpo.length; i++) {
    const letra = limpo[i];
    if (letra === '{') {
      const cabeca = limpo.slice(comeco, i).trim();
      if (/^@(media|supports|layer|container)\b/.test(cabeca)) {
        pilha.push(cabeca);
        comeco = i + 1;
      } else {
        // Uma regra: vai até a chave que fecha (os @keyframes têm chaves dentro)
        let fundo = 1;
        let j = i + 1;
        for (; j < limpo.length && fundo; j++) {
          if (limpo[j] === '{') fundo++;
          else if (limpo[j] === '}') fundo--;
        }
        if (expressao.test(cabeca)) {
          const linha = limpo.slice(0, comeco).split('\n').length + (limpo.slice(comeco, i).match(/^\s*/)[0].split('\n').length - 1);
          let regra = (cabeca + ' ' + limpo.slice(i, j)).replace(/\s+/g, ' ');
          if (curto && regra.length > 160) regra = regra.slice(0, 157) + '...';
          const onde = pilha.length ? '  [' + pilha.map((p) => p.replace(/\s+/g, ' ')).join(' > ') + ']' : '';
          console.log(`${folha}:${linha}${onde}\n  ${regra}`);
          achadas++;
        }
        i = j - 1;
        comeco = j;
      }
    } else if (letra === '}') {
      pilha.pop();
      comeco = i + 1;
    } else if (letra === ';' && !limpo.slice(comeco, i).includes('{')) {
      // @import, @charset: uma linha só
      if (/^\s*@/.test(limpo.slice(comeco, i))) comeco = i + 1;
    }
  }
  if (achadas) console.log('');
}
