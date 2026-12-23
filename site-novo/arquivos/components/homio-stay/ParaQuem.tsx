// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/** Para quem é: os três perfis de quem opera hospedagem e, em pílulas, os tipos de hospedagem. */
const ParaQuem: React.FC = () => {
  const t = useTextos(HOMIO_STAY).paraQuem;

  return (
    <section className="secao secao--fecho quem" id="para-quem" aria-labelledby="para-quem-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="para-quem-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
        </div>

        <ul className="perfis" role="list" data-adaptar="">
          <li className="perfil" data-revelar="">
            <p className="perfil__quando">{t.perfis[0].quando}</p>
            <h3>{t.perfis[0].titulo}</h3>
            <p>{t.perfis[0].texto}</p>
          </li>
          <li className="perfil" data-revelar="">
            <p className="perfil__quando">{t.perfis[1].quando}</p>
            <h3>{t.perfis[1].titulo}</h3>
            <p>{t.perfis[1].texto}</p>
          </li>
          <li className="perfil" data-revelar="">
            <p className="perfil__quando">{t.perfis[2].quando}</p>
            <h3>{t.perfis[2].titulo}</h3>
            <p>{t.perfis[2].texto}</p>
          </li>
        </ul>

        <div className="fecho" data-revelar="zoom">
          <p className="fecho__lead">{t.fecho}</p>
          <ul className="fecho__lista">
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.tipos[0]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.tipos[1]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.tipos[2]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.tipos[3]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.tipos[4]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.tipos[5]}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ParaQuem;
