'use client';
import { createContext, useContext, useReducer, useEffect } from 'react';
import { gameReducer, initialState } from '../reducers/gameReducer';

const GameContext = createContext();

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Persistência: Carregar [cite: 139]
  useEffect(() => {
    try {
      const salvo = localStorage.getItem('basquete_ufc_v1');
      if (salvo) {
        const parsed = JSON.parse(salvo);
        // Proteção contra estado corrompido (NaN)
        if (typeof parsed?.equipes?.casa?.pontos === 'number' && !isNaN(parsed.equipes.casa.pontos)) {
          dispatch({ type: 'RESTAURAR', payload: parsed });
        } else {
          localStorage.removeItem('basquete_ufc_v1');
        }
      }
    } catch (e) {
      localStorage.removeItem('basquete_ufc_v1');
    }
  }, []);

  // Persistência: Salvar [cite: 138, 143]
  useEffect(() => {
    try {
      localStorage.setItem('basquete_ufc_v1', JSON.stringify(state));
    } catch (e) {
      console.error("Erro ao salvar no LocalStorage:", e);
      if (e.name === 'QuotaExceededError') {
        // Se a cota estourar, tentamos salvar apenas o estado essencial
        const { pilhaEstados, historico, ...estadoEssencial } = state;
        try {
          localStorage.setItem('basquete_ufc_v1', JSON.stringify({ ...estadoEssencial, pilhaEstados: [], historico: [] }));
        } catch (innerError) {
          localStorage.removeItem('basquete_ufc_v1');
        }
      }
    }
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);