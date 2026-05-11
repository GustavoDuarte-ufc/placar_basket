'use client';

import { useGame } from '@/context/GameContext';

export default function ListaJogadores({ time }) {
  const { state, dispatch } = useGame();
  
  // Acessa a equipe (casa ou visitante) conforme a prop recebida [cite: 118, 119]
  const equipe = state.equipes[time];

  const handlePontuacao = (nomeJogador, pontos) => {
    dispatch({
      type: 'PONTUAR',
      payload: { time, nome: nomeJogador, pts: pontos }
    });
  };

  const handleRemover = (nomeJogador) => {
    dispatch({
      type: 'REMOVER_JOGADOR',
      payload: { time, nomeJogador }
    });
  };

  return (
    <div className="mt-4">
      <h6 className="text-secondary text-uppercase mb-3 fw-bold">Estatísticas dos Jogadores</h6>
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light text-uppercase font-mono small">
            <tr>
              <th className="py-3">Jogador</th>
              <th className="text-center py-3">Pontuar</th>
              <th className="text-center py-3">Total</th>
              <th className="text-center py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {/* Os jogadores já vêm ordenados pelo Reducer [cite: 127] */}
            {equipe.jogadores.map((jogador) => (
              <tr key={jogador.nome}>
                <td className="fw-bold text-black">{jogador.nome}</td>
                <td className="text-center">
                  <div className="d-flex gap-1 justify-content-center">
                    {/* Botões para 1, 2 ou 3 pontos com cores fixas e espaçamento */}
                    <button onClick={() => handlePontuacao(jogador.nome, 1)} className="btn btn-sm btn-light fw-bold">+1</button>
                    <button onClick={() => handlePontuacao(jogador.nome, 2)} className="btn btn-sm btn-info fw-bold">+2</button>
                    <button onClick={() => handlePontuacao(jogador.nome, 3)} className="btn btn-sm btn-warning fw-bold">+3</button>
                  </div>
                </td>
                <td className="text-center fw-bolder fs-5 text-black">{jogador.pontos}</td>
                <td className="text-center">
                  {/* Requisito: Jogadores podem ser removidos [cite: 122] */}
                  <button 
                    onClick={() => handleRemover(jogador.nome)} 
                    className="btn btn-sm btn-outline-danger border-0"
                    title="Remover jogador"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {equipe.jogadores.length === 0 && (
        <p className="text-center text-muted small">Nenhum jogador cadastrado.</p>
      )}
    </div >
  );
}