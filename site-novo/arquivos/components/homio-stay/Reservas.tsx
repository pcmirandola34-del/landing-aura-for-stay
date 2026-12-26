// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * As reservas diretas, numa faixa escura: a conta da comissão, a extranet do
 * proprietário e o que vem junto (channel manager, prazo, site próprio, migração,
 * suporte e contrato).
 *
 * A conta parte de uma diária de R$ 1.000 com 15% de comissão, escrita no HTML: sem
 * JavaScript ela se lê inteira. Com ele, o controle muda a diária e as barras e os
 * valores seguem (interface/conta.js). Por isso o controle leva defaultValue.
 */
const Reservas: React.FC = () => {
  const t = useTextos(HOMIO_STAY).reservas;

  return (
    <section className="secao diferenciais cena-escura" id="reservas" aria-labelledby="reservas-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="reservas-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
          <p className="diferenciais__frase" data-revelar="">{t.frase}</p>
        </div>

        <div className="conta" data-revelar="zoom">
          <div className="conta__topo">
            <p className="conta__pergunta">{t.conta.pergunta} <output className="conta__diaria" htmlFor="conta-diaria">{t.conta.diaria}</output></p>
            <label className="conta__controle" htmlFor="conta-diaria">
              <span className="conta__rotulo">{t.conta.rotulo}</span>{' '}
              <input className="conta__faixa" id="conta-diaria" type="range" min="150" max="4000" step="10" defaultValue="1000" />
            </label>
          </div>
          <div className="conta__vias">
            <div className="conta__via conta__via--ota">
              <p className="conta__nome">{t.conta.ota} <span>{t.conta.otaPorExtenso}</span></p>
              <div className="conta__barra" aria-hidden="true"><i className="conta__parte conta__parte--ota" /><i className="conta__parte conta__parte--voce" /></div>
              <dl className="conta__valores">
                <div><dt>{t.conta.paraVoce}</dt><dd className="conta__voce">{t.conta.voce}</dd></div>
                <div><dt>{t.conta.paraOta}</dt><dd><span className="conta__ota">{t.conta.comissao}</span> <span className="conta__taxa">{t.conta.taxa}</span></dd></div>
              </dl>
            </div>
            <div className="conta__via conta__via--direta">
              <p className="conta__nome">{t.conta.direta}</p>
              <div className="conta__barra" aria-hidden="true"><i className="conta__parte conta__parte--ganho" /><i className="conta__parte conta__parte--voce" /></div>
              <dl className="conta__valores">
                <div><dt>{t.conta.paraVoce}</dt><dd className="conta__direta">{t.conta.diaria}</dd></div>
              </dl>
            </div>
          </div>
          <p className="conta__fecho">{t.conta.fecho} <a href="#planos">{t.conta.link}</a></p>
        </div>

        <div className="difs difs--lado">
          <div className="dif-aberto" data-adaptar="">
            <p className="tarja" data-revelar="">{t.extranet.tarja}</p>
            <h3 className="diferenciais__frase" data-revelar="">{t.extranet.titulo}</h3>
            <p data-revelar="">{t.extranet.texto}</p>
            <ul className="chips" role="list" data-revelar="">
              <li>{t.extranet.itens[0]}</li>
              <li>{t.extranet.itens[1]}</li>
              <li>{t.extranet.itens[2]}</li>
            </ul>
          </div>
          <div className="dif dif--roxo" data-revelar="zoom">
            <div className="dif__sinal extranet" aria-hidden="true">
              {/* A extranet em miniatura: creme, barra lateral carvão e verde, como o sistema por dentro */}
              <span className="extranet__lado"><i /><i /><i /><i /><i /></span>{' '}
              <span className="extranet__tela">
                <span className="extranet__topo">
                  <span className="extranet__titulo">{t.artes[0]}</span>{' '}
                  <span className="extranet__vivo"><i />{t.artes[1]}</span>
                </span>{' '}
                <span className="extranet__quadros">
                  <span className="extranet__quadro extranet__quadro--ocupacao">
                    <span className="extranet__anel">
                      <svg viewBox="0 0 80 80"><circle className="extranet__trilho" cx="40" cy="40" r="33" /><circle className="extranet__arco" cx="40" cy="40" r="33" pathLength="100" /></svg>{' '}
                      <b>{t.artes[2]}</b>
                    </span>{' '}
                    <span className="extranet__rotulo">{t.artes[3]}</span>{' '}
                    <span className="extranet__nota">{t.artes[4]}</span>
                  </span>{' '}
                  <span className="extranet__quadro">
                    <span className="extranet__rotulo">{t.artes[5]}</span>{' '}
                    <b className="extranet__valor">{t.artes[6]}</b>{' '}
                    <span className="extranet__barras"><i /><i /><i /></span>
                  </span>{' '}
                  <span className="extranet__quadro">
                    <span className="extranet__rotulo">{t.artes[7]}</span>{' '}
                    <b className="extranet__valor">{t.artes[8]}</b>{' '}
                    <span className="extranet__pago">{t.artes[9]}</span>
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="difs difs--grade" data-adaptar="">
          <div className="dif" data-revelar="">
            <div className="dif__sinal cena cena--canais" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <path className="c-linha" d="M106 31L208 75M106 75H208M106 119L208 75" />
                <circle className="c-ponto c-ponto--1 c-dourado" cx="208" cy="75" r="5" />
                <circle className="c-ponto c-ponto--2 c-verde" cx="208" cy="75" r="5" />
                <circle className="c-ponto c-ponto--3 c-lilas" cx="208" cy="75" r="5" />
                <circle className="c-ponto c-ponto--1 c-ponto--segue c-dourado" cx="208" cy="75" r="5" />
                <circle className="c-ponto c-ponto--2 c-ponto--segue c-verde" cx="208" cy="75" r="5" />
                <circle className="c-ponto c-ponto--3 c-ponto--segue c-lilas" cx="208" cy="75" r="5" />
                <rect className="c-folha" x="14" y="16" width="92" height="30" rx="9" />
                <circle className="c-dourado" cx="28" cy="31" r="4" />
                <text className="c-letra" x="39" y="35.5">{t.artes[10]}</text>
                <rect className="c-folha" x="14" y="60" width="92" height="30" rx="9" />
                <circle className="c-verde" cx="28" cy="75" r="4" />
                <text className="c-letra" x="39" y="79.5">{t.artes[11]}</text>
                <rect className="c-folha" x="14" y="104" width="92" height="30" rx="9" />
                <circle className="c-lilas" cx="28" cy="119" r="4" />
                <text className="c-letra" x="39" y="123.5">{t.artes[12]}</text>
                <rect className="c-folha" x="208" y="25" width="98" height="100" rx="11" />
                <path className="c-roxo" d="M219 25h76a11 11 0 0 1 11 11v15h-98V36a11 11 0 0 1 11-11z" />
                <path className="c-branco" d="M221 38h34" />
                <path className="c-cela" d="M221 66h13v12h-13zM278 66h13v12h-13zM259 84h13v12h-13zM278 84h13v12h-13zM221 102h13v12h-13zM240 102h13v12h-13z" />
                <path className="c-acende c-acende--1 c-dourado" d="M240 66h32v12h-32z" /><path className="c-acende c-acende--2 c-verde" d="M221 84h32v12h-32z" /><path className="c-acende c-acende--3 c-lilas" d="M259 102h32v12h-32z" />
              </svg>
            </div>
            <h3>{t.canais.titulo}</h3>
            <p>{t.canais.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal cena cena--prazo" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <circle className="c-folha c-aro" cx="104" cy="75" r="50" />
                <path className="c-traco" d="M104 33v6M146 75h-6M104 117v-6M62 75h6" />
                <path className="c-hora c-traco" d="M104 75V54" />
                <path className="c-volta c-ponteiro" d="M104 75V43" />
                <circle className="c-tinta" cx="104" cy="75" r="4.5" />
                <rect className="c-folha" x="186" y="28" width="112" height="94" rx="13" />
                <path className="c-traco" d="M202 53l11-9 11 9v12h-22z" />
                <path className="c-linha c-grosso" d="M237 50h44M237 62h28" />
                <rect className="c-cela" x="212" y="79" width="60" height="30" rx="15" />
                <rect className="c-ligada c-ok" x="212" y="79" width="60" height="30" rx="15" />
                <circle className="c-chave c-claro" cx="257" cy="94" r="11" />
              </svg>
            </div>
            <h3>{t.prazo.titulo}</h3>
            <p>{t.prazo.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal cena cena--site" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <rect className="c-folha" x="52" y="14" width="216" height="122" rx="12" />
                <path className="c-linha" d="M52 37h216" />
                <path className="c-apagado" d="M66 25.5h.01M75 25.5h.01M84 25.5h.01" />
                <path className="c-linha c-grosso" d="M102 25.5h104" />
                <rect className="c-cela" x="66" y="50" width="82" height="72" rx="8" />
                <circle className="c-dourado" cx="130" cy="66" r="6" />
                <path className="c-verde" d="M66 112l24-30 16 19 10-11 32 28a8 8 0 0 1-8 4H74a8 8 0 0 1-8-8z" />
                <path className="c-linha c-grosso" d="M162 57h88M162 70h62" />
                <g className="c-botao"><rect className="c-roxo" x="162" y="86" width="92" height="32" rx="9" /><text className="c-letra c-letra--botao" x="208" y="106.5">{t.artes[13]}</text></g>
                <g className="c-feito"><circle className="c-ok c-recorte" cx="254" cy="86" r="14" /><path className="c-visto" d="M247.5 86.5l4.5 4.5 8.5-9" /></g>
                <path className="c-cursor" d="M224 107l4 20 5-6.5 8-.5z" />
              </svg>
            </div>
            <h3>{t.site.titulo}</h3>
            <p>{t.site.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal cena cena--migracao" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <rect className="c-velho" x="26" y="25" width="96" height="100" rx="13" />
                <path className="c-linha c-grosso" d="M44 51h60M44 75h60M44 99h60" />
                <path className="c-seta" d="M147 75h26M164 66l9 9-9 9" />
                <rect className="c-roxo" x="198" y="25" width="96" height="100" rx="13" />
                <path className="c-dado c-dado--1" d="M216 51h60" />
                <path className="c-dado c-dado--2" d="M216 75h60" />
                <path className="c-dado c-dado--3" d="M216 99h60" />
                <g className="c-pronto"><circle className="c-ok c-recorte" cx="290" cy="30" r="15" /><path className="c-visto" d="M283 30.5l5 5 9-10" /></g>
              </svg>
            </div>
            <h3>{t.migracao.titulo}</h3>
            <p>{t.migracao.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal cena cena--suporte" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <g className="c-fala c-fala--1 c-fala--dir"><path className="c-roxo" d="M154 100H278a12 12 0 0 1 12 12v14q1 6 7 8H154a12 12 0 0 1-12-12v-10a12 12 0 0 1 12-12z" /><path className="c-branco" d="M158 112h112M158 123h62" /><path className="c-lido" d="M263 122l3.5 3.5 6-7M270 125l.5.5 6-7" /></g>
                <g className="c-fala c-fala--2 c-fala--esq"><path className="c-folha" d="M42 100H184a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H23q6-2 7-8v-14a12 12 0 0 1 12-12z" /><path className="c-linha c-grosso" d="M47 112h130M47 123h78" /></g>
                <g className="c-fala c-fala--3 c-fala--dir"><path className="c-roxo" d="M188 100H278a12 12 0 0 1 12 12v14q1 6 7 8H188a12 12 0 0 1-12-12v-10a12 12 0 0 1 12-12z" /><path className="c-branco" d="M192 112h84M192 123h46" /><path className="c-lido" d="M263 122l3.5 3.5 6-7M270 125l.5.5 6-7" /></g>
                <g className="c-fala c-fala--4 c-fala--esq"><path className="c-folha" d="M42 100H158a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H23q6-2 7-8v-14a12 12 0 0 1 12-12z" /><path className="c-linha c-grosso" d="M47 112h104M47 123h62" /></g>
                <g className="c-escreve c-escreve--dir"><path className="c-roxo" d="M238 100h40a12 12 0 0 1 12 12v14q1 6 7 8h-59a12 12 0 0 1-12-12v-10a12 12 0 0 1 12-12z" /><circle className="c-digita c-digita--1 c-tinta" cx="245" cy="118" r="3.6" /><circle className="c-digita c-digita--2 c-tinta" cx="258" cy="118" r="3.6" /><circle className="c-digita c-digita--3 c-tinta" cx="271" cy="118" r="3.6" /></g>
                <g className="c-escreve c-escreve--esq"><path className="c-folha" d="M42 100h40a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H23q6-2 7-8v-14a12 12 0 0 1 12-12z" /><circle className="c-digita c-digita--1 c-tinta" cx="49" cy="118" r="3.6" /><circle className="c-digita c-digita--2 c-tinta" cx="62" cy="118" r="3.6" /><circle className="c-digita c-digita--3 c-tinta" cx="75" cy="118" r="3.6" /></g>
              </svg>
            </div>
            <h3>{t.suporte.titulo}</h3>
            <p>{t.suporte.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal cena cena--contrato" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <path className="c-arco" d="M72 68V47a24 24 0 0 1 48 0v21" />
                <rect className="c-roxo" x="54" y="66" width="84" height="62" rx="15" />
                <path className="c-branco" d="M96 90v14" />
                <rect className="c-folha" x="188" y="28" width="94" height="96" rx="12" />
                <path className="c-visto c-visto--verde c-assina" d="M217 87l13 13 24-26" />
                <path className="c-pagina c-cela" d="M202 62h14v11h-14zM228 62h14v11h-14zM254 62h14v11h-14zM202 81h14v11h-14zM228 81h14v11h-14zM254 81h14v11h-14zM202 100h14v11h-14zM228 100h14v11h-14z" />
                <path className="c-lilas" d="M200 28h70a12 12 0 0 1 12 12v13h-94V40a12 12 0 0 1 12-12z" />
                <path className="c-traco" d="M212 21v13M258 21v13" />
              </svg>
            </div>
            <h3>{t.contrato.titulo}</h3>
            <p>{t.contrato.texto}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservas;
