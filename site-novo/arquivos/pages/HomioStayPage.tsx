import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Topo from '../components/homio-stay/Topo';
import Plataforma from '../components/homio-stay/Plataforma';
import Reservas from '../components/homio-stay/Reservas';
import Depoimento from '../components/homio-stay/Depoimento';
import ParaQuem from '../components/homio-stay/ParaQuem';
import Ferramentas from '../components/homio-stay/Ferramentas';
import Planos from '../components/homio-stay/Planos';
import Duvidas from '../components/homio-stay/Duvidas';
import Agendar from '../components/homio-stay/Agendar';
import VoltarAoTopo from '../components/homio-stay/VoltarAoTopo';
import { ligar } from '../components/homio-stay/interface/index.js';
import estilo from '../components/homio-stay/estilo.css?raw';
import { useCaminho, useIdioma } from '../i18n';

/** Âncora do cartão de agendar, alvo do botão do menu. */
const ANCORA_AGENDA = 'agendar';

/* No servidor não há layout para medir, e o React avisa quem tenta. */
const useAntesDePintar = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const semAssinatura = () => () => {};

/**
 * A página já veio pronta do servidor?
 *
 * Sim na primeira carga (o HTML pré-renderizado) e não quando se chega aqui por
 * um link de dentro do site. Muda só como as animações começam.
 */
function useVeioPronta(): boolean {
  const pronta = useSyncExternalStore(semAssinatura, () => false, () => true);
  const [primeira] = useState(pronta);
  return primeira;
}

/**
 * Liga as animações numa página que a pessoa já está vendo.
 *
 * O que está na tela fica como está: só o que vem depois entra com animação ao
 * rolar. A classe "ligando" segura as transições durante a troca.
 */
function assumirPaginaPronta(raiz: HTMLElement) {
  const naTela = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;
  raiz.classList.add('ligando');
  raiz.querySelectorAll('[data-revelar]').forEach((el) => naTela(el) && el.classList.add('visivel'));
  const vitrine = raiz.querySelector('.vitrine');
  if (vitrine && naTela(vitrine)) raiz.querySelectorAll('.ficha').forEach((el) => el.classList.add('vista'));
  raiz.classList.add('js');
  void raiz.offsetWidth;
  raiz.classList.remove('ligando');
}

/**
 * A landing em si, entre o menu e o rodapé do site.
 *
 * O estilo vai num <style> junto com ela, e não no index.css: entra e sai com a
 * página, e todas as regras começam com .homio-stay. O ?raw é o formato que o
 * esbuild da pré-renderização (scripts/renderizar-corpo.js) também entende.
 */
const Landing: React.FC = () => {
  const raiz = useRef<HTMLDivElement>(null);
  const interfaceLigada = useRef<ReturnType<typeof ligar> | null>(null);
  const veioPronta = useVeioPronta();
  const comIdioma = useCaminho();
  const navegar = useNavigate();

  useAntesDePintar(() => {
    const el = raiz.current;
    if (!el) return;
    /* Chegando por um link do site, a rolagem ainda é a da página anterior, e o
       App só a zera depois deste efeito, com a rolagem suave do site. Aqui ela
       vai direto, para as medidas e as entradas valerem desde o topo. */
    if (veioPronta) assumirPaginaPronta(el);
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const ligada = ligar(el);
    interfaceLigada.current = ligada;
    return () => {
      interfaceLigada.current = null;
      ligada.desligar();
    };
  }, [veioPronta]);

  /** O botão de agendar do menu leva ao cartão do fim, como nas páginas de segmento. */
  const irParaAgenda = () => {
    const destino = document.getElementById(ANCORA_AGENDA);
    if (destino && interfaceLigada.current) interfaceLigada.current.irPara(destino);
    else if (destino) destino.scrollIntoView({ block: 'start' });
    else navegar(comIdioma('/agendar-demo'));
  };

  return (
    <>
      <Header onOpenModal={irParaAgenda} darkMode={true} />

      <div ref={raiz} className={veioPronta ? 'homio-stay' : 'homio-stay js'}>
        {/* A letra do grifo do título (Cormorant Garamond) aparece na primeira tela. O
            navegador a pede ao ler esta linha, sem esperar o estilo de baixo pedir.
            Ela vai no pacote, em public/homio-stay/: nada é pedido a terceiros. */}
        <link
          rel="preload"
          href="/homio-stay/cormorant-garamond-italico.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <style dangerouslySetInnerHTML={{ __html: estilo }} />
        <div className="fundo-trilho" aria-hidden="true">
          <div className="fundo-brilho" />
        </div>

        <main id="conteudo" tabIndex={-1}>
          <Topo />
          <Plataforma />
          <Reservas />
          <Depoimento />
          <ParaQuem />
          <Ferramentas />
          <Planos />
          <Duvidas />
          <Agendar />
        </main>

        <VoltarAoTopo />
      </div>

      <Footer />
    </>
  );
};

/**
 * Homio Stay, o sistema de gestão para pousadas, hotéis boutique e aluguel por
 * temporada (o Aura for Stay, com o nome novo).
 *
 * A landing nasceu como página avulsa, no repositório landing-aura-for-stay, e um
 * gerador a converteu para cá: são os arquivos que começam com "Gerado de". Pode
 * editar direto aqui. Quando vier versão nova de lá, o instalador do pacote para
 * nos arquivos editados e diz quais são, para nenhuma edição se perder.
 *
 * A chave pelo idioma monta a página de novo ao trocar de PT para EN: o sistema
 * de interface mede e conta em cima do texto que está na tela.
 */
const HomioStayPage: React.FC = () => <Landing key={useIdioma()} />;

export default HomioStayPage;
