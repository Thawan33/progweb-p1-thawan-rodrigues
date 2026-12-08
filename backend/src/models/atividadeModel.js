import { db } from '../db.js';

const COLUNAS = `
  id,
  titulo,
  tipo,
  data_prazo AS dataPrazo,
  status,
  disciplina_id AS disciplinaId
`;

export const atividadeModel = {
  listar(disciplinaId = null) {
    if (disciplinaId === null) {
      return db.prepare(
        `SELECT ${COLUNAS} FROM atividades ORDER BY id`
      ).all();
    }

    return db.prepare(
      `SELECT ${COLUNAS} FROM atividades
       WHERE disciplina_id = ?
       ORDER BY id`
    ).all(disciplinaId);
  },

  buscarPorId(id) {
    return db.prepare(
      `SELECT ${COLUNAS} FROM atividades WHERE id = ?`
    ).get(id) ?? null;
  },

  inserir({ titulo, tipo, dataPrazo, status, disciplinaId }) {
    const resultado = db.prepare(`
      INSERT INTO atividades
        (titulo, tipo, data_prazo, status, disciplina_id)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      titulo,
      tipo,
      dataPrazo,
      status ?? 'PENDENTE',
      Number(disciplinaId)
    );

    return this.buscarPorId(Number(resultado.lastInsertRowid));
  },

  atualizar(id, dados) {
    const atual = this.buscarPorId(id);
    if (!atual) return null;

    const nova = { ...atual, ...dados, id };

    db.prepare(`
      UPDATE atividades
      SET titulo = ?,
          tipo = ?,
          data_prazo = ?,
          status = ?,
          disciplina_id = ?
      WHERE id = ?
    `).run(
      nova.titulo,
      nova.tipo,
      nova.dataPrazo,
      nova.status ?? 'PENDENTE',
      Number(nova.disciplinaId),
      id
    );

    return this.buscarPorId(id);
  },

  remover(id) {
    const resultado = db.prepare(
      'DELETE FROM atividades WHERE id = ?'
    ).run(id);

    return resultado.changes > 0;
  },
};
