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
