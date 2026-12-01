import { getCloudflareContext } from "@opennextjs/cloudflare";

export function getDB(): any {
  try {
    const ctx = getCloudflareContext();
    return (ctx as any)?.env?.DB ?? null;
  } catch {
    return null;
  }
}

export async function initSchema(db: any): Promise<void> {
  if (!db) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS users (\n      id TEXT PRIMARY KEY,\n      email TEXT NOT NULL,\n      business_name TEXT,\n      created_at TEXT NOT NULL\n    )`,
    `CREATE TABLE IF NOT EXISTS leads (\n      id TEXT PRIMARY KEY,\n      user_id TEXT NOT NULL,\n      name TEXT NOT NULL,\n      niche TEXT NOT NULL,\n      country TEXT NOT NULL,\n      city TEXT NOT NULL,\n      emails TEXT NOT NULL,\n      website TEXT,\n      phone TEXT,\n      address TEXT,\n      rating REAL,\n      reviews INTEGER,\n      has_social INTEGER,\n      is_open INTEGER,\n      score INTEGER,\n      found_at TEXT NOT NULL,\n      sent INTEGER NOT NULL DEFAULT 0,\n      sent_at TEXT,\n      batch_id TEXT\n    )`,
    `CREATE INDEX IF NOT EXISTS idx_leads_user_city_niche ON leads(user_id, city, niche)`,
    `CREATE TABLE IF NOT EXISTS email_campaigns (\n      id TEXT PRIMARY KEY,\n      user_id TEXT NOT NULL,\n      subject TEXT,\n      body TEXT,\n      recipients INTEGER,\n      sent INTEGER,\n      failed INTEGER,\n      created_at TEXT NOT NULL\n    )`,
    `CREATE TABLE IF NOT EXISTS email_usage (\n      date TEXT PRIMARY KEY,\n      count INTEGER NOT NULL DEFAULT 0\n    )`,
  ];
  for (const sql of stmts) {
    await db.prepare(sql).run();
  }
}

export async function ensureSchema(): Promise<any> {
  const db = getDB();
  if (db) await initSchema(db);
  return db;
}
