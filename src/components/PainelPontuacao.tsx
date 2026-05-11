'use client';

import { useState, useEffect } from 'react';
import { useGame } from '@/context/GameContext';

export default function PainelPontuacao() {
  const { state, dispatch } = useGame();
  const [time, setTime] = useState<'casa' | 'visitante'>('casa');
  const [jogadorSelecionado, setJogadorSelecionado] = useState('');

  // Limpa o jogador selecionado quando o time muda
  useEffect(() => {
    setJogadorSelecionado('');
  }, [time]);

  const jogadores = state.equipes[time].jogadores;

  const handlePontuar = (pts: number) => {
    if (!jogadorSelecionado) {
      alert('Por favor, selecione um jogador.');
      return;
    }

    dispatch({
      type: 'PONTUAR',
      payload: { time, nome: jogadorSelecionado, pts }
    });
  };

  return (
    <div className="glass-panel p-4 mb-4">
      <h5 className="mb-4 text-secondary text-uppercase fw-bold text-center">Registrar Pontos</h5>
      
      <div className="d-flex flex-column gap-3">
        {/* Seleção de Time */}
        <div className="btn-group w-100">
          <button 
            className={`btn ${time === 'casa' ? 'btn-info shadow-glow' : 'btn-outline-info'}`}
            onClick={() => setTime('casa')}
          >
            {state.equipes.casa.nome} (CASA)
          </button>
          <button 
            className={`btn ${time === 'visitante' ? 'btn-warning shadow-glow' : 'btn-outline-warning'}`}
            onClick={() => setTime('visitante')}
          >
            {state.equipes.visitante.nome} (VISITANTE)
          </button>
        </div>

        {/* Seleção de Jogador */}
        <select 
          className="form-select bg-dark text-white border-secondary"
          value={jogadorSelecionado}
          onChange={(e) => setJogadorSelecionado(e.target.value)}
        >
          <option value="">-- Selecione o Jogador --</option>
          {jogadores.map((j: any) => (
            <option key={j.nome} value={j.nome}>
              {j.nome} ({j.pontos} pts)
            </option>
          ))}
        </select>

        {/* Botões de Pontuação */}
        <div className="d-flex gap-2 justify-content-center mt-2">
          <button 
            onClick={() => handlePontuar(1)} 
            className="btn btn-light flex-grow-1 py-2 fw-bold"
          >
            +1 pt
          </button>
          <button 
            onClick={() => handlePontuar(2)} 
            className="btn btn-info flex-grow-1 py-2 fw-bold"
          >
            +2 pts
          </button>
          <button 
            onClick={() => handlePontuar(3)} 
            className="btn btn-warning flex-grow-1 py-2 fw-bold"
          >
            +3 pts
          </button>
        </div>
      </div>
    </div>
  );
}
