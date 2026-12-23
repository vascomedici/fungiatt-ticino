// Il database della classifica sul proprio computer: le poche funzioni di Cloudflare D1 che servono, sopra SQLite di Node (dalla versione 22.13).
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

export function d1Locale(file = ':memory:') {
  const db = new DatabaseSync(file);
  db.exec(readFileSync(new URL('../server/schema.sql', import.meta.url), 'utf8'));
  const frase = (sql, valori = []) => ({
    bind: (...v) => frase(sql, v),
    first: async () => db.prepare(sql).get(...valori) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...valori) }),
    run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...valori).changes) } }),
  });
  const batch = async frasi => {
    db.exec('BEGIN');
    try { const esiti = []; for (const f of frasi) esiti.push(await f.run()); db.exec('COMMIT'); return esiti; } catch (e) { db.exec('ROLLBACK'); throw e; }
  };
  return { prepare: frase, batch, chiudi: () => db.close() };
}
