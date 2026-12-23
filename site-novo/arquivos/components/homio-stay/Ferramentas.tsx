// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * As ferramentas dos planos, uma ficha cada, num carrossel que passa de lado sozinho
 * (interface/vitrine.js). A etiqueta de baixo diz em qual plano a ferramenta entra.
 *
 * Com o mouse em cima ele para, e as duas setas passam uma ficha por vez. Sem JavaScript, ou
 * com "reduzir movimento", é uma fileira que rola de lado. Os desenhos são enfeite
 * (aria-hidden) e os rótulos deles são exemplos.
 */
const Ferramentas: React.FC = () => {
  const t = useTextos(HOMIO_STAY).ferramentas;

  return (
    <section className="secao" id="resultados" aria-labelledby="resultados-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="resultados-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
        </div>
      </div>

      <div className="vitrine" data-revelar="">
        <div className="fichas-janela" tabIndex={0} role="region" aria-label={t.rotulo}>
          <ul className="fichas" role="list">
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="ficha-1-recorte-1"><path d="M140 46H338a10 10 0 0 1 10 10V194a10 10 0 0 1 -10 10H140V46z" /></clipPath></defs>
                <rect className="d-carvao" x="0" y="0" width="30" height="216" />
                <rect className="d-salvia" x="8" y="10" width="14" height="14" rx="4.5" />
                <circle className="d-lateral" cx="15" cy="46" r="2.6" />
                <rect className="d-floresta" x="5" y="60" width="20" height="20" rx="6" />
                <circle className="d-branca" cx="15" cy="70" r="3" />
                <circle className="d-lateral" cx="15" cy="94" r="2.6" />
                <circle className="d-lateral" cx="15" cy="118" r="2.6" />
                <circle className="d-lateral" cx="15" cy="142" r="2.6" />
                <circle className="d-lateral" cx="15" cy="166" r="2.6" />
                <circle className="d-lateral" cx="15" cy="190" r="2.6" />
                <text className="d-t d-t--m d-t--800" x="42" y="32">{t.desenhos[3]}</text>
                <rect className="d-folha d-borda" x="173.46" y="14" width="174.54" height="26" rx="13" />
                <text className="d-t d-t--p d-t--suave d-t--meio" x="196.71" y="31.26">{t.desenhos[0]}</text>
                <rect className="d-cor" x="217.96" y="16" width="68.92" height="22" rx="11" />
                <text className="d-t d-t--p d-t--claro d-t--meio" x="252.42" y="31.26">{t.desenhos[1]}</text>
                <text className="d-t d-t--p d-t--suave d-t--meio" x="316.44" y="31.26">{t.desenhos[2]}</text>
                <g className="d-sombra"><rect className="d-folha d-borda" x="42" y="46" width="306" height="158" rx="10" /></g>
                <rect className="d-nevoa" x="140" y="46.5" width="59.43" height="157" rx="0" />
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="154.86" y="61.76">{t.desenhos[4]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="184.57" y="61.76">{t.desenhos[5]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="214.29" y="61.76">{t.desenhos[6]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="244" y="61.76">{t.desenhos[7]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="273.71" y="61.76">{t.desenhos[8]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="303.43" y="61.76">{t.desenhos[9]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="333.14" y="61.76">{t.desenhos[10]}</text>
                <rect className="d-risco" x="42" y="68" width="306" height="1" />
                <text className="d-t d-t--p d-t--600" x="52" y="89.26">{t.desenhos[11]}</text>
                <rect className="d-risco" x="42" y="102" width="306" height="1" />
                <text className="d-t d-t--p d-t--600" x="52" y="123.26">{t.desenhos[12]}</text>
                <rect className="d-risco" x="42" y="136" width="306" height="1" />
                <text className="d-t d-t--p d-t--600" x="52" y="157.26">{t.desenhos[13]}</text>
                <rect className="d-risco" x="42" y="170" width="306" height="1" />
                <text className="d-t d-t--p d-t--600" x="52" y="191.26">{t.desenhos[14]}</text>
                <rect className="d-risco" x="140" y="46.5" width="1" height="157" rx="0" />
                <g clipPath="url(#ficha-1-recorte-1)"><g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><rect className="d-floresta" x="156.86" y="74" width="85.14" height="22" rx="7" /><text className="d-t d-t--p d-t--claro" x="165.86" y="89.26">{t.desenhos[15]}</text></g><g className="d-entra" style={{ '--k': 0.5 } as React.CSSProperties}><rect className="d-salvia" x="275.71" y="74" width="85.14" height="22" rx="7" /></g><g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-salvia" x="127.14" y="108" width="55.43" height="22" rx="7" /></g><g className="d-entra" style={{ '--k': 1.5 } as React.CSSProperties}><rect className="d-dourado" x="216.29" y="108" width="85.14" height="22" rx="7" /><text className="d-t d-t--p" x="225.29" y="123.26">{t.desenhos[16]}</text></g><g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><rect className="d-floresta" x="186.57" y="142" width="85.14" height="22" rx="7" /><text className="d-t d-t--p d-t--claro" x="195.57" y="157.26">{t.desenhos[17]}</text></g><g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><rect className="d-dourado" x="305.43" y="142" width="55.43" height="22" rx="7" /></g><g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><rect className="d-dourado" x="156.86" y="176" width="55.43" height="22" rx="7" /></g><g className="d-entra" style={{ '--k': 3.5 } as React.CSSProperties}><rect className="d-musgo" x="246" y="176" width="85.14" height="22" rx="7" /><text className="d-t d-t--p d-t--claro" x="255" y="191.26">{t.desenhos[18]}</text></g></g>
              </svg>
              <h3>{t.fichas[0].titulo}</h3>
              <p className="ficha__texto">{t.fichas[0].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.start}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-carvao" x="0" y="0" width="30" height="216" />
                <rect className="d-salvia" x="8" y="10" width="14" height="14" rx="4.5" />
                <circle className="d-lateral" cx="15" cy="46" r="2.6" />
                <circle className="d-lateral" cx="15" cy="70" r="2.6" />
                <circle className="d-lateral" cx="15" cy="94" r="2.6" />
                <circle className="d-lateral" cx="15" cy="118" r="2.6" />
                <rect className="d-floresta" x="5" y="132" width="20" height="20" rx="6" />
                <circle className="d-branca" cx="15" cy="142" r="3" />
                <circle className="d-lateral" cx="15" cy="166" r="2.6" />
                <circle className="d-lateral" cx="15" cy="190" r="2.6" />
                <text className="d-t d-t--m d-t--800" x="42" y="32">{t.desenhos[19]}</text>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><rect className="d-cor" x="222" y="14" width="126" height="26" rx="13" /><path className="d-ic d-ic--claro d-ic--grosso" transform="translate(232 20.5) scale(0.81)" d="M8 3.4v9.2M3.4 8h9.2" /><text className="d-t d-t--p d-t--claro" x="247.71" y="31.26">{t.desenhos[20]}</text></g>
                <g className="d-sombra"><rect className="d-folha d-borda" x="42" y="46" width="306" height="158" rx="10" /></g>
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><rect className="d-nevoa" x="52" y="56" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(60 64) scale(1.06)" d="M2.2 13V3.6M2.2 10.6h11.6V13M13.8 10.6V8.4a2 2 0 0 0-2-2H7.4v4.2M4.8 6.3a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 0 0 0-2.2z" /><text className="d-t" x="96" y="70">{t.desenhos[13]}</text><path className="d-ic d-ic--suave" transform="translate(95 76.5) scale(0.81)" d="M8 2.8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM3.3 13.4a4.7 4.3 0 0 1 9.4 0" /><text className="d-t d-t--p d-t--600 d-t--suave" x="112" y="88">{t.desenhos[21]}</text><rect className="d-salvia-suave" x="273" y="61" width="65" height="22" rx="11" /><text className="d-t d-t--p d-t--verde d-t--meio" x="305.5" y="76.26">{t.desenhos[22]}</text></g>
                <rect className="d-risco" x="42" y="98.67" width="306" height="1" />
                <g className="d-entra" style={{ '--k': 0.8 } as React.CSSProperties}><rect className="d-nevoa" x="52" y="108.67" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(60 116.67) scale(1.06)" d="M2.4 7.6L8 2.8l5.6 4.8M4 6.4v6.6h8V6.4M6.7 13V9.6h2.6V13" /><text className="d-t" x="96" y="122.67">{t.desenhos[12]}</text><path className="d-ic d-ic--suave" transform="translate(95 129.17) scale(0.81)" d="M8 2.8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM3.3 13.4a4.7 4.3 0 0 1 9.4 0" /><text className="d-t d-t--p d-t--600 d-t--suave" x="112" y="140.67">{t.desenhos[23]}</text><rect className="d-salvia-suave" x="277" y="113.67" width="61" height="22" rx="11" /><text className="d-t d-t--p d-t--verde d-t--meio" x="307.5" y="128.93">{t.desenhos[24]}</text></g>
                <rect className="d-risco" x="42" y="151.33" width="306" height="1" />
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><rect className="d-nevoa" x="52" y="161.33" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(60 169.33) scale(1.06)" d="M2 13.2L8 2.6l6 10.6zM6.5 13.2V10h3v3.2" /><text className="d-t" x="96" y="175.33">{t.desenhos[14]}</text><path className="d-ic d-ic--suave" transform="translate(95 181.83) scale(0.81)" d="M8 2.8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM3.3 13.4a4.7 4.3 0 0 1 9.4 0" /><text className="d-t d-t--p d-t--600 d-t--suave" x="112" y="193.33">{t.desenhos[21]}</text><rect className="d-salvia-suave" x="274" y="166.33" width="64" height="22" rx="11" /><text className="d-t d-t--p d-t--verde d-t--meio" x="306" y="181.59">{t.desenhos[25]}</text></g>
              </svg>
              <h3>{t.fichas[1].titulo}</h3>
              <p className="ficha__texto">{t.fichas[1].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.start}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-carvao" x="0" y="0" width="30" height="216" />
                <rect className="d-salvia" x="8" y="10" width="14" height="14" rx="4.5" />
                <circle className="d-lateral" cx="15" cy="46" r="2.6" />
                <circle className="d-lateral" cx="15" cy="70" r="2.6" />
                <circle className="d-lateral" cx="15" cy="94" r="2.6" />
                <rect className="d-floresta" x="5" y="108" width="20" height="20" rx="6" />
                <circle className="d-branca" cx="15" cy="118" r="3" />
                <circle className="d-lateral" cx="15" cy="142" r="2.6" />
                <circle className="d-lateral" cx="15" cy="166" r="2.6" />
                <circle className="d-lateral" cx="15" cy="190" r="2.6" />
                <g className="d-sombra"><rect className="d-folha d-borda" x="42" y="12" width="306" height="56" rx="10" /></g>
                <circle className="d-salvia-suave" cx="70" cy="40" r="17" />
                <text className="d-t d-t--800 d-t--verde d-t--meio" x="70" y="44.62">{t.desenhos[26]}</text>
                <text className="d-t d-t--m d-t--800" x="96" y="37">{t.desenhos[15]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave" x="96" y="55">{t.desenhos[27]}</text>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-cor" x="255" y="20" width="83" height="22" rx="11" /><text className="d-t d-t--p d-t--claro d-t--meio" x="296.5" y="35.26">{t.desenhos[28]}</text></g>
                <g className="d-sombra"><rect className="d-folha d-borda" x="42" y="76" width="306" height="128" rx="10" /></g>
                <path className="d-fio d-traca d-fio--neutro d-fio--fino" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M62 97.33V182.67" />
                <g className="d-entra" style={{ '--k': 1.5 } as React.CSSProperties}><circle className="d-floresta d-anel" cx="62" cy="97.33" r="6" /><text className="d-t" x="80" y="101.95">{t.desenhos[29]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="155" y="101.59">{t.desenhos[12]}</text><text className="d-t d-t--p d-t--600 d-t--suave d-t--fim" x="338" y="101.59">{t.desenhos[30]}</text></g>
                <rect className="d-risco" x="80" y="118.67" width="258" height="1" />
                <g className="d-entra" style={{ '--k': 2.3 } as React.CSSProperties}><circle className="d-linho d-anel" cx="62" cy="140" r="6" /><text className="d-t" x="80" y="144.62">{t.desenhos[31]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="155" y="144.26">{t.desenhos[13]}</text><text className="d-t d-t--p d-t--600 d-t--suave d-t--fim" x="338" y="144.26">{t.desenhos[32]}</text></g>
                <rect className="d-risco" x="80" y="161.33" width="258" height="1" />
                <g className="d-entra" style={{ '--k': 3.1 } as React.CSSProperties}><circle className="d-linho d-anel" cx="62" cy="182.67" r="6" /><text className="d-t" x="80" y="187.28">{t.desenhos[33]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="155" y="186.93">{t.desenhos[12]}</text><text className="d-t d-t--p d-t--600 d-t--suave d-t--fim" x="338" y="186.93">{t.desenhos[34]}</text></g>
              </svg>
              <h3>{t.fichas[2].titulo}</h3>
              <p className="ficha__texto">{t.fichas[2].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.start}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha d-borda" x="12" y="12" width="186" height="192" rx="10" /></g>
                <text className="d-t d-t--800" x="26" y="36">{t.desenhos[35]}</text>
                <rect className="d-risco" x="12" y="50" width="186" height="1" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><rect className="d-nevoa" x="24" y="58" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(32 66) scale(1.06)" d="M3 6.2h8v3.2a4 4 0 0 1-8 0zM11 7.2h1a1.6 1.6 0 0 1 0 3.2h-1.2M5.6 2.2v1.8M8.4 2.2v1.8" /><text className="d-t" x="68" y="71">{t.desenhos[36]}</text><text className="d-t d-t--p d-t--verde" x="68" y="88">{t.desenhos[37]}</text></g>
                <rect className="d-risco" x="12" y="99" width="186" height="1" />
                <g className="d-entra" style={{ '--k': 0.7 } as React.CSSProperties}><rect className="d-nevoa" x="24" y="107" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(32 115) scale(1.06)" d="M3 13C3 7 6.5 3.2 13 3c.2 6.5-3.6 10-10 10zM3 13l5.4-5.4" /><text className="d-t" x="68" y="120">{t.desenhos[38]}</text><text className="d-t d-t--p d-t--verde" x="68" y="137">{t.desenhos[39]}</text></g>
                <rect className="d-risco" x="12" y="148" width="186" height="1" />
                <g className="d-entra" style={{ '--k': 1.4 } as React.CSSProperties}><rect className="d-nevoa" x="24" y="156" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(32 164) scale(1.06)" d="M2.4 11.2V8.4l1.5-3.4h8.2l1.5 3.4v2.8zM2.4 8.4h11.2M4.6 11.2v1.4M11.4 11.2v1.4" /><text className="d-t" x="68" y="169">{t.desenhos[40]}</text><text className="d-t d-t--p d-t--verde" x="68" y="186">{t.desenhos[41]}</text></g>
                <g className="d-sombra"><rect className="d-folha d-borda" x="208" y="12" width="140" height="192" rx="10" /></g>
                <path className="d-ic d-ic--verde" transform="translate(220 23) scale(0.94)" d="M2.6 3.8h10.8v9.4H2.6zM2.6 6.8h10.8M5.4 2.4v2.6M10.6 2.4v2.6" />
                <text className="d-t d-t--800" x="241" y="36">{t.desenhos[42]}</text>
                <g className="d-entra" style={{ '--k': 2.2 } as React.CSSProperties}><rect className="d-cor" x="216" y="50" width="124" height="44" rx="9" /><text className="d-t d-t--p d-t--600 d-t--claro" x="227" y="68">{t.desenhos[43]}</text><text className="d-t d-t--claro" x="227" y="85">{t.desenhos[38]}</text></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><rect className="d-salvia-suave" x="216" y="100" width="124" height="44" rx="9" /><text className="d-t d-t--p d-t--600 d-t--suave" x="227" y="118">{t.desenhos[44]}</text><text className="d-t" x="227" y="135">{t.desenhos[40]}</text></g>
                <rect className="d-vaga" x="217" y="151" width="122" height="42" rx="9" />
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="278" y="176.26">{t.desenhos[45]}</text>
              </svg>
              <h3>{t.fichas[3].titulo}</h3>
              <p className="ficha__texto">{t.fichas[3].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.start}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-carvao" x="0" y="0" width="30" height="216" />
                <rect className="d-salvia" x="8" y="10" width="14" height="14" rx="4.5" />
                <circle className="d-lateral" cx="15" cy="46" r="2.6" />
                <circle className="d-lateral" cx="15" cy="70" r="2.6" />
                <circle className="d-lateral" cx="15" cy="94" r="2.6" />
                <circle className="d-lateral" cx="15" cy="118" r="2.6" />
                <circle className="d-lateral" cx="15" cy="142" r="2.6" />
                <circle className="d-lateral" cx="15" cy="166" r="2.6" />
                <rect className="d-floresta" x="5" y="180" width="20" height="20" rx="6" />
                <circle className="d-branca" cx="15" cy="190" r="3" />
                <text className="d-t d-t--m d-t--800" x="42" y="32">{t.desenhos[46]}</text>
                <circle className="d-floresta" cx="200.48" cy="27" r="4" />
                <text className="d-t d-t--p d-t--600 d-t--suave" x="208.48" y="31.26">{t.desenhos[47]}</text>
                <rect className="d-suave d-contorno-cor" x="282.1" y="22.5" width="9" height="9" rx="3" />
                <text className="d-t d-t--p d-t--600 d-t--suave" x="294.6" y="31.26">{t.desenhos[48]}</text>
                <g className="d-sombra"><rect className="d-folha d-borda" x="42" y="46" width="306" height="158" rx="10" /></g>
                <rect className="d-risco" x="52" y="92" width="286" height="1" />
                <rect className="d-risco" x="52" y="120" width="286" height="1" />
                <rect className="d-risco" x="52" y="148" width="286" height="1" />
                <rect className="d-linho" x="52" y="176" width="286" height="1.5" rx="0" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><path className="d-floresta" d="M59.5 118H75.5a6 6 0 0 1 6 6V176H53.5V124a6 6 0 0 1 6 -6z" /></g>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="67.5" y="195">{t.desenhos[49]}</text>
                <g className="d-entra" style={{ '--k': 0.6 } as React.CSSProperties}><path className="d-floresta" d="M110.5 100H126.5a6 6 0 0 1 6 6V176H104.5V106a6 6 0 0 1 6 -6z" /></g>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="118.5" y="195">{t.desenhos[50]}</text>
                <g className="d-entra" style={{ '--k': 1.2 } as React.CSSProperties}><path className="d-floresta" d="M161.5 110H177.5a6 6 0 0 1 6 6V176H155.5V116a6 6 0 0 1 6 -6z" /></g>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="169.5" y="195">{t.desenhos[51]}</text>
                <g className="d-entra" style={{ '--k': 1.8 } as React.CSSProperties}><path className="d-previsto" d="M212.5 92H228.5a6 6 0 0 1 6 6V176H206.5V98a6 6 0 0 1 6 -6z" /></g>
                <text className="d-t d-t--p d-t--cor d-t--meio" x="220.5" y="195">{t.desenhos[52]}</text>
                <g className="d-entra" style={{ '--k': 2.4 } as React.CSSProperties}><path className="d-previsto" d="M263.5 114H279.5a6 6 0 0 1 6 6V176H257.5V120a6 6 0 0 1 6 -6z" /></g>
                <text className="d-t d-t--p d-t--cor d-t--meio" x="271.5" y="195">{t.desenhos[53]}</text>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><path className="d-previsto" d="M314.5 104H330.5a6 6 0 0 1 6 6V176H308.5V110a6 6 0 0 1 6 -6z" /></g>
                <text className="d-t d-t--p d-t--cor d-t--meio" x="322.5" y="195">{t.desenhos[54]}</text>
                <g className="d-entra" style={{ '--k': 4.2 } as React.CSSProperties}><rect className="d-cor" x="181" y="64" width="79" height="22" rx="11" /><text className="d-t d-t--p d-t--claro d-t--meio" x="220.5" y="79.26">{t.desenhos[55]}</text></g>
              </svg>
              <h3>{t.fichas[4].titulo}</h3>
              <p className="ficha__texto">{t.fichas[4].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.start}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="ficha-6-recorte-1"><path d="M204 12.5H338a9.5 9.5 0 0 1 9.5 9.5V108.5H194.5V22a9.5 9.5 0 0 1 9.5 -9.5z" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha d-borda" x="12" y="12" width="172" height="192" rx="10" /></g>
                <text className="d-t d-t--800" x="26" y="36">{t.desenhos[56]}</text>
                <rect className="d-risco" x="12" y="50" width="172" height="1" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><text className="d-t d-t--600" x="26" y="79.11">{t.desenhos[11]}</text><rect className="d-dourado-suave" x="103" y="63.5" width="71" height="22" rx="11" /><text className="d-t d-t--p d-t--ouro d-t--meio" x="138.5" y="78.76">{t.desenhos[57]}</text></g>
                <rect className="d-risco" x="12" y="99" width="172" height="1" />
                <g className="d-entra" style={{ '--k': 0.7 } as React.CSSProperties}><text className="d-t d-t--600" x="26" y="128.12">{t.desenhos[12]}</text><rect className="d-dourado-suave" x="103" y="112.5" width="71" height="22" rx="11" /><text className="d-t d-t--p d-t--ouro d-t--meio" x="138.5" y="127.76">{t.desenhos[57]}</text></g>
                <rect className="d-risco" x="12" y="148" width="172" height="1" />
                <g className="d-entra" style={{ '--k': 1.4 } as React.CSSProperties}><text className="d-t d-t--600" x="26" y="177.12">{t.desenhos[58]}</text><rect className="d-salvia-suave" x="99" y="161.5" width="75" height="22" rx="11" /><path className="d-ic d-ic--verde" transform="translate(108.2 166) scale(0.81)" d="M3.4 8.5l3 3 6.2-6.8" /><text className="d-t d-t--p d-t--verde d-t--meio" x="145" y="176.76">{t.desenhos[59]}</text></g>
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha d-borda" x="194" y="12" width="154" height="192" rx="10" /></g><g clipPath="url(#ficha-6-recorte-1)"><rect className="d-salvia-suave" x="194" y="12" width="154" height="96" rx="0" /><rect className="d-folha" x="233" y="12" width="1.5" height="96" rx="0" /><rect className="d-folha" x="273" y="12" width="1.5" height="96" rx="0" /><rect className="d-folha" x="313" y="12" width="1.5" height="96" rx="0" /><rect className="d-folha" x="194" y="46" width="154" height="1.5" rx="0" /><rect className="d-folha" x="194" y="80" width="154" height="1.5" rx="0" /><circle className="d-salvia" cx="286" cy="62" r="11" /><rect className="d-musgo" x="250" y="56" width="40" height="12" rx="6" /><rect className="d-musgo" x="246" y="56" width="13" height="24" rx="6" /><rect className="d-floresta" x="268" y="42" width="5" height="16" rx="2.5" /><rect className="d-floresta" x="258" y="39" width="25" height="7" rx="3.5" /><path className="d-musgo" d="M252.5 86c2.6 3.4 4 5.4 4 7.4a4 4 0 0 1-8 0c0-2 1.4-4 4-7.4z" /></g></g>
                <g className="d-entra" style={{ '--k': 2.4 } as React.CSSProperties}><text className="d-t" x="206" y="131">{t.desenhos[60]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="206" y="149">{t.desenhos[12]}</text><rect className="d-nevoa" x="206" y="166" width="101" height="22" rx="11" /><text className="d-t d-t--p d-t--suave d-t--meio" x="256.5" y="181.26">{t.desenhos[61]}</text></g>
                <g className="d-entra" style={{ '--k': 3.2 } as React.CSSProperties}><g className="d-sombra d-sombra--alta"><circle className="d-cor" cx="326" cy="34" r="14" /></g><path className="d-ic d-ic--claro" transform="translate(317.5 25.5) scale(1.06)" d="M2.6 5h2.3l1.1-1.6h4L11.1 5h2.3v7.6H2.6zM8 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 0 0 0-4.6z" /></g>
              </svg>
              <h3>{t.fichas[5].titulo}</h3>
              <p className="ficha__texto">{t.fichas[5].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.start}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-carvao" x="0" y="0" width="30" height="216" />
                <rect className="d-salvia" x="8" y="10" width="14" height="14" rx="4.5" />
                <rect className="d-floresta" x="5" y="36" width="20" height="20" rx="6" />
                <circle className="d-branca" cx="15" cy="46" r="3" />
                <circle className="d-lateral" cx="15" cy="70" r="2.6" />
                <circle className="d-lateral" cx="15" cy="94" r="2.6" />
                <circle className="d-lateral" cx="15" cy="118" r="2.6" />
                <circle className="d-lateral" cx="15" cy="142" r="2.6" />
                <circle className="d-lateral" cx="15" cy="166" r="2.6" />
                <circle className="d-lateral" cx="15" cy="190" r="2.6" />
                <text className="d-t d-t--m d-t--800" x="42" y="32">{t.desenhos[62]}</text>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><rect className="d-cor" x="251" y="14" width="97" height="26" rx="13" /><text className="d-t d-t--p d-t--claro" x="264" y="31.26">{t.desenhos[63]}</text><path className="d-ic d-ic--claro d-ic--grosso" transform="translate(323 20) scale(0.88)" d="M4 6.2l4 4 4-4" /></g>
                <g className="d-sombra"><rect className="d-folha d-borda" x="42" y="46" width="306" height="158" rx="10" /></g>
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><rect className="d-nevoa" x="52" y="56" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(60 64) scale(1.06)" d="M2.4 7.6L8 2.8l5.6 4.8M4 6.4v6.6h8V6.4M6.7 13V9.6h2.6V13" /><text className="d-t" x="96" y="70">{t.desenhos[64]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="96" y="88">{t.desenhos[65]}</text><rect className="d-nevoa" x="176" y="80" width="124" height="8" rx="4" /><rect className="d-floresta" x="176" y="80" width="101.68" height="8" rx="4" /><text className="d-t d-t--p d-t--800 d-t--fim" x="338" y="88">{t.desenhos[66]}</text></g>
                <rect className="d-risco" x="42" y="98.67" width="306" height="1" />
                <g className="d-entra" style={{ '--k': 0.8 } as React.CSSProperties}><rect className="d-nevoa" x="52" y="108.67" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(60 116.67) scale(1.06)" d="M2.4 7.6L8 2.8l5.6 4.8M4 6.4v6.6h8V6.4M6.7 13V9.6h2.6V13" /><text className="d-t" x="96" y="122.67">{t.desenhos[67]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="96" y="140.67">{t.desenhos[65]}</text><rect className="d-nevoa" x="176" y="132.67" width="124" height="8" rx="4" /><rect className="d-floresta" x="176" y="132.67" width="79.36" height="8" rx="4" /><text className="d-t d-t--p d-t--800 d-t--fim" x="338" y="140.67">{t.desenhos[68]}</text></g>
                <rect className="d-risco" x="42" y="151.33" width="306" height="1" />
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><rect className="d-nevoa" x="52" y="161.33" width="33" height="33" rx="9" /><path className="d-ic d-ic--verde" transform="translate(60 169.33) scale(1.06)" d="M2.4 7.6L8 2.8l5.6 4.8M4 6.4v6.6h8V6.4M6.7 13V9.6h2.6V13" /><text className="d-t" x="96" y="175.33">{t.desenhos[69]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="96" y="193.33">{t.desenhos[65]}</text><rect className="d-nevoa" x="176" y="185.33" width="124" height="8" rx="4" /><rect className="d-floresta" x="176" y="185.33" width="112.84" height="8" rx="4" /><text className="d-t d-t--p d-t--800 d-t--fim" x="338" y="193.33">{t.desenhos[70]}</text></g>
              </svg>
              <h3>{t.fichas[6].titulo}</h3>
              <p className="ficha__texto">{t.fichas[6].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.core}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-folha d-borda" x="12" y="12" width="28" height="28" rx="8" />
                <path className="d-ic d-ic--verde" transform="translate(18.5 18.5) scale(0.94)" d="M2.4 7.6L8 2.8l5.6 4.8M4 6.4v6.6h8V6.4M6.7 13V9.6h2.6V13" />
                <text className="d-t d-t--m d-t--800" x="49" y="31">{t.desenhos[12]}</text>
                <rect className="d-salvia-suave" x="269" y="15" width="79" height="22" rx="11" />
                <circle className="d-floresta" cx="282.85" cy="26" r="3.5" />
                <text className="d-t d-t--p d-t--verde d-t--meio" x="314.5" y="30.26">{t.desenhos[71]}</text>
                <g className="d-sombra"><rect className="d-folha d-borda" x="12" y="48" width="138" height="156" rx="10" /></g>
                <circle className="d-trilho" cx="81" cy="111" r="35" />
                <path className="d-fio d-traca d-fio--verde d-fio--grosso" style={{ '--k': 0.5 } as React.CSSProperties} pathLength="1" d="M81 76A35 35 0 1 1 46.64 104.32" />
                <text className="d-t d-t--g d-t--800 d-t--meio" x="81" y="117.39">{t.desenhos[72]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="81" y="183">{t.desenhos[65]}</text>
                <g className="d-entra" style={{ '--k': 1.5 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha d-borda" x="160" y="48" width="188" height="73" rx="10" /></g><text className="d-t d-t--p d-t--600 d-t--suave" x="174" y="73">{t.desenhos[73]}</text><text className="d-t d-t--g d-t--800" x="174" y="103">{t.desenhos[74]}</text></g>
                <g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><g className="d-sombra"><rect className="d-cor" x="160" y="131" width="188" height="73" rx="10" /></g><text className="d-t d-t--p d-t--600 d-t--claro" x="174" y="156">{t.desenhos[75]}</text><text className="d-t d-t--g d-t--800 d-t--claro" x="174" y="186">{t.desenhos[76]}</text><path className="d-ic d-ic--claro d-ic--grosso" transform="translate(313 158.5) scale(1.13)" d="M3 8h10M9 4l4 4-4 4" /></g>
              </svg>
              <h3>{t.fichas[7].titulo}</h3>
              <p className="ficha__texto">{t.fichas[7].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.core}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca" style={{ '--k': 0.6 } as React.CSSProperties} pathLength="1" d="M112 96H146" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 1.2 } as React.CSSProperties} pathLength="1" d="M146 96C186 96 172 32 214 32" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 1.6 } as React.CSSProperties} pathLength="1" d="M146 96C186 96 172 82 214 82" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M146 96C186 96 172 132 214 132" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 2.4 } as React.CSSProperties} pathLength="1" d="M146 96C186 96 172 182 214 182" />
                <circle className="d-suave" cx="70" cy="96" r="43" />
                <g className="d-sombra d-sombra--alta"><circle className="d-cor" cx="70" cy="96" r="31" /></g>
                <path className="d-ic d-ic--claro" transform="translate(56 82) scale(1.75)" d="M2.6 3.8h10.8v9.4H2.6zM2.6 6.8h10.8M5.4 2.4v2.6M10.6 2.4v2.6" />
                <text className="d-t d-t--800 d-t--meio" x="70" y="162">{t.desenhos[77]}</text>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><rect className="d-salvia-suave" x="11.5" y="171" width="117" height="22" rx="11" /><path className="d-ic d-ic--verde" transform="translate(20.66 175.5) scale(0.81)" d="M3.4 8.5l3 3 6.2-6.8" /><text className="d-t d-t--p d-t--verde d-t--meio" x="78.5" y="186.26">{t.desenhos[78]}</text></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><path className="d-cor" transform="translate(105 96) rotate(180)" d="M0 0l-7 -4.2v8.4z" /><g className="d-sombra"><circle className="d-folha d-borda" cx="146" cy="96" r="14" /></g><path className="d-ic d-ic--cor" transform="translate(137.5 87.5) scale(1.06)" d="M3 5.4h10M10.4 2.8L13 5.4l-2.6 2.6M13 10.6H3M5.6 8L3 10.6l2.6 2.6" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><path className="d-cor" transform="translate(221 32) rotate(0)" d="M0 0l-7 -4.2v8.4z" /><g className="d-sombra"><rect className="d-folha d-borda" x="222" y="14" width="126" height="36" rx="11" /></g><circle className="d-dourado" cx="238" cy="32" r="5" /><text className="d-t" x="250" y="36.62">{t.desenhos[79]}</text></g>
                <g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><path className="d-cor" transform="translate(221 82) rotate(0)" d="M0 0l-7 -4.2v8.4z" /><g className="d-sombra"><rect className="d-folha d-borda" x="222" y="64" width="126" height="36" rx="11" /></g><circle className="d-musgo" cx="238" cy="82" r="5" /><text className="d-t" x="250" y="86.62">{t.desenhos[80]}</text></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><path className="d-cor" transform="translate(221 132) rotate(0)" d="M0 0l-7 -4.2v8.4z" /><g className="d-sombra"><rect className="d-folha d-borda" x="222" y="114" width="126" height="36" rx="11" /></g><circle className="d-madeira" cx="238" cy="132" r="5" /><text className="d-t" x="250" y="136.62">{t.desenhos[81]}</text></g>
                <g className="d-entra" style={{ '--k': 3.5 } as React.CSSProperties}><path className="d-cor" transform="translate(221 182) rotate(0)" d="M0 0l-7 -4.2v8.4z" /><g className="d-sombra"><rect className="d-folha d-borda" x="222" y="164" width="126" height="36" rx="11" /></g><circle className="d-linho" cx="238" cy="182" r="5" /><text className="d-t" x="250" y="186.62">{t.desenhos[82]}</text></g>
              </svg>
              <h3>{t.fichas[8].titulo}</h3>
              <p className="ficha__texto">{t.fichas[8].texto}</p>
              <p className="ficha__ferramenta"><span>{t.adicional}</span> {t.coreEMax}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="ficha-10-recorte-1"><path d="M12.5 42H347.5V134H12.5V42z" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha d-borda" x="12" y="12" width="336" height="192" rx="12" /></g>
                <circle className="d-linho" cx="27" cy="27" r="3" />
                <circle className="d-linho" cx="37" cy="27" r="3" />
                <circle className="d-linho" cx="47" cy="27" r="3" />
                <rect className="d-nevoa" x="58" y="17" width="158" height="20" rx="10" />
                <path className="d-ic d-ic--verde" transform="translate(65 20.5) scale(0.81)" d="M4.3 7.4h7.4v5.8H4.3zM5.9 7.4V5.6a2.1 2.1 0 0 1 4.2 0v1.8" />
                <text className="d-t d-t--p d-t--600" x="83" y="31.26">{t.desenhos[83]}</text>
                <g clipPath="url(#ficha-10-recorte-1)"><rect className="d-salvia-suave" x="12" y="42" width="336" height="92" rx="0" /><circle className="d-dourado" cx="296" cy="72" r="13" /><path className="d-salvia" d="M12 134V112C60 92 104 96 150 108S250 124 348 86V134z" /><path className="d-musgo" d="M12 134v-8c70-20 130-10 190-2s100-2 146-18v28z" /></g>
                <text className="d-t d-t--m d-t--800" x="28" y="70">{t.desenhos[64]}</text>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-campo" x="22" y="146" width="98" height="46" rx="9" /><text className="d-t d-t--p d-t--600 d-t--suave" x="33" y="164">{t.desenhos[84]}</text><text className="d-t" x="33" y="182">{t.desenhos[85]}</text></g>
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><rect className="d-campo" x="126" y="146" width="98" height="46" rx="9" /><text className="d-t d-t--p d-t--600 d-t--suave" x="137" y="164">{t.desenhos[86]}</text><text className="d-t" x="137" y="182">{t.desenhos[87]}</text></g>
                <g className="d-entra" style={{ '--k': 2.4 } as React.CSSProperties}><rect className="d-cor" x="230" y="146" width="108" height="46" rx="9" /><text className="d-t d-t--claro d-t--meio" x="284" y="173.62">{t.desenhos[88]}</text></g>
                <g className="d-entra" style={{ '--k': 3.4 } as React.CSSProperties}><path className="d-seta" transform="translate(315.52 177.48) scale(1.4)" d="M3.2 1.8v11.4l3-2.8 2 4.6 2.3-1-2-4.5 4-.3z" /></g>
              </svg>
              <h3>{t.fichas[9].titulo}</h3>
              <p className="ficha__texto">{t.fichas[9].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.max}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M24 43V171" />
                <g className="d-entra" style={{ '--k': 0.4 } as React.CSSProperties}><circle className="d-cor" cx="24" cy="43" r="7" /><circle className="d-branca" cx="24" cy="43" r="2.6" /></g>
                <g className="d-entra" style={{ '--k': 0.8 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha d-borda" x="44" y="14" width="304" height="58" rx="10" /></g><text className="d-t" x="58" y="40">{t.desenhos[89]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="58" y="58">{t.desenhos[90]}</text><rect className="d-nevoa" x="269" y="23" width="69" height="22" rx="11" /><path className="d-ic d-ic--suave" transform="translate(277.37 27.5) scale(0.81)" d="M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2" /><text className="d-t d-t--p d-t--suave d-t--meio" x="312" y="38.26">{t.desenhos[91]}</text></g>
                <g className="d-entra" style={{ '--k': 1.4 } as React.CSSProperties}><circle className="d-cor" cx="24" cy="107" r="7" /><circle className="d-branca" cx="24" cy="107" r="2.6" /></g>
                <g className="d-entra" style={{ '--k': 1.8 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha d-borda" x="44" y="78" width="304" height="58" rx="10" /></g><text className="d-t" x="58" y="104">{t.desenhos[92]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="58" y="122">{t.desenhos[93]}</text><rect className="d-salvia-suave" x="238" y="87" width="100" height="22" rx="11" /><path className="d-ic d-ic--verde" transform="translate(246.01 91.5) scale(0.81)" d="M8 2.4a5.6 5.6 0 0 0-4.8 8.5l-.8 2.7 2.8-.8A5.6 5.6 0 1 0 8 2.4z" /><text className="d-t d-t--p d-t--verde d-t--meio" x="296.5" y="102.26">{t.desenhos[94]}</text></g>
                <g className="d-entra" style={{ '--k': 2.4 } as React.CSSProperties}><circle className="d-cor" cx="24" cy="171" r="7" /><circle className="d-branca" cx="24" cy="171" r="2.6" /></g>
                <g className="d-entra" style={{ '--k': 2.8 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha d-borda" x="44" y="142" width="304" height="58" rx="10" /></g><text className="d-t" x="58" y="168">{t.desenhos[95]}</text><text className="d-t d-t--p d-t--600 d-t--suave" x="58" y="186">{t.desenhos[96]}</text><rect className="d-nevoa" x="269" y="151" width="69" height="22" rx="11" /><path className="d-ic d-ic--suave" transform="translate(277.37 155.5) scale(0.81)" d="M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2" /><text className="d-t d-t--p d-t--suave d-t--meio" x="312" y="166.26">{t.desenhos[91]}</text></g>
              </svg>
              <h3>{t.fichas[10].titulo}</h3>
              <p className="ficha__texto">{t.fichas[10].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.max}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha d-borda" x="12" y="12" width="336" height="44" rx="10" /></g>
                <circle className="d-salvia-suave" cx="36" cy="34" r="14" />
                <text className="d-t d-t--p d-t--800 d-t--verde d-t--meio" x="36" y="38.26">{t.desenhos[26]}</text>
                <text className="d-t d-t--800" x="58" y="31">{t.desenhos[15]}</text>
                <text className="d-t d-t--p d-t--600 d-t--suave" x="58" y="46">{t.desenhos[94]}</text>
                <circle className="d-salvia-suave" cx="324" cy="34" r="12" />
                <path className="d-ic d-ic--verde" transform="translate(316.5 26.5) scale(0.94)" d="M8 2.4a5.6 5.6 0 0 0-4.8 8.5l-.8 2.7 2.8-.8A5.6 5.6 0 1 0 8 2.4z" />
                <g className="d-entra" style={{ '--k': 0.6 } as React.CSSProperties}><g className="d-sombra"><path className="d-folha d-borda" d="M25 66H187a13 13 0 0 1 13 13V87a13 13 0 0 1 -13 13H15a3 3 0 0 1 -3 -3V79a13 13 0 0 1 13 -13z" /></g><text className="d-t d-t--600" x="25" y="87.62">{t.desenhos[97]}</text></g>
                <g className="d-entra" style={{ '--k': 2.2 } as React.CSSProperties}><g className="d-sombra"><path className="d-cor" d="M162 108H335a13 13 0 0 1 13 13V139a3 3 0 0 1 -3 3H162a13 13 0 0 1 -13 -13V121a13 13 0 0 1 13 -13z" /></g><text className="d-t d-t--600 d-t--claro" x="162" y="129.62">{t.desenhos[98]}</text></g>
                <g className="d-entra" style={{ '--k': 3.2 } as React.CSSProperties}><rect className="d-suave" x="196" y="148" width="152" height="22" rx="11" /><path className="d-cor" transform="translate(205.25 152.5) scale(0.81)" d="M8 1.4c.6 3.6 2.4 5.4 6 6c-3.6.6-5.4 2.4-6 6c-.6-3.6-2.4-5.4-6-6c3.6-.6 5.4-2.4 6-6z" /><text className="d-t d-t--p d-t--cor d-t--meio" x="280.5" y="163.26">{t.desenhos[99]}</text></g>
                <rect className="d-folha d-borda" x="12" y="180" width="302" height="26" rx="13" />
                <rect className="d-risco" x="26" y="190" width="78" height="6" rx="3" />
                <circle className="d-nevoa" cx="335" cy="193" r="13" />
                <path className="d-ic d-ic--suave" transform="translate(328 186) scale(0.88)" d="M13.8 2.2L2.2 6.9l4.6 2.2zM13.8 2.2L9 13.8 6.8 9.1" />
              </svg>
              <h3>{t.fichas[11].titulo}</h3>
              <p className="ficha__texto">{t.fichas[11].texto}</p>
              <p className="ficha__ferramenta"><span>{t.plano}</span> {t.max}</p>
            </li>
          </ul>
        </div>
        <div className="setas" role="group" aria-label={t.setas.rotulo}>
          <button type="button" className="seta seta--volta" data-passar="-1" aria-label={t.setas.anterior}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>{' '}
          <button type="button" className="seta seta--avanca" data-passar="1" aria-label={t.setas.proxima}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  );
};

export default Ferramentas;
