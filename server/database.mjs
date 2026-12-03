import { mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

export function openDatabase(filename) {
  if (filename !== ":memory:") mkdirSync(dirname(filename), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(filename, { enableForeignKeyConstraints: true });
  try {
    db.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;");
    db.exec("BEGIN IMMEDIATE;");
    const { user_version } = db.prepare("PRAGMA user_version").get();
    if (user_version > 2) throw new Error("Unsupported Lingora database schema version.");
    if (user_version === 0) {
      db.exec(readFileSync(new URL("./migrations/001-initial.sql", import.meta.url), "utf8"));
      db.exec("PRAGMA user_version = 1;");
    }
    if (user_version < 2) {
      db.exec(readFileSync(new URL("./migrations/002-google-oauth.sql", import.meta.url), "utf8"));
      db.exec("PRAGMA user_version = 2;");
    }
    db.exec("COMMIT;");
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

export function transaction(db, operation) {
  db.exec("BEGIN IMMEDIATE;");
  try {
    const result = operation();
    db.exec("COMMIT;");
    return result;
  } catch (error) {
    db.exec("ROLLBACK;");
    throw error;
  }
}
