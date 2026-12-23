// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * Os três planos, com preço por mês e por ano, o que cada um inclui e o onboarding assistido.
 *
 * O botão de cada plano abre o checkout do Aura for Stay em outra aba: é onde a
 * contratação acontece hoje. Os preços são os publicados lá.
 */
const Planos: React.FC = () => {
  const t = useTextos(HOMIO_STAY).planos;

  return (
    <section className="secao planos" id="planos" aria-labelledby="planos-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="planos-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
          <p className="secao__intro" data-revelar="">{t.intro}</p>
        </div>

        <ul className="planos__lista" role="list" data-adaptar="">
          <li className="plano" data-revelar="">
            <h3 className="plano__nome">{t.start.nome}</h3>
            <p className="plano__para">{t.start.para}</p>
            <p className="plano__preco"><span className="plano__moeda">{t.moeda}</span> <span className="plano__valor">147</span> <span className="plano__ciclo">{t.ciclo}</span></p>
            <p className="plano__anual">{t.start.anual} <strong>{t.start.economia}</strong></p>
            <a href="https://www.auraforstay.com.br/checkout?plano=start" className="btn btn--contorno plano__botao" target="_blank" rel="noopener">{t.start.botao}<span className="visualmente-oculto">{t.noCheckout}</span></a>
            <p className="plano__inclui">{t.inclui}</p>
            <ul className="plano__itens" role="list">
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[3]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[4]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[5]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[6]}</li>
            </ul>
          </li>

          <li className="plano plano--destaque" data-revelar="">
            <p className="plano__selo">{t.selo}</p>
            <h3 className="plano__nome">{t.core.nome}</h3>
            <p className="plano__para">{t.core.para}</p>
            <p className="plano__preco"><span className="plano__moeda">{t.moeda}</span> <span className="plano__valor">247</span> <span className="plano__ciclo">{t.ciclo}</span></p>
            <p className="plano__anual">{t.core.anual} <strong>{t.core.economia}</strong></p>
            <a href="https://www.auraforstay.com.br/checkout?plano=core" className="btn btn--primary plano__botao" target="_blank" rel="noopener">{t.core.botao}<span className="visualmente-oculto">{t.noCheckout}</span></a>
            <p className="plano__inclui">{t.inclui}</p>
            <ul className="plano__itens" role="list">
              <li className="plano__tudo"><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.core.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.core.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.core.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.canais} <span className="plano__mais">{t.canaisPreco}</span></li>
            </ul>
          </li>

          <li className="plano" data-revelar="">
            <h3 className="plano__nome">{t.max.nome}</h3>
            <p className="plano__para">{t.max.para}</p>
            <p className="plano__preco"><span className="plano__moeda">{t.moeda}</span> <span className="plano__valor">397</span> <span className="plano__ciclo">{t.ciclo}</span></p>
            <p className="plano__anual">{t.max.anual} <strong>{t.max.economia}</strong></p>
            <a href="https://www.auraforstay.com.br/checkout?plano=max" className="btn btn--contorno plano__botao" target="_blank" rel="noopener">{t.max.botao}<span className="visualmente-oculto">{t.noCheckout}</span></a>
            <p className="plano__inclui">{t.inclui}</p>
            <ul className="plano__itens" role="list">
              <li className="plano__tudo"><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[3]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[4]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[5]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.canais} <span className="plano__mais">{t.canaisPreco}</span></li>
            </ul>
          </li>
        </ul>

        <div className="planos__pe" data-adaptar="">
          <div className="onboarding" data-revelar="">
            <div className="onboarding__texto">
              <h3>{t.onboarding.titulo} <span>{t.onboarding.taxa}</span></h3>
              <p>{t.onboarding.texto}</p>
            </div>
            <p className="onboarding__preco">{t.onboarding.preco}</p>
          </div>
          <p className="planos__nota" data-revelar=""><strong>{t.nota1}</strong> {t.nota2}</p>
        </div>
      </div>
    </section>
  );
};

export default Planos;
