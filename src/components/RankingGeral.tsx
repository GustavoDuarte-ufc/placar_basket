'use client';

import { useGame } from '@/context/GameContext';

export default function RankingGeral() {
  const { state } = useGame();
  const { equipes } = state;

  const renderEquipe = (timeKey: 'casa' | 'visitante') => {
    const equipe = equipes[timeKey];
    const corClasse = timeKey === 'casa' ? 'text-neon-blue' : 'text-neon-purple';
    const bgBadge = timeKey === 'casa' ? 'bg-info' : 'bg-warning';

    return (
      <div className="mb-4">
        <h6 className={`text-uppercase fw-bold small border-bottom border-secondary pb-2 mb-3 d-flex justify-content-between align-items-center`}>
          <span className={corClasse}>{equipe.nome}</span>
          <span className={`badge ${bgBadge} text-dark`}>{equipe.pontos} pts</span>
        </h6>
        
        <ul className="list-unstyled">
          {equipe.jogadores.length > 0 ? (
            equipe.jogadores.map((j: any) => (
              <li key={j.nome} className="d-flex justify-content-between align-items-center py-1 border-bottom border-secondary-subtle">
                <span className="text-light fw-semibold">{j.nome}</span>
                <span className={`fw-bold ${corClasse}`}>{j.pontos}</span>
              </li>
            ))
          ) : (
            <li className="text-muted small text-center py-2">Nenhum jogador</li>
          )}
        </ul>
      </div>
    );
  };

  return (
    <div className="glass-panel p-4 mb-4">
      <h5 className="text-secondary text-uppercase fw-bold mb-4 text-center">Pontuação por Time</h5>
      
      {renderEquipe('casa')}
      {renderEquipe('visitante')}
    </div>
  );
}
