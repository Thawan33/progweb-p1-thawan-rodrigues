import { api } from '../api.js';

function preparar({ nome, professor, periodo }) {
  const dados = {
    nome: (nome ?? '').trim(),
    professor: (professor ?? '').trim() || null,
    periodo: (periodo ?? '').trim(),
  };

  if (!dados.nome) throw new Error('Informe o nome da disciplina.');
  if (!dados.periodo) throw new Error('Informe o período da disciplina.');

  return dados;
}

export const disciplinaService = {
  listar() {
    return api.get('/disciplinas');
  },

  criar(dados) {
    return api.post('/disciplinas', preparar(dados));
  },

  atualizar(id, dados) {
    return api.put(`/disciplinas/${id}`, preparar(dados));
  },

  remover(id) {
    return api.delete(`/disciplinas/${id}`);
  },
};
