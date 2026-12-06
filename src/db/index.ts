import "server-only";
import { sql } from "drizzle-orm";
import type { PgDatabase } from "drizzle-orm/pg-core";
import * as schema from "./schema";
import { ddl } from "./ddl";
import { hashPassword } from "@/lib/password";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DB = PgDatabase<any, typeof schema>;

const g = globalThis as unknown as { __tmDb?: Promise<DB> };

async function connect(): Promise<DB> {
  const url = process.env.DATABASE_URL;
  let db: DB;
  if (url) {
    const { default: postgres } = await import("postgres");
    const { drizzle } = await import("drizzle-orm/postgres-js");
    db = drizzle(postgres(url, { max: 5, prepare: false }) /* prepare:false works with poolers like Neon and PgBouncer */, { schema }) as unknown as DB;
    for (const stmt of ddl.split(";").map((s) => s.trim()).filter(Boolean)) await db.execute(sql.raw(stmt));
  } else {
    // Local development: an embedded Postgres stored in .data/pglite. No setup needed.
    const { PGlite } = await import("@electric-sql/pglite");
    const { drizzle } = await import("drizzle-orm/pglite");
    // On Vercel without DATABASE_URL only /tmp is writable, so data there is temporary (demo only).
    const dir = process.env.PGLITE_DIR ?? (process.env.VERCEL ? "/tmp/pglite" : ".data/pglite");
    const { mkdirSync } = await import("node:fs");
    mkdirSync(dir, { recursive: true });
    const client = new PGlite(dir);
    await client.exec(ddl);
    db = drizzle(client, { schema }) as unknown as DB;
  }
  await seedFirstStaffUser(db);
  return db;
}

async function seedFirstStaffUser(db: DB) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const existing = await db.select({ id: schema.staffUsers.id }).from(schema.staffUsers).limit(1);
  if (existing.length) return;
  await db.insert(schema.staffUsers).values({ email, name: "Admin", passwordHash: await hashPassword(password) });
}

export function getDb(): Promise<DB> {
  g.__tmDb ??= connect().catch((err) => {
    g.__tmDb = undefined; // retry on the next request instead of caching the failure
    throw err;
  });
  return g.__tmDb;
}

export { schema };
