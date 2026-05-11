'use client';
import { useEffect } from 'react';
import { useGame } from '@/context/GameContext';

export default function Cronometro() {
  const { state, dispatch } = useGame();
  const { tempo, rodando, periodo, encerrada } = state.partida;

  useEffect(() => {
    let interval;
    if (rodando && tempo > 0) {
      interval = setInterval(() => {
        dispatch({ type: 'CONTROLE_TEMPO', payload: { tempo: tempo - 1 } });
      }, 1000);
    } else if (tempo === 0) {
      dispatch({ type: 'CONTROLE_TEMPO', payload: { rodando: false } });
    }
    return () => clearInterval(interval);
  }, [rodando, tempo, dispatch]);

  const formatarTempo = (seg) => {
    const m = Math.floor(seg / 60);
    const s = seg % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-center p-4">
      <h5 className="text-secondary fw-bold text-uppercase mb-3">PERÍODO {periodo} / 4</h5>
      <h2 className={`display-2 font-mono fw-bold mb-4 ${rodando ? 'timer-glow text-neon-blue' : 'text-white'}`}>
        {formatarTempo(tempo)}
      </h2>
      <div className="d-flex justify-content-center gap-3 mt-2">
        {!encerrada && (
          <>
            <button className={`btn px-4 py-2 ${rodando ? 'btn-outline-warning' : 'btn-outline-success'}`} 
                    onClick={() => dispatch({ type: 'CONTROLE_TEMPO', payload: { rodando: !rodando } })}>
              {rodando ? '⏸ Pausar' : '▶ Iniciar'}
            </button>
            <button className="btn btn-outline-info px-4 py-2" onClick={() => dispatch({ type: 'AVANCAR_PERIODO' })}>⏭ Próximo</button>
            <button className="btn btn-outline-danger px-4 py-2" onClick={() => confirm('Deseja encerrar a partida?') && dispatch({ type: 'ENCERRAR_PARTIDA' })}>🛑 Encerrar</button>
          </>
        )}
      </div>
    </div>
  );
}