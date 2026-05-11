'use client';
import { useGame } from '@/context/GameContext';
import FormCadastro from '@/components/FormCadastro';
import ListaJogadores from '@/components/ListaJogadores';
import Cronometro from '@/components/Cronometro';
import ResumoPartida from '@/components/ResumoPartida';
import RankingGeral from '@/components/RankingGeral';
import EstatisticasGerais from '@/components/EstatisticasGerais';

export default function PaginaPlacar() {
  const { state, dispatch } = useGame();
  const { equipes, historico, partida } = state;

  const handleRenomearTimes = () => {
    const nomeCasa = prompt("Novo nome (CASA):", equipes.casa.nome);
    if (nomeCasa) {
      dispatch({ type: 'ALTERAR_NOME_TIME', payload: { time: 'casa', nome: nomeCasa } });
      const nomeVisitante = prompt("Novo nome (VISITANTE):", equipes.visitante.nome);
      if (nomeVisitante) {
        dispatch({ type: 'ALTERAR_NOME_TIME', payload: { time: 'visitante', nome: nomeVisitante } });
      }
    }
  };

  const handleNovaPartida = () => {
    if (confirm("Deseja realmente iniciar uma nova partida? Isso apagará tudo.")) {
      const nomeCasa = prompt("Nome do Time da Casa:", equipes.casa.nome);
      if (nomeCasa === null) return;
      const nomeVisitante = prompt("Nome do Time Visitante:", equipes.visitante.nome);
      if (nomeVisitante === null) return;
      dispatch({ type: 'RESET', payload: { nomeCasa, nomeVisitante } });
    }
  };

  // Cálculo do cestinha da partida
  const todosJogadores = [...equipes.casa.jogadores, ...equipes.visitante.jogadores];
  const cestinha = todosJogadores.length > 0 
    ? todosJogadores.reduce((prev, current) => (prev.pontos > current.pontos) ? prev : current) 
    : null;

  return (
    <div className="container py-3">
      <div className="row mb-4 glass-panel p-3 align-items-center">
        <div className="col text-center">
          <h3 
            className="text-secondary text-uppercase fw-bold fs-5" 
            style={{ cursor: 'pointer' }}
            onClick={() => {
              const novo = prompt("Novo nome (CASA):", equipes.casa.nome);
              if (novo) dispatch({ type: 'ALTERAR_NOME_TIME', payload: { time: 'casa', nome: novo } });
            }}
            title="Clique para renomear"
          >
            {equipes.casa.nome}
          </h3>
          <h1 className="display-4 fw-bolder text-neon-blue">{equipes.casa.pontos}</h1>
        </div>
        <div className="col-md-4"><Cronometro /></div>
        <div className="col text-center">
          <h3 
            className="text-secondary text-uppercase fw-bold fs-5"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              const novo = prompt("Novo nome (VISITANTE):", equipes.visitante.nome);
              if (novo) dispatch({ type: 'ALTERAR_NOME_TIME', payload: { time: 'visitante', nome: novo } });
            }}
            title="Clique para renomear"
          >
            {equipes.visitante.nome}
          </h3>
          <h1 className="display-4 fw-bolder text-neon-purple">{equipes.visitante.pontos}</h1>
        </div>
      </div>

      {partida.encerrada && (
        <div className="alert glass-panel border-warning text-center mb-5 p-4">
          <h2 className="text-warning mb-3">Partida Encerrada!</h2>
          <h4 className="text-white">Vencedor: <span className="fw-bold">{equipes.casa.pontos > equipes.visitante.pontos ? equipes.casa.nome : equipes.visitante.nome}</span></h4>
          {cestinha && <p className="lead mt-3 mb-0 text-white">Cestinha: <span className="text-neon-blue fw-bold">{cestinha.nome} ({cestinha.pontos} pts)</span></p>}
        </div>
      )}

      <div className="d-flex gap-3 mb-5 justify-content-center flex-wrap">
        <button className="btn btn-outline-info px-4 py-2" onClick={handleRenomearTimes}>
          Alterar Nomes
        </button>
        <button 
          className="btn btn-outline-warning px-4 py-2" 
          onClick={() => dispatch({ type: 'DESFAZER' })}
          disabled={state.pilhaEstados.length === 0}
        >
          Desfazer
        </button>
        <button 
          className="btn btn-outline-success px-4 py-2" 
          onClick={() => dispatch({ type: 'REFAZER' })}
          disabled={!state.pilhaRedo || state.pilhaRedo.length === 0}
        >
          Refazer
        </button>
        <button className="btn btn-danger px-4 py-2" onClick={handleNovaPartida}>
          Resetar Placar
        </button>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100">
            <h5 className="text-white text-center text-uppercase fw-bold mb-4">Gestão das Equipes</h5>
            <div className="row g-4">
              {['casa', 'visitante'].map(time => (
                <div key={time} className="col-md-6">
                  <div className="h-100">
                    <FormCadastro time={time as 'casa' | 'visitante'} />
                    <ListaJogadores time={time as 'casa' | 'visitante'} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <ResumoPartida />
          <RankingGeral />
        </div>
      </div>

      <div className="row mt-5 g-4">
        <div className="col-lg-7">
          <div className="glass-panel p-4 h-100">
            <h5 className="mb-4 text-secondary text-uppercase fw-bold">Histórico de Ações</h5>
            <div style={{ maxHeight: '350px', overflowY: 'auto' }} className="pe-2">
              {historico.length > 0 ? (
                historico.map((h: any) => (
                  <div key={h.id} className="border-bottom border-secondary py-2 small">
                    <span className="text-blue fw-bold me-2">#{h.periodo}Q</span> 
                    <span className="text-light">{h.log}</span>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted py-5">Nenhuma ação registrada ainda.</div>
              )}
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <EstatisticasGerais />
        </div>
      </div>
    </div>
  );
}