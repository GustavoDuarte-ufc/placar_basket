'use client'; // Necessário no Next.js para usar Hooks

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { gameReducer, initialState } from '../reducers/gameReducer';

// 1. Criando o Contexto
const GameContext = createContext();

// 2. Provedor do Contexto (GameProvider)
export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // 3. PERSISTÊNCIA: Carregar dados ao iniciar 
  useEffect(() => {
    const estadoSalvo = localStorage.getItem('placar_basquete_ufc');
    if (estadoSalvo) {
      dispatch({ type: 'RESTAURAR_ESTADO', payload: JSON.parse(estadoSalvo) });
    }
  }, []);

  // 4. PERSISTÊNCIA: Salvar automaticamente a cada mudança 
  useEffect(() => {
    if (state !== initialState) {
      localStorage.setItem('placar_basquete_ufc', JSON.stringify(state));
    }
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

// 5. Hook customizado para facilitar o uso nos componentes
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de um GameProvider');
  }
  return context;
}