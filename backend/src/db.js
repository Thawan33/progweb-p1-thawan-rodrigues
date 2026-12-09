
import { DatabaseSync } from 'node:sqlite';

const arquivo = process.env.DB_FILE ?? 'banco.db';

export const db = new DatabaseSync(arquivo);

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS disciplinas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    professor TEXT,
    periodo TEXT NOT NULL,
    UNIQUE (nome, periodo)
  );

  CREATE TABLE IF NOT EXISTS atividades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    tipo TEXT NOT NULL CHECK (
      tipo IN ('TRABALHO', 'PROVA', 'SEMINARIO')
    ),
    data_prazo TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDENTE',
    disciplina_id INTEGER NOT NULL,
    FOREIGN KEY (disciplina_id)
      REFERENCES disciplinas(id)
  );
`);

// Insere dados fictícios somente quando o banco estiver vazio.
const quantidadeDisciplinas = db.prepare(
  'SELECT COUNT(*) AS total FROM disciplinas'
).get().total;

if (quantidadeDisciplinas === 0) {
  const inserirDisciplina = db.prepare(`
    INSERT INTO disciplinas (nome, professor, periodo)
    VALUES (?, ?, ?)
  `);

  const inserirAtividade = db.prepare(`
    INSERT INTO atividades
      (titulo, tipo, data_prazo, status, disciplina_id)
    VALUES (?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN');

  try {
    const bancoDados = inserirDisciplina.run(
      'Banco de Dados',
      'Professor Exemplo',
      '2026.2'
    );

    const engenhariaSoftware = inserirDisciplina.run(
      'Engenharia de Software',
      'Professora Exemplo',
      '2026.2'
    );

    inserirAtividade.run(
      'Projeto de Banco de Dados',
      'TRABALHO',
      '2026-12-20',
      'PENDENTE',
      Number(bancoDados.lastInsertRowid)
    );

    inserirAtividade.run(
      'Avaliação de SQL',
      'PROVA',
      '2026-12-22',
      'PENDENTE',
      Number(bancoDados.lastInsertRowid)
    );

    inserirAtividade.run(
      'Documentação do Projeto',
      'TRABALHO',
      '2026-12-23',
      'PENDENTE',
      Number(engenhariaSoftware.lastInsertRowid)
    );

    db.exec('COMMIT');
    console.log('Dados fictícios iniciais inseridos.');
  } catch (erro) {
    db.exec('ROLLBACK');
    throw erro;
  }
}
