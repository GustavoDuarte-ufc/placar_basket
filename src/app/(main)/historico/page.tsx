'use client';

import { useGame } from '@/context/GameContext';
import Link from 'next/link';
import ResumoPartida from '@/components/ResumoPartida';

export default function Historico() {
  const { state } = useGame();
  const { historico } = state;

  return (
    <div className="container py-5">
      
      <div className="glass-panel p-5">
        <div className="d-flex justify-content-between align-items-center mb-5 border-bottom border-secondary pb-4">
          <h2 className="fw-bold text-white m-0">
            Histórico Completo
          </h2>
          <Link href="/" className="btn btn-outline-info px-4 py-2 fw-bold">
            Voltar ao Placar
          </Link>
        </div>

        {historico.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">Nenhuma ação registrada ainda.</h4>
            <p className="text-secondary">O histórico aparecerá aqui assim que o jogo começar e os pontos forem marcados.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="font-mono text-uppercase small border-bottom border-secondary">
                <tr>
                  <th className="py-3 px-4" style={{ width: '15%' }}>Período</th>
                  <th className="py-3 text-start">Ação Registrada</th>
                </tr>
              </thead>
              <tbody>
                {historico.map((h: any) => (
                  <tr key={h.id}>
                    <td className="px-4 py-3">
                      <span className="badge badge-glass px-3 py-2 fs-6 text-dark">
                        Período {h.periodo}
                      </span>
                    </td>
                    <td className="fs-5 py-3">
                      {h.log}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}