export const initialState = {
  equipes: {
    casa: { nome: 'Ceará', jogadores: [], pontos: 0 },
    visitante: { nome: 'Fortaleza', jogadores: [], pontos: 0 }
  },
  partida: {
    periodo: 1, // Evolução em 4 períodos [cite: 128]
    encerrada: false,
    tempoRestante: 600, // 10 minutos em segundos [cite: 128]
  },
  historicoAcoes: [], // Histórico visível para o usuário [cite: 132]
  pilhaEstados: [], // Para a funcionalidade de "Desfazer" 
};

export function gameReducer(state, action) {
  // Função auxiliar para salvar o estado anterior antes de qualquer mudança
  const salvarHistorico = (novoEstado, log) => ({
    ...novoEstado,
    historicoAcoes: [{ id: Date.now(), log }, ...state.historicoAcoes],
    pilhaEstados: [...state.pilhaEstados, state] // Guarda o estado atual para desfazer 
  });

  switch (action.type) {
    case 'ADICIONAR_JOGADOR': {
      const { time, nome } = action.payload;
      const equipe = state.equipes[time];

      // Validação: Impede nome vazio ou repetido na mesma equipe 
      if (!nome.trim() || equipe.jogadores.find(j => j.nome === nome)) {
        return state;
      }

      const novoEstado = {
        ...state,
        equipes: {
          ...state.equipes,
          [time]: {
            ...equipe,
            jogadores: [...equipe.jogadores, { 
              nome, pontos: 0, cestas1: 0, cestas2: 0, cestas3: 0 
            }]
          }
        }
      };
      return salvarHistorico(novoEstado, `Jogador ${nome} adicionado ao ${equipe.nome}`);
    }

    case 'PONTUAR': {
      // Impede pontuação após o encerramento da partida 
      if (state.partida.encerrada) return state;

      const { time, nomeJogador, pontos } = action.payload;
      const equipe = state.equipes[time];

      const jogadoresAtualizados = equipe.jogadores.map(j => {
        if (j.nome === nomeJogador) {
          return {
            ...j,
            pontos: j.pontos + pontos,
            [`cestas${pontos}`]: j[`cestas${pontos}`] + 1 // Incrementa estatística individual [cite: 135]
          };
        }
        return j;
      }).sort((a, b) => b.pontos - a.pontos); // Exibição em ordem decrescente 

      const novoEstado = {
        ...state,
        equipes: {
          ...state.equipes,
          [time]: {
            ...equipe,
            jogadores: jogadoresAtualizados,
            pontos: equipe.pontos + pontos // Atualiza placar coletivo [cite: 124, 127]
          }
        }
      };
      return salvarHistorico(novoEstado, `${nomeJogador} marcou ${pontos} pts no Período ${state.partida.periodo}`);
    }

    case 'AVANCAR_PERIODO': {
      if (state.partida.periodo >= 4) return state;
      return salvarHistorico({
        ...state,
        partida: { ...state.partida, periodo: state.partida.periodo + 1 }
      }, `Iniciado o Período ${state.partida.periodo + 1}`);
    }

    case 'ENCERRAR_PARTIDA': {
      return salvarHistorico({
        ...state,
        partida: { ...state.partida, encerrada: true }
      }, 'Partida Encerrada');
    }

    case 'DESFAZER': {
      // Restaura o estado imediatamente anterior 
      if (state.pilhaEstados.length === 0) return state;
      const estadoAnterior = state.pilhaEstados[state.pilhaEstados.length - 1];
      return { 
        ...estadoAnterior, 
        pilhaEstados: state.pilhaEstados.slice(0, -1) 
      };
    }

    case 'REINICIAR_PARTIDA': {
      return initialState; // Limpa os dados e retorna ao estado inicial [cite: 140]
    }

    default:
      return state;
  }
}