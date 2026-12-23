// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * As reservas diretas, numa faixa escura: a conta da comissão, a extranet do
 * proprietário e o que vem junto (channel manager, prazo, site próprio, migração,
 * suporte e contrato).
 *
 * A conta parte de uma diária de R$ 500 com 15% de comissão, escrita no HTML: sem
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
              <input className="conta__faixa" id="conta-diaria" type="range" min="150" max="2000" step="10" defaultValue="500" />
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
            <p className="dif__sinal dif__numero" aria-hidden="true"><span data-contar="">{t.canais.numero}</span></p>
            <h3>{t.canais.titulo}</h3>
            <p>{t.canais.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <p className="dif__sinal dif__numero" aria-hidden="true"><span data-contar="">{t.prazo.numero}</span></p>
            <h3>{t.prazo.titulo}</h3>
            <p>{t.prazo.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal sinal-site" aria-hidden="true">
              <span className="sinal-site__barra"><i /><i /><i /></span>{' '}
              <span className="sinal-site__corpo"><i /><i /><b>{t.artes[10]}</b></span>
            </div>
            <h3>{t.site.titulo}</h3>
            <p>{t.site.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal" aria-hidden="true">
              <svg className="sinal sinal--migracao" viewBox="0 0 132 64">
                <rect className="sinal__velho" x="2" y="10" width="44" height="44" rx="9" />
                <path className="sinal__velho" d="M13 24h22M13 32h22M13 40h13" />
                <path className="sinal__seta" pathLength="1" d="M56 32h20M69 25l7 7-7 7" />
                <rect className="sinal__novo" x="86" y="10" width="44" height="44" rx="9" />
                <path className="sinal__dados" d="M97 24h22M97 32h22M97 40h13" />
              </svg>
            </div>
            <h3>{t.migracao.titulo}</h3>
            <p>{t.migracao.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal" aria-hidden="true">
              <svg className="sinal sinal--suporte" viewBox="0 0 92 64">
                <path d="M14 5h38a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10H27L15 51V41h-1A10 10 0 0 1 4 31V15A10 10 0 0 1 14 5z" />
                <circle className="sinal__ponto" cx="21" cy="23" r="2.6" />
                <circle className="sinal__ponto" cx="33" cy="23" r="2.6" />
                <circle className="sinal__ponto" cx="45" cy="23" r="2.6" />
                <g className="sinal__resposta">
                  <path className="sinal__novo" d="M58 29h22a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8h-1v8l-9-8H58a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8z" />
                  <path className="sinal__dados" d="M62 41l5 5 9-9" />
                </g>
              </svg>
            </div>
            <h3>{t.suporte.titulo}</h3>
            <p>{t.suporte.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal" aria-hidden="true">
              <svg className="sinal sinal--livre" viewBox="0 0 60 64">
                <path className="sinal__arco" d="M18 30V19a12 12 0 0 1 24 0v3" />
                <rect x="8" y="30" width="44" height="31" rx="9" />
                <path className="sinal__dados" d="M30 42v7" />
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
