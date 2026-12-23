// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/** O botão de voltar ao topo. O anel em volta mostra quanto da página já foi lido. */
const VoltarAoTopo: React.FC = () => {
  const t = useTextos(HOMIO_STAY).voltar;

  return (
    <button type="button" className="topo" aria-label={t.rotulo}>
      <svg className="topo__anel" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="24" pathLength="1" /></svg>{' '}
      <svg className="topo__seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
};

export default VoltarAoTopo;
