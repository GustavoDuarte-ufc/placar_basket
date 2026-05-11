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
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="text-secondary m-0">
          Time: <span className="text-white">{state.equipes[time].nome}</span>
        </h5>
        <button 
          className="btn btn-sm btn-outline-secondary py-0 px-2"
          onClick={() => {
            const novoNome = prompt("Novo nome para a equipe:", state.equipes[time].nome);
            if (novoNome) dispatch({ type: 'ALTERAR_NOME_TIME', payload: { time, nome: novoNome } });
          }}
        >
          Alterar Nome
        </button>
      </div>
      <h6 className="text-secondary small mb-2">Adicionar Jogador:</h6>
      <form onSubmit={handleSubmit} className="d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Nome do jogador"
          value={nomeJogador}
          onChange={(e) => setNomeJogador(e.target.value)}
        />
        <button type="submit" className={`btn px-4 ${time === 'casa' ? 'btn-outline-info' : 'btn-outline-warning'}`}>
          + Adicionar
        </button>
      </form>
    </div>
  );
}