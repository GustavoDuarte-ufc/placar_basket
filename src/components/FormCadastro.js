'use client';

import { useState } from 'react';
import { useGame } from '../context/GameContext';

export default function FormCadastro({ time }) {
  const { state, dispatch } = useGame();
  const [nomeJogador, setNomeJogador] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // A lógica de validação de duplicados já está no Reducer, 
    // mas fazemos um check básico de campo vazio aqui.
    if (!nomeJogador.trim()) {
      alert("O nome do jogador não pode ser vazio.");
      return;
    }

    // Envia a ação para o Reducer
    dispatch({
      type: 'ADICIONAR_JOGADOR',
      payload: { time, nome: nomeJogador }
    });

    // Limpa o campo após inserir
    setNomeJogador('');
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Time: {state.equipes[time].nome}</h5>
      <form onSubmit={handleSubmit} className="d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Nome do jogador"
          value={nomeJogador}
          onChange={(e) => setNomeJogador(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Inserir Novo
        </button>
      </form>
    </div>
  );
}