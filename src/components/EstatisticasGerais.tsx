'use client';

import { useGame } from '@/context/GameContext';

export default function EstatisticasGerais() {
  const { state } = useGame();
  const { equipes } = state;

  const calcularStats = (time: 'casa' | 'visitante') => {
    const equipe = equipes[time];
    const totalJogadores = equipe.jogadores.length;
    
    const totais = equipe.jogadores.reduce((acc: any, j: any) => {
      acc.c3 += (j.c3 || 0);
      acc.c2 += (j.c2 || 0);
      acc.c1 += (j.c1 || 0);
      return acc;
    }, { c3: 0, c2: 0, c1: 0 });

    return { totalJogadores, ...totais, pontos: equipe.pontos, nome: equipe.nome };
  };

  const statsCasa = calcularStats('casa');
  const statsVis = calcularStats('visitante');

  const RowStat = ({ label, casa, vis, suffix = "" }: { label: string, casa: any, vis: any, suffix?: string }) => (
    <div className="mb-3">
      <div className="d-flex justify-content-between mb-1">
        <span className="text-secondary small text-uppercase fw-bold">{label}</span>
      </div>
      <div className="d-flex align-items-center gap-2">
        <div className="flex-grow-1 bg-dark rounded overflow-hidden d-flex border border-secondary-subtle" style={{ height: '24px' }}>
          <div 
            className="bg-info h-100 d-flex align-items-center justify-content-center small fw-bold text-dark" 
            style={{ width: `${(casa / (casa + vis || 1)) * 100}%`, transition: 'width 0.5s ease' }}
          >
            {casa}{suffix}
          </div>
          <div 
            className="bg-warning h-100 d-flex align-items-center justify-content-center small fw-bold text-dark" 
            style={{ width: `${(vis / (casa + vis || 1)) * 100}%`, transition: 'width 0.5s ease' }}
          >
            {vis}{suffix}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="glass-panel p-4 h-100">
      <h5 className="mb-4 text-secondary text-uppercase fw-bold">Painel de Controle</h5>
      
      <div className="d-flex justify-content-between mb-4 text-center">
        <div>
          <div className="text-info small text-uppercase fw-bold mb-1">{statsCasa.nome}</div>
          <div className="display-6 fw-bold text-white">{statsCasa.pontos}</div>
          <div className="small text-secondary">{statsCasa.totalJogadores} Jogadores</div>
        </div>
        <div className="vr mx-2 opacity-25"></div>
        <div>
          <div className="text-warning small text-uppercase fw-bold mb-1">{statsVis.nome}</div>
          <div className="display-6 fw-bold text-white">{statsVis.pontos}</div>
          <div className="small text-secondary">{statsVis.totalJogadores} Jogadores</div>
        </div>
      </div>

      <RowStat label="Pontos Totais" casa={statsCasa.pontos} vis={statsVis.pontos} />
      <RowStat label="Cestas de 3 pts" casa={statsCasa.c3} vis={statsVis.c3} />
      <RowStat label="Cestas de 2 pts" casa={statsCasa.c2} vis={statsVis.c2} />
      <RowStat label="Lances Livres (1 pt)" casa={statsCasa.c1} vis={statsVis.c1} />
      
      <div className="mt-4 pt-3 border-top border-secondary-subtle">
        <div className="d-flex justify-content-between small text-white">
          <span>{statsCasa.nome}</span>
          <span>{statsVis.nome}</span>
        </div>
      </div>
    </div>
  );
}
