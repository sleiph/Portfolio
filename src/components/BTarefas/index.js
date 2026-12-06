import { useState, useEffect, useRef, useCallback } from 'react';
import { janelaService } from '../../services/janelaService';

import stylesBarra from './BarradeTarefas.module.css';

export default function BTarefas(propriedades) {

  const [hora, setHora] = useState("00:00");
  const [temTransbordo, setTemTransbordo] = useState(false);
  const [menuOverflowAberto, setMenuOverflowAberto] = useState(false);

  const janelasContainerRef = useRef(null);

  useEffect(() => {
    setHora(new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
    
    const intervalo = setInterval(() => {
      setHora(new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
    }, 15000);

    return () => clearInterval(intervalo);
  }, []);

  const checarTransbordo = useCallback(() => {
    const container = janelasContainerRef.current;
    if (container) {
      const transbordo = container.scrollWidth > container.clientWidth + 2;
      setTemTransbordo(transbordo);
    }
  }, []);

  const activeId = Array.isArray(propriedades.jid) && propriedades.jid.length > 0
    ? propriedades.jid[propriedades.jid.length - 1]
    : null;

  useEffect(() => {
    checarTransbordo();

    const container = janelasContainerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver(() => {
      checarTransbordo();
    });
    resizeObserver.observe(container);

    window.addEventListener('resize', checarTransbordo);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', checarTransbordo);
    };
  }, [propriedades.jid, checarTransbordo]);

  useEffect(() => {
    if (!activeId || !janelasContainerRef.current) return;
    const container = janelasContainerRef.current;
    const activeElement = container.querySelector(`[data-jid="${activeId}"]`);
    if (activeElement) {
      activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }, [activeId]);

  const handleWheel = (e) => {
    if (janelasContainerRef.current && e.deltaY !== 0) {
      janelasContainerRef.current.scrollLeft += e.deltaY;
    }
  };

  const scrollEsquerda = () => {
    if (janelasContainerRef.current) {
      janelasContainerRef.current.scrollBy({ left: -150, behavior: 'smooth' });
    }
  };

  const scrollDireita = () => {
    if (janelasContainerRef.current) {
      janelasContainerRef.current.scrollBy({ left: 150, behavior: 'smooth' });
    }
  };

  const toggleStart = () => {
    if (!propriedades.start) {
      setMenuOverflowAberto(false);
    }
    propriedades.setStart(!propriedades.start);
  };

  const toggleOverflowMenu = () => {
    if (!menuOverflowAberto) {
      propriedades.setStart(false);
    }
    setMenuOverflowAberto(!menuOverflowAberto);
  };

  return (
    <div className={stylesBarra.barradetarefasdiv} >
      <a className={stylesBarra.startbtn} onClick={toggleStart}>
        Iniciar
      </a>

      {temTransbordo && (
        <button
          className={stylesBarra.scrollBtn}
          onClick={scrollEsquerda}
          title="Rolar para esquerda"
        >
          ◀
        </button>
      )}

      <div
        className={stylesBarra.janelasContainer}
        ref={janelasContainerRef}
        onWheel={handleWheel}
      >
        {Array.isArray(propriedades.jid) && propriedades.jid.slice().reverse().map((id) => {
          const artigo = propriedades.artigos[id];
          if (!artigo) return null;
          const isAtivo = id === activeId;
          return (
            <button
              key={id}
              data-jid={id}
              className={`${stylesBarra.janelaBtn} ${isAtivo ? stylesBarra.janelaBtnAtivo : ''}`}
              onClick={() => janelaService.ordenaJanela(propriedades.router, id)}
            >
              <img src={artigo.icone} alt="" />
              <span>{artigo.nome}</span>
            </button>
          );
        })}
      </div>

      {temTransbordo && (
        <button
          className={stylesBarra.scrollBtn}
          onClick={scrollDireita}
          title="Rolar para direita"
        >
          ▶
        </button>
      )}

      {temTransbordo && (
        <button
          className={`${stylesBarra.overflowBtn} ${menuOverflowAberto ? stylesBarra.overflowBtnAtivo : ''}`}
          onClick={toggleOverflowMenu}
          title="Ver todas as abas abertas"
        >
          »
        </button>
      )}

      <div className={stylesBarra.relogio}>
        {hora || "00:00"}
      </div>

      {menuOverflowAberto && (
        <div className={stylesBarra.overflowMenudiv}>
          <div className={stylesBarra.overflowMenutitle}>
            Janelas Abertas
          </div>
          <ul>
            {Array.isArray(propriedades.jid) && propriedades.jid.slice().reverse().map((id) => {
              const artigo = propriedades.artigos[id];
              if (!artigo) return null;
              const isAtivo = id === activeId;
              return (
                <li
                  key={id}
                  className={isAtivo ? stylesBarra.overflowItemAtivo : ''}
                  onClick={() => {
                    janelaService.ordenaJanela(propriedades.router, id);
                    setMenuOverflowAberto(false);
                  }}
                >
                  <img src={artigo.icone} alt="" />
                  <span>{artigo.nome}</span>
                  {isAtivo && <span className={stylesBarra.checkmark}>✓</span>}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {propriedades.start ?
      <div className={stylesBarra.startmenudiv} id="start-menu" >
        <div id='start-menu-titulo' className={stylesBarra.titlecontainer} >
          <div className={stylesBarra.titlecontainertitle} style={{top: (42*7) + 'px'}}>
            Ricardo<span>98</span>
          </div>
        </div>
        <ul>
          {Object.values(propriedades.artigos).map((artigo) => {
            if (artigo.isRaiz) {
              return (
                <li key={artigo.nome}
                style={{backgroundImage: `url(${artigo.icone})`}}
                onClick={
                  () => {
                    propriedades.setStart(!propriedades.start);
                    janelaService.ordenaJanela(propriedades.router, artigo.nome);
                  }
                }>
                  {artigo.nome}
                </li>
              )
            }
          })}
          <hr />
          <a href='https://pt.wikipedia.org/wiki/Special:Random'>
            <li key='shutdown' className={stylesBarra.shutdown}>
              Sair
            </li>
          </a>
        </ul>
      </div>
      : <></>
      }
    </div>
  )
}
