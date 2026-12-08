import { db } from '../db.js';

export const clienteModel = {
  listar() {
    return db.prepare('SELECT * FROM clientes ORDER BY id').all();
  },

  buscarPorId(id) {
    return db.prepare(
      'SELECT * FROM clientes WHERE id = ?'
    ).get(id) ?? null;
  },

  existeCpf(cpf) {
    return db.prepare(
      'SELECT 1 FROM clientes WHERE cpf = ?'
    ).get(cpf) !== undefined;
  },

  inserir({ nome, cpf, email }) {
    const resultado = db.prepare(`
      INSERT INTO clientes (nome, cpf, email)
      VALUES (?, ?, ?)
    `).run(nome, cpf, email ?? null);

    return this.buscarPorId(Number(resultado.lastInsertRowid));
  },

  atualizar(id, dados) {
    const atual = this.buscarPorId(id);
    if (!atual) return null;

    const novo = { ...atual, ...dados };

    db.prepare(`
      UPDATE clientes
      SET nome = ?, cpf = ?, email = ?
      WHERE id = ?
    `).run(novo.nome, novo.cpf, novo.email ?? null, id);

    return this.buscarPorId(id);
  },

  remover(id) {
    const resultado = db.prepare(
      'DELETE FROM clientes WHERE id = ?'
    ).run(id);

    return resultado.changes > 0;
  },
};
