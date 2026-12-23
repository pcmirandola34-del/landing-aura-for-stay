// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * A plataforma em quatro frentes: financeiro, comunicação automatizada, housekeeping e
 * manutenção, e revenue management. Cada uma com um número, um título, uma frase e
 * uma arte ao lado.
 *
 * Os desenhos são enfeite (aria-hidden) e os rótulos deles são exemplos.
 */
const Plataforma: React.FC = () => {
  const t = useTextos(HOMIO_STAY).plataforma;

  return (
    <section className="secao plataforma" id="plataforma" aria-labelledby="plataforma-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="plataforma-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
          <p className="secao__intro" data-revelar="">{t.intro}</p>
        </div>

        <div className="jornada" aria-hidden="true" data-revelar=""><span>{t.jornada.comeco}</span><i /><span>{t.jornada.fim}</span></div>

        <ol className="frentes" data-adaptar="">
          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">01</span>
            <div className="frente__texto">
              <p className="tarja">{t.financeiro.tarja}</p>
              <h3>{t.financeiro.titulo}</h3>
              <p className="frente__lead">{t.financeiro.texto1} <strong>{t.financeiro.destaque}</strong> {t.financeiro.texto2}</p>
              <ul className="chips">
                <li>{t.financeiro.itens[0]}</li>
                <li>{t.financeiro.itens[1]}</li>
                <li>{t.financeiro.itens[2]}</li>
              </ul>
            </div>
            <div className="frente__arte">
              <div className="arte arte--tela">
                <div className="arte__barra" aria-hidden="true"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.artes[0]}</span><span className="arte__selo">{t.artes[1]}</span></div>
                <div className="tela">
                  <img sizes="(max-width: 640px) 570px, (max-width: 960px) min(580px, calc(100vw - 116px)), min(560px, calc(50vw - 60px))" srcSet="/homio-stay/financeiro-720.webp 720w, /homio-stay/financeiro-1200.webp 1200w" src="/homio-stay/financeiro-720.webp" width="1200" height="675" alt={t.artes[2]} loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </li>

          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">02</span>
            <div className="frente__texto">
              <p className="tarja">{t.comunicacao.tarja}</p>
              <h3>{t.comunicacao.titulo}</h3>
              <p className="frente__lead">{t.comunicacao.texto1} <strong>{t.comunicacao.destaque}</strong>{t.comunicacao.texto2}</p>
              <ul className="chips">
                <li>{t.comunicacao.itens[0]}</li>
                <li>{t.comunicacao.itens[1]}</li>
                <li>{t.comunicacao.itens[2]}</li>
              </ul>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--stay">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.artes[3]}</span><span className="arte__estado">{t.artes[4]}</span></div>
                <div className="arte__corpo">
                  <p className="arte__ctx"><b>{t.artes[5]}</b><span>{t.artes[6]}</span></p>
                  <ol className="msgs">
                    <li style={{ '--k': 0 } as React.CSSProperties}>
                      <b>{t.artes[7]}</b>{' '}
                      <em className="enviada"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.artes[8]}</em>{' '}
                      <span className="msgs__quando"><span className="canal"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 19L4 20z" /></svg>{t.comunicacao.itens[0]}</span>{t.artes[9]}</span>
                    </li>
                    <li style={{ '--k': 1 } as React.CSSProperties}>
                      <b>{t.artes[10]}</b>{' '}
                      <em className="enviada"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.artes[8]}</em>{' '}
                      <span className="msgs__quando"><span className="canal"><svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4.5 7.5l7.5 6 7.5-6" /></svg>{t.comunicacao.itens[1]}</span>{t.artes[11]}</span>
                    </li>
                    <li style={{ '--k': 2 } as React.CSSProperties}>
                      <b>{t.artes[12]}</b>{' '}
                      <em className="enviada"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.artes[8]}</em>{' '}
                      <span className="msgs__quando"><span className="canal"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 19L4 20z" /></svg>{t.comunicacao.itens[0]}</span>{t.artes[13]}</span>
                    </li>
                    <li style={{ '--k': 3 } as React.CSSProperties}>
                      <b>{t.artes[14]}</b>{' '}
                      <em className="enviada"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.artes[8]}</em>{' '}
                      <span className="msgs__quando"><span className="canal"><svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4.5 7.5l7.5 6 7.5-6" /></svg>{t.comunicacao.itens[1]}</span>{t.artes[15]}</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </li>

          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">03</span>
            <div className="frente__texto">
              <p className="tarja">{t.housekeeping.tarja}</p>
              <h3>{t.housekeeping.titulo}</h3>
              <p className="frente__lead">{t.housekeeping.texto1} <strong>{t.housekeeping.destaque}</strong>{t.housekeeping.texto2}</p>
              <p className="frente__nota"><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.housekeeping.nota}</p>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--stay">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.artes[16]}</span><span className="arte__selo">{t.artes[17]}</span></div>
                <div className="arte__corpo">
                  <div className="quartos">
                    <p className="arte__ctx"><b>{t.artes[18]}</b><span>{t.artes[19]}</span></p>
                    <ul>
                      <li style={{ '--k': 0 } as React.CSSProperties}><b>{t.artes[20]}</b><em className="est est--pronto"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.artes[21]}</em></li>
                      <li style={{ '--k': 1 } as React.CSSProperties}><b>{t.artes[22]}</b><em className="est est--limpando">{t.artes[23]}</em></li>
                      <li style={{ '--k': 2 } as React.CSSProperties}><b>{t.artes[24]}</b><em className="est est--limpar">{t.artes[25]}</em></li>
                      <li style={{ '--k': 3 } as React.CSSProperties}><b>{t.artes[26]}</b><em className="est est--limpar">{t.artes[25]}</em></li>
                    </ul>
                  </div>
                  <div className="chamado">
                    <span className="chamado__foto"><svg viewBox="0 0 24 24"><circle cx="8.5" cy="8.5" r="2" /><path d="M3 19l5.5-6.5 4 4.5 3-3L21 19.5" /></svg></span>
                    <p className="chamado__texto"><small>{t.artes[27]}</small><b>{t.artes[28]}</b><span>{t.artes[29]}</span></p>
                    <em className="est est--aberto">{t.artes[30]}</em>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">04</span>
            <div className="frente__texto">
              <p className="tarja">{t.revenue.tarja}</p>
              <h3>{t.revenue.titulo}</h3>
              <p className="frente__lead">{t.revenue.texto1} <strong>{t.revenue.destaque}</strong>{t.revenue.texto2}</p>
              <ul className="chips">
                <li>{t.revenue.itens[0]}</li>
                <li>{t.revenue.itens[1]}</li>
                <li>{t.revenue.itens[2]}</li>
              </ul>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--stay">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.artes[31]}</span><span className="arte__estado">{t.artes[32]}</span></div>
                <div className="arte__corpo">
                  <p className="arte__ctx"><b>{t.artes[33]}</b><span>{t.artes[34]}</span></p>
                  <ul className="regras">
                    <li className="regras__alta">{t.artes[35]}<b>{t.artes[36]}</b></li>
                    <li className="regras__baixa">{t.artes[37]}<b>{t.artes[38]}</b></li>
                  </ul>
                  <div className="tarifas">
                    <span className="tarifas__dia">{t.artes[39]}</span><span className="tarifas__dia">{t.artes[40]}</span><span className="tarifas__dia">{t.artes[41]}</span><span className="tarifas__dia">{t.artes[42]}</span><span className="tarifas__dia">{t.artes[43]}</span><span className="tarifas__dia">{t.artes[44]}</span><span className="tarifas__dia">{t.artes[45]}</span>{' '}
                    <span className="tarifa" data-dia="6" style={{ '--k': 0, '--f': 0 } as React.CSSProperties}><b data-valor="400" /></span>{' '}
                    <span className="tarifa tarifa--baixa" data-dia="7" style={{ '--k': 1, '--f': 0 } as React.CSSProperties}><b data-antes="400" data-valor="360" /></span>{' '}
                    <span className="tarifa tarifa--baixa" data-dia="8" style={{ '--k': 2, '--f': 0 } as React.CSSProperties}><b data-antes="400" data-valor="360" /></span>{' '}
                    <span className="tarifa" data-dia="9" style={{ '--k': 3, '--f': 0 } as React.CSSProperties}><b data-valor="400" /></span>{' '}
                    <span className="tarifa tarifa--alta" data-dia="10" style={{ '--k': 4, '--f': 0 } as React.CSSProperties}><b data-antes="400" data-valor="480" /></span>{' '}
                    <span className="tarifa tarifa--alta" data-dia="11" style={{ '--k': 5, '--f': 0 } as React.CSSProperties}><b data-antes="400" data-valor="480" /></span>{' '}
                    <span className="tarifa" data-dia="12" style={{ '--k': 6, '--f': 0 } as React.CSSProperties}><b data-valor="400" /></span>{' '}
                    <span className="tarifa" data-dia="13" style={{ '--k': 0, '--f': 1 } as React.CSSProperties}><b data-valor="400" /></span>{' '}
                    <span className="tarifa" data-dia="14" style={{ '--k': 1, '--f': 1 } as React.CSSProperties}><b data-valor="400" /></span>{' '}
                    <span className="tarifa tarifa--baixa" data-dia="15" style={{ '--k': 2, '--f': 1 } as React.CSSProperties}><b data-antes="400" data-valor="360" /></span>{' '}
                    <span className="tarifa" data-dia="16" style={{ '--k': 3, '--f': 1 } as React.CSSProperties}><b data-valor="400" /></span>{' '}
                    <span className="tarifa tarifa--alta" data-dia="17" style={{ '--k': 4, '--f': 1 } as React.CSSProperties}><b data-antes="400" data-valor="480" /></span>{' '}
                    <span className="tarifa tarifa--alta" data-dia="18" style={{ '--k': 5, '--f': 1 } as React.CSSProperties}><b data-antes="400" data-valor="480" /></span>{' '}
                    <span className="tarifa" data-dia="19" style={{ '--k': 6, '--f': 1 } as React.CSSProperties}><b data-valor="400" /></span>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default Plataforma;
