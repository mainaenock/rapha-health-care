import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function openLocalDatabase(filename, { demo }) {
  mkdirSync(dirname(filename), { recursive: true });
  const sqlite = new DatabaseSync(filename);
  sqlite.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY);
  `);

  function transaction(run) {
    sqlite.exec('BEGIN IMMEDIATE');
    try {
      const result = run();
      sqlite.exec('COMMIT');
      return result;
    } catch (error) {
      sqlite.exec('ROLLBACK');
      throw error;
    }
  }

  const migrations = new URL('../migrations/', import.meta.url);
  const hasMigration = sqlite.prepare('SELECT 1 FROM schema_migrations WHERE name = ?');
  const recordMigration = sqlite.prepare('INSERT INTO schema_migrations (name) VALUES (?)');
  transaction(() => {
    for (const name of readdirSync(migrations).filter((name) => name.endsWith('.sql')).sort()) {
      if (hasMigration.get(name)) continue;
      sqlite.exec(readFileSync(new URL(name, migrations), 'utf8'));
      recordMigration.run(name);
    }
    if (demo && !hasMigration.get('local-demo')) {
      sqlite.exec(readFileSync(new URL('../seed/demo.sql', import.meta.url), 'utf8'));
      recordMigration.run('local-demo');
    }
  });

  return {
    first: (sql, ...params) => sqlite.prepare(sql).get(...params) ?? null,
    all: (sql, ...params) => sqlite.prepare(sql).all(...params),
    run(sql, ...params) {
      const result = sqlite.prepare(sql).run(...params);
      return { last_row_id: Number(result.lastInsertRowid), changes: result.changes };
    },
    batch: (queries) => transaction(() => queries.map(([sql, ...params]) => sqlite.prepare(sql).run(...params))),
  };
}
