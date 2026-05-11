export const initialState = {
  equipes: {
    casa: { nome: 'Ceará', jogadores: [], pontos: 0, pontosPorPeriodo: [0, 0, 0, 0] },
    visitante: { nome: 'Fortaleza', jogadores: [], pontos: 0, pontosPorPeriodo: [0, 0, 0, 0] }
  },
  partida: {
    periodo: 1, // 4 períodos de 10 minutos 
    tempo: 600, // Segundos
    rodando: false,
    encerrada: false
  },
  historico: [], // [cite: 132]
  pilhaEstados: [], // Para o "Desfazer" 
  pilhaRedo: [] // Para o "Refazer"
};

export function gameReducer(state, action) {
  const salvarPasso = (novoEstado, log) => {
    // Removemos as pilhas do estado antigo antes de salvar para evitar recursividade infinita [cite: 132]
    const { pilhaEstados, pilhaRedo, ...estadoParaSalvar } = state;
    
    return {
      ...novoEstado,
      historico: [{ id: Date.now(), log, periodo: state.partida.periodo }, ...state.historico].slice(0, 50), // Limite de 50 logs
      pilhaEstados: [...state.pilhaEstados, estadoParaSalvar].slice(-20), // Limite de 20 passos para desfazer
      pilhaRedo: [] // Sempre que há uma nova ação, limpamos a pilha de refazer
    };
  };

  switch (action.type) {
    case 'ADICIONAR_JOGADOR': {
      const { time, nome } = action.payload;
      const equipe = state.equipes[time];
      // Validação: impede nome vazio ou repetido na mesma equipa 
      if (!nome.trim() || equipe.jogadores.find(j => j.nome.toLowerCase() === nome.toLowerCase())) return state;

      const novoEstado = {
        ...state,
        equipes: {
          ...state.equipes,
          [time]: {
            ...equipe,
            jogadores: [...equipe.jogadores, { nome, pontos: 0, c1: 0, c2: 0, c3: 0 }]
          }
        }
      };
      return salvarPasso(novoEstado, `Adicionado: ${nome} (${equipe.nome})`);
    }

    case 'REMOVER_JOGADOR': {
      const { time, nomeJogador } = action.payload;
      const equipe = state.equipes[time];
      
      const jogadorRemovido = equipe.jogadores.find(j => j.nome === nomeJogador);
      if (!jogadorRemovido) return state;

      const jogadoresAtuais = equipe.jogadores.filter(j => j.nome !== nomeJogador);

      const novosPontosPorPeriodo = [...equipe.pontosPorPeriodo];
      let pontosRestantes = jogadorRemovido.pontos;
      for (let i = state.partida.periodo - 1; i >= 0 && pontosRestantes > 0; i--) {
        if (novosPontosPorPeriodo[i] >= pontosRestantes) {
          novosPontosPorPeriodo[i] -= pontosRestantes;
          pontosRestantes = 0;
        } else {
          pontosRestantes -= novosPontosPorPeriodo[i];
          novosPontosPorPeriodo[i] = 0;
        }
      }

      const novoEstado = {
        ...state,
        equipes: {
          ...state.equipes,
          [time]: { 
            ...equipe, 
            jogadores: jogadoresAtuais,
            pontos: equipe.pontos - jogadorRemovido.pontos,
            pontosPorPeriodo: novosPontosPorPeriodo
          }
        }
      };
      return salvarPasso(novoEstado, `Removido: ${nomeJogador} (${equipe.nome})`);
    }

    case 'PONTUAR': {
      // Bloqueia novas pontuações se a partida estiver encerrada [cite: 131]
      if (state.partida.encerrada) return state;

      const { time, nome, pts } = action.payload;
      const equipe = state.equipes[time];

      const jogadoresAtuais = equipe.jogadores.map(j => {
        if (j.nome === nome) {
          return { ...j, pontos: j.pontos + pts, [`c${pts}`]: j[`c${pts}`] + 1 };
        }
        return j;
      }).sort((a, b) => b.pontos - a.pontos); // Ordenação decrescente 

      const periodoIndex = state.partida.periodo - 1;
      const novosPontosPorPeriodo = [...equipe.pontosPorPeriodo];
      novosPontosPorPeriodo[periodoIndex] += pts;

      const novoEstado = {
        ...state,
        equipes: {
          ...state.equipes,
          [time]: { 
            ...equipe, 
            jogadores: jogadoresAtuais, 
            pontos: equipe.pontos + pts,
            pontosPorPeriodo: novosPontosPorPeriodo
          }
        }
      };
      return salvarPasso(novoEstado, `${nome} marcou ${pts} pts`);
    }

    case 'CONTROLE_TEMPO':
      return { ...state, partida: { ...state.partida, ...action.payload } };

    case 'AVANCAR_PERIODO':
      if (state.partida.periodo >= 4) return state;
      return salvarPasso({
        ...state,
        partida: { ...state.partida, periodo: state.partida.periodo + 1, tempo: 600, rodando: false }
      }, `Iniciado Período ${state.partida.periodo + 1}`);

    case 'ENCERRAR_PARTIDA':
      return salvarPasso({ ...state, partida: { ...state.partida, encerrada: true, rodando: false } }, "Partida Encerrada");

    case 'DESFAZER': {
      if (state.pilhaEstados.length === 0) return state;
      const ultimoEstado = state.pilhaEstados[state.pilhaEstados.length - 1];
      const { pilhaEstados, pilhaRedo, ...estadoAtual } = state;

      return { 
        ...ultimoEstado, 
        pilhaEstados: state.pilhaEstados.slice(0, -1),
        pilhaRedo: [...state.pilhaRedo, estadoAtual]
      };
    }

    case 'REFAZER': {
      if (state.pilhaRedo.length === 0) return state;
      const proximoEstado = state.pilhaRedo[state.pilhaRedo.length - 1];
      const { pilhaEstados, pilhaRedo, ...estadoAtual } = state;

      return {
        ...proximoEstado,
        pilhaRedo: state.pilhaRedo.slice(0, -1),
        pilhaEstados: [...state.pilhaEstados, estadoAtual]
      };
    }

    case 'ALTERAR_NOME_TIME': {
      const { time, nome } = action.payload;
      if (!nome.trim()) return state;

      const novoEstado = {
        ...state,
        equipes: {
          ...state.equipes,
          [time]: {
            ...state.equipes[time],
            nome: nome.trim()
          }
        }
      };
      return salvarPasso(novoEstado, `Time ${time === 'casa' ? 'Casa' : 'Visitante'} renomeado para: ${nome}`);
    }

    case 'RESTAURAR':
      return action.payload;

    case 'RESET': { // [cite: 140]
      const { nomeCasa, nomeVisitante } = action.payload || {};
      return {
        ...initialState,
        equipes: {
          casa: { ...initialState.equipes.casa, nome: nomeCasa || initialState.equipes.casa.nome },
          visitante: { ...initialState.equipes.visitante, nome: nomeVisitante || initialState.equipes.visitante.nome }
        }
      };
    }

    default:
      return state;
  }
}