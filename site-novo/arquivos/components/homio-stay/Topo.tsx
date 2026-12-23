// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * O topo: o título, a frase que diz o que é a Homio Stay, os dois botões (os planos e
 * como funciona) e, ao lado, o mapa de reservas (no celular, embaixo).
 *
 * O mapa é enfeite (aria-hidden): os nomes e as datas dele são exemplos.
 */
const Topo: React.FC = () => {
  const t = useTextos(HOMIO_STAY).topo;

  return (
    <section className="hero cena-escura" id="topo" aria-labelledby="hero-titulo">
      <div className="hero__fundo" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__texto">
          <p className="tarja">{t.tarja}</p>
          <h1 className="titulo" id="hero-titulo" data-adaptar="">
            <span className="titulo__linha">{t.titulo1}</span>{' '}
            <span className="titulo__linha">{t.titulo2} <em className="grifo">{t.grifo}</em></span>
          </h1>
          <p className="hero__sub" data-adaptar="">{t.subtitulo}</p>
          <div className="hero__acoes" data-adaptar="">
            <a href="#planos" className="btn btn--primary btn--grande">{t.botao}</a>{' '}
            <a href="#plataforma" className="btn btn--contorno btn--grande">
              {t.botaoComo}{' '}
              <svg className="btn__seta btn__seta--baixo" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </a>
          </div>
          <p className="hero__prova" data-adaptar="">{t.prova}</p>
        </div>

        {/* O mapa de reservas: enfeite, feito com CSS. Os nomes e as datas são exemplos */}
        <div className="mapa" aria-hidden="true">
          {/* cena dá a perspectiva; flutua respira; inclina segue o mouse (--bx, --by) */}
          <div className="mapa__cena">
            <div className="mapa__flutua">
              <div className="mapa__inclina">
                <div className="mapa__painel">
                  <div className="mapa__barra">
                    <span className="mapa__botoes"><i /><i /><i /></span>{' '}
                    <span className="mapa__titulo">{t.mapa[0]}</span>
                    <ul className="mapa__legenda">
                      <li className="mapa__canal mapa__canal--direto">{t.mapa[1]}</li>
                      <li className="mapa__canal mapa__canal--ota1">{t.mapa[2]}</li>
                      <li className="mapa__canal mapa__canal--ota2">{t.mapa[3]}</li>
                    </ul>
                  </div>
                  <div className="mapa__grade">
                    {/* Os dias: a inicial é texto; o número vem de um contador do CSS */}
                    <div className="mapa__linha mapa__linha--dias">
                      <span className="mapa__unidade" />
                      <ol className="mapa__dias">
                        <li>{t.mapa[4]}</li>
                        <li>{t.mapa[5]}</li>
                        <li>{t.mapa[6]}</li>
                        <li className="mapa__hoje">{t.mapa[7]}</li>
                        <li>{t.mapa[8]}</li>
                        <li>{t.mapa[9]}</li>
                        <li>{t.mapa[10]}</li>
                        <li>{t.mapa[11]}</li>
                        <li>{t.mapa[5]}</li>
                        <li>{t.mapa[12]}</li>
                        <li>{t.mapa[13]}</li>
                        <li>{t.mapa[14]}</li>
                      </ol>
                    </div>
                    {/* Cada reserva: d é o dia da entrada (0 é o primeiro), n as noites, i a ordem de chegada */}
                    <div className="mapa__linha">
                      <span className="mapa__unidade">{t.mapa[15]}</span>
                      <div className="mapa__trilho">
                        <span className="mapa__reserva mapa__reserva--ota1" style={{ '--d': -1, '--n': 3, '--i': 0 } as React.CSSProperties} />{' '}
                        <span className="mapa__reserva mapa__reserva--direto" style={{ '--d': 4, '--n': 4, '--i': 2 } as React.CSSProperties}><em>{t.mapa[16]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--ota2 mapa__reserva--fim" style={{ '--d': 9, '--n': 3, '--i': 4 } as React.CSSProperties}><em>{t.mapa[17]}</em></span>
                      </div>
                    </div>
                    <div className="mapa__linha">
                      <span className="mapa__unidade">{t.mapa[18]}</span>
                      <div className="mapa__trilho">
                        <span className="mapa__reserva mapa__reserva--ota2" style={{ '--d': 0, '--n': 2, '--i': 1 } as React.CSSProperties} />{' '}
                        <span className="mapa__reserva mapa__reserva--direto mapa__reserva--nova" style={{ '--d': 3, '--n': 3, '--i': 12 } as React.CSSProperties}><em>{t.mapa[19]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--ota1 mapa__reserva--tarde" style={{ '--d': 7, '--n': 4, '--i': 5 } as React.CSSProperties}><em>{t.mapa[20]}</em></span>
                      </div>
                    </div>
                    <div className="mapa__linha">
                      <span className="mapa__unidade">{t.mapa[21]}</span>
                      <div className="mapa__trilho">
                        <span className="mapa__reserva mapa__reserva--ota1" style={{ '--d': 1, '--n': 4, '--i': 2 } as React.CSSProperties}><em>{t.mapa[22]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--direto" style={{ '--d': 5, '--n': 3, '--i': 4 } as React.CSSProperties}><em>{t.mapa[23]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--ota2" style={{ '--d': 9, '--n': 2, '--i': 6 } as React.CSSProperties} />
                      </div>
                    </div>
                    <div className="mapa__linha">
                      <span className="mapa__unidade">{t.mapa[24]}</span>
                      <div className="mapa__trilho">
                        <span className="mapa__reserva mapa__reserva--direto" style={{ '--d': -1, '--n': 2, '--i': 3 } as React.CSSProperties} />{' '}
                        <span className="mapa__reserva mapa__reserva--ota2" style={{ '--d': 2, '--n': 3, '--i': 5 } as React.CSSProperties}><em>{t.mapa[25]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--direto mapa__reserva--tarde" style={{ '--d': 6, '--n': 5, '--i': 7 } as React.CSSProperties}><em>{t.mapa[26]}</em></span>
                      </div>
                    </div>
                    <div className="mapa__linha">
                      <span className="mapa__unidade">{t.mapa[27]}</span>
                      <div className="mapa__trilho">
                        <span className="mapa__reserva mapa__reserva--direto" style={{ '--d': 1, '--n': 3, '--i': 4 } as React.CSSProperties}><em>{t.mapa[28]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--ota1" style={{ '--d': 5, '--n': 2, '--i': 6 } as React.CSSProperties} />{' '}
                        <span className="mapa__reserva mapa__reserva--ota2 mapa__reserva--fim" style={{ '--d': 8, '--n': 3, '--i': 8 } as React.CSSProperties}><em>{t.mapa[29]}</em></span>
                      </div>
                    </div>
                    <div className="mapa__linha">
                      <span className="mapa__unidade">{t.mapa[30]}</span>
                      <div className="mapa__trilho">
                        <span className="mapa__reserva mapa__reserva--ota1" style={{ '--d': 0, '--n': 4, '--i': 5 } as React.CSSProperties}><em>{t.mapa[31]}</em></span>{' '}
                        <span className="mapa__reserva mapa__reserva--ota2" style={{ '--d': 6, '--n': 2, '--i': 7 } as React.CSSProperties} />{' '}
                        <span className="mapa__reserva mapa__reserva--direto" style={{ '--d': 9, '--n': 3, '--i': 9 } as React.CSSProperties} />
                      </div>
                    </div>
                  </div>
                </div>
                {/* A etiqueta flutua à frente do painel: é a reserva roxa do Chalé 02 */}
                <div className="mapa__etiqueta">
                  <p className="mapa__estado">{t.mapa[32]}</p>
                  <p className="mapa__quem">{t.mapa[33]}</p>
                  <p className="mapa__valor">{t.mapa[34]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topo;
