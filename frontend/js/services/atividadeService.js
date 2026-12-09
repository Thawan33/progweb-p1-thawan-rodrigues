import { api } from '../api.js';

function preparar({ titulo, tipo, dataPrazo, status, disciplinaId }) {
  const dados = {
    titulo: (titulo ?? '').trim(),
    tipo,
    dataPrazo,
    status: status || 'PENDENTE',
    disciplinaId: Number(disciplinaId),
  };

  if (!dados.titulo) throw new Error('Informe o título da atividade.');
  if (!dados.tipo) throw new Error('Selecione o tipo da atividade.');
  if (!dados.dataPrazo) throw new Error('Informe a data de prazo.');
  if (!Number.isInteger(dados.disciplinaId) || dados.disciplinaId <= 0) {
    throw new Error('Selecione uma disciplina válida.');
  }

  return dados;
}

export const atividadeService = {
  listar(disciplinaId) {
    const filtro = disciplinaId
      ? `?disciplinaId=${Number(disciplinaId)}`
      : '';
    return api.get(`/atividades${filtro}`);
  },
  criar(dados) {
    return api.post('/atividades', preparar(dados));
  },
  atualizar(id, dados) {
    return api.put(`/atividades/${id}`, preparar(dados));
  },
  remover(id) {
    return api.delete(`/atividades/${id}`);
  },
};
