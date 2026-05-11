'use client';

import { useGame } from '@/context/GameContext';

export default function ResumoPartida() {
  const { state } = useGame();
  const { equipes } = state;

  const casa = equipes.casa;
  const visitante = equipes.visitante;

  // Calculando Cestinha
  const todosJogadores = [...casa.jogadores, ...visitante.jogadores];
  const cestinha = todosJogadores.length > 0 
    ? todosJogadores.reduce((prev, current) => (prev.pontos > current.pontos) ? prev : current) 
    : null;

  // Calculando totais de cestas
  const getTotaisCestas = (jogadores: any[]) => {
    return jogadores.reduce((acc, j) => {
      acc.c3 += j.c3 || 0;
      acc.c2 += j.c2 || 0;
      acc.c1 += j.c1 || 0;
      return acc;
    }, { c3: 0, c2: 0, c1: 0 });
  };

  const totaisCasa = getTotaisCestas(casa.jogadores);
  const totaisVisitante = getTotaisCestas(visitante.jogadores);

  // Garantindo que pontosPorPeriodo exista
  const ptsCasa = casa.pontosPorPeriodo || [0, 0, 0, 0];
  const ptsVis = visitante.pontosPorPeriodo || [0, 0, 0, 0];

  return (
    <div className="glass-panel p-4 mb-5">
      <h5 className="mb-4 text-secondary text-uppercase fw-bold text-center">Resumo da Partida</h5>
      
      <div className="d-flex flex-column gap-5">
        {/* Tabela de Pontos por Período */}
        <div>
          <div className="table-responsive">
            <table className="table table-borderless text-light align-middle text-center mb-0">
              <thead className="border-bottom border-secondary">
                <tr className="text-secondary small font-mono">
                  <th className="text-start">Equipe</th>
                  <th>Q1</th>
                  <th>Q2</th>
                  <th>Q3</th>
                  <th>Q4</th>
                  <th className="text-neon-blue fw-bold">TOT</th>
                </tr>
              </thead>
              <tbody className="fs-5">
                <tr>
                  <td className="text-start fw-bold">{casa.nome}</td>
                  <td>{ptsCasa[0]}</td>
                  <td>{ptsCasa[1]}</td>
                  <td>{ptsCasa[2]}</td>
                  <td>{ptsCasa[3]}</td>
                  <td className="text-neon-blue fw-bolder">{casa.pontos}</td>
                </tr>
                <tr>
                  <td className="text-start fw-bold">{visitante.nome}</td>
                  <td>{ptsVis[0]}</td>
                  <td>{ptsVis[1]}</td>
                  <td>{ptsVis[2]}</td>
                  <td>{ptsVis[3]}</td>
                  <td className="text-neon-purple fw-bolder">{visitante.pontos}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Estatísticas Gerais */}
        <div>
          <div className="d-flex flex-column h-100 justify-content-center px-1">
            
            <div className="mb-4 text-center">
              <h6 className="text-secondary text-uppercase font-mono small mb-2">Maior Pontuador (MVP)</h6>
              {cestinha && cestinha.pontos > 0 ? (
                <div className="d-flex flex-column align-items-center gap-2 mt-3">
                  <div>
                    <h4 className="m-0 text-white fw-bold">{cestinha.nome}</h4>
                    <div className="text-neon-blue fw-bold fs-5 mb-1">{cestinha.pontos} pts</div>
                    <div className="text-white-50 small font-mono">
                      {cestinha.c3}x 3PT | {cestinha.c2}x 2PT | {cestinha.c1}x 1PT
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-muted small m-0">Nenhum ponto marcado ainda.</p>
              )}
            </div>

            <div>
              <h6 className="text-secondary text-uppercase font-mono small mb-3 text-center">
                Coletivo (Casa x Visitante)
              </h6>
              <div className="d-flex justify-content-between text-center border-top border-secondary pt-3">
                <div>
                  <div className="small text-white mb-1">Cestas 3</div>
                  <div className="text-white fw-bold fs-5">{totaisCasa.c3} <span className="text-secondary mx-1">x</span> {totaisVisitante.c3}</div>
                </div>
                <div>
                  <div className="small text-white mb-1">Cestas 2</div>
                  <div className="text-white fw-bold fs-5">{totaisCasa.c2} <span className="text-secondary mx-1">x</span> {totaisVisitante.c2}</div>
                </div>
                <div>
                  <div className="small text-white mb-1">Lances L.</div>
                  <div className="text-white fw-bold fs-5">{totaisCasa.c1} <span className="text-secondary mx-1">x</span> {totaisVisitante.c1}</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
