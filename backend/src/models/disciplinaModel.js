import { db } from '../db.js';

export const disciplinaModel = {
  listar() {
    return db.prepare(
      'SELECT * FROM disciplinas ORDER BY id'
    ).all();
  },

  buscarPorId(id) {
    return db.prepare(
      'SELECT * FROM disciplinas WHERE id = ?'
    ).get(id) ?? null;
  },

  existeNomeNoPeriodo(nome, periodo, ignorarId = null) {
    if (ignorarId === null) {
      return db.prepare(
        'SELECT 1 FROM disciplinas WHERE nome = ? AND periodo = ?'
      ).get(nome, periodo) !== undefined;
    }

    return db.prepare(
      'SELECT 1 FROM disciplinas WHERE nome = ? AND periodo = ? AND id <> ?'
    ).get(nome, periodo, ignorarId) !== undefined;
  },

  inserir({ nome, professor, periodo }) {
    const resultado = db.prepare(`
      INSERT INTO disciplinas (nome, professor, periodo)
      VALUES (?, ?, ?)
    `).run(nome, professor ?? null, periodo);

    return this.buscarPorId(Number(resultado.lastInsertRowid));
  },

  atualizar(id, dados) {
    const atual = this.buscarPorId(id);
    if (!atual) return null;

    const nova = { ...atual, ...dados, id };

    db.prepare(`
      UPDATE disciplinas
      SET nome = ?, professor = ?, periodo = ?
      WHERE id = ?
    `).run(nova.nome, nova.professor ?? null, nova.periodo, id);

    return this.buscarPorId(id);
  },

  remover(id) {
    const resultado = db.prepare(
      'DELETE FROM disciplinas WHERE id = ?'
    ).run(id);

    return resultado.changes > 0;
  },
};
