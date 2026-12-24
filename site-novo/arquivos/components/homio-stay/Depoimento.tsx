// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * O problema e a solução, um par por vez: as cinco situações do improviso, cada uma ao
 * lado da ferramenta que a resolve, e depois o fecho e os três depoimentos.
 *
 * A fala de cada cliente está palavra por palavra, e eles dizem "Aura", o nome que o
 * produto tinha: não mudar o texto em português. A nota do fim explica o nome.
 */
const Depoimento: React.FC = () => {
  const t = useTextos(HOMIO_STAY).depoimento;

  return (
    <section className="secao ouvimos" id="depoimento" aria-labelledby="depoimento-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="depoimento-titulo" data-revelar="desfoque">{t.titulo1} <span className="ouvimos__fim">{t.titulo2} <em className="grifo">{t.grifo}</em></span></h2>
        </div>

        <div className="jornada" aria-hidden="true" data-revelar=""><span>{t.legenda.antes}</span><i /><span>{t.legenda.depois}</span></div>

        <ol className="pares" data-adaptar="">
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">01</span>
            <p className="par__dor">{t.dores[0]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[0].tarja}</p>
              <p className="par__texto">{t.saidas[0].texto} <strong>{t.saidas[0].destaque}</strong></p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">02</span>
            <p className="par__dor">{t.dores[1]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[1].tarja}</p>
              <p className="par__texto">{t.saidas[1].texto1} <strong>{t.saidas[1].destaque}</strong>{t.saidas[1].texto2}</p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">03</span>
            <p className="par__dor">{t.dores[2]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[2].tarja}</p>
              <p className="par__texto">{t.saidas[2].texto1} <strong>{t.saidas[2].destaque}</strong> {t.saidas[2].texto2}</p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">04</span>
            <p className="par__dor">{t.dores[3]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[3].tarja}</p>
              <p className="par__texto">{t.saidas[3].texto1} <strong>{t.saidas[3].destaque}</strong>{t.saidas[3].texto2}</p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">05</span>
            <p className="par__dor">{t.dores[4]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[4].tarja}</p>
              <p className="par__texto">{t.saidas[4].texto1} <strong>{t.saidas[4].destaque}</strong> {t.saidas[4].texto2}</p>
            </div>
          </li>
        </ol>
        <p className="pares__fecho" data-revelar="">{t.fecho1} <strong>{t.fecho2}</strong></p>

        <div className="respostas">
          <p className="tarja" data-revelar="">{t.mudou}</p>
          <ul className="depoimentos" role="list">
            <li data-revelar="">
              <figure className="depoimento">
                <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 8c-8 3-11 8-11 14h12v26H0zm36 0V28C36 12 44 3 60 0l3 8c-8 3-11 8-11 14h12v26H36z" /></svg>
                <blockquote className="depoimento__fala"><p>{t.depoimentos[0].fala}</p></blockquote>
                <figcaption className="depoimento__quem">
                  <span className="depoimento__foto" aria-hidden="true">{t.depoimentos[0].inicial}</span>{' '}
                  <span className="depoimento__nome">{t.depoimentos[0].nome}<span>{t.depoimentos[0].cargo}</span><span className="depoimento__empresa">{t.depoimentos[0].empresa}</span></span>
                </figcaption>
              </figure>
            </li>
            <li data-revelar="">
              <figure className="depoimento">
                <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 8c-8 3-11 8-11 14h12v26H0zm36 0V28C36 12 44 3 60 0l3 8c-8 3-11 8-11 14h12v26H36z" /></svg>
                <blockquote className="depoimento__fala"><p>{t.depoimentos[1].fala}</p></blockquote>
                <figcaption className="depoimento__quem">
                  <span className="depoimento__foto" aria-hidden="true">{t.depoimentos[1].inicial}</span>{' '}
                  <span className="depoimento__nome">{t.depoimentos[1].nome}<span>{t.depoimentos[1].cargo}</span><span className="depoimento__empresa">{t.depoimentos[1].empresa}</span></span>
                </figcaption>
              </figure>
            </li>
            <li data-revelar="">
              <figure className="depoimento">
                <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 8c-8 3-11 8-11 14h12v26H0zm36 0V28C36 12 44 3 60 0l3 8c-8 3-11 8-11 14h12v26H36z" /></svg>
                <blockquote className="depoimento__fala"><p>{t.depoimentos[2].fala}</p></blockquote>
                <figcaption className="depoimento__quem">
                  <span className="depoimento__foto" aria-hidden="true">{t.depoimentos[2].inicial}</span>{' '}
                  <span className="depoimento__nome">{t.depoimentos[2].nome}<span>{t.depoimentos[2].cargo}</span><span className="depoimento__empresa">{t.depoimentos[2].empresa}</span></span>
                </figcaption>
              </figure>
            </li>
          </ul>
          <p className="depoimentos__nota" data-revelar="">{t.nota}</p>
        </div>
      </div>
    </section>
  );
};

export default Depoimento;
