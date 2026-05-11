'use client';

import { useGame } from '@/context/GameContext';
import Link from 'next/link';
import ResumoPartida from '@/components/ResumoPartida';
import EstatisticasGerais from '@/components/EstatisticasGerais';

export default function PaginaEstatisticas() {
  const { state } = useGame();
  const { equipes, partida } = state;

  const renderTabelaDetalhada = (timeKey: 'casa' | 'visitante') => {
    const equipe = equipes[timeKey];
    const corNeon = timeKey === 'casa' ? 'text-neon-blue' : 'text-neon-purple';

    return (
      <div className="glass-panel p-4 mb-4">
        <h4 className={`mb-4 text-uppercase fw-bold ${corNeon}`}>
          {equipe.nome} - Detalhado
        </h4>
        <div className="table-responsive">
          <table className="table table-hover align-middle text-light">
            <thead className="text-secondary small text-uppercase font-mono border-bottom border-secondary">
              <tr>
                <th className="py-3">Jogador</th>
                <th className="text-center">1 PT</th>
                <th className="text-center">2 PT</th>
                <th className="text-center">3 PT</th>
                <th className="text-center fw-bold">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {equipe.jogadores.map((j: any) => (
                <tr key={j.nome}>
                  <td className="fw-bold">{j.nome}</td>
                  <td className="text-center">{j.c1 || 0}</td>
                  <td className="text-center">{j.c2 || 0}</td>
                  <td className="text-center">{j.c3 || 0}</td>
                  <td className={`text-center fw-bold fs-5 ${corNeon}`}>{j.pontos}</td>
                </tr>
              ))}
              {equipe.jogadores.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-4">Nenhum jogador cadastrado</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5 border-bottom border-secondary pb-4">
        <div>
          <h1 className="display-4 fw-bold text-white m-0">Estatísticas</h1>
          <p className="text-secondary m-0">Análise detalhada da performance em quadra</p>
        </div>
        <Link href="/" className="btn btn-outline-info px-4 py-2 fw-bold">
          Voltar ao Placar
        </Link>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-lg-7">
          <ResumoPartida />
        </div>
        <div className="col-lg-5">
          <EstatisticasGerais />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          {renderTabelaDetalhada('casa')}
        </div>
        <div className="col-md-6">
          {renderTabelaDetalhada('visitante')}
        </div>
      </div>
    </div>
  );
}
