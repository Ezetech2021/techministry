import "server-only";
import { cache } from "react";
import { sql } from "drizzle-orm";
import type { PgDatabase } from "drizzle-orm/pg-core";
import * as schema from "./schema";
import { ddl } from "./ddl";
import { hashPassword } from "@/lib/password";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DB = PgDatabase<any, typeof schema>;

// Cloudflare Workers can't share a database socket between requests, so there each request
// opens its own connection (through Hyperdrive when it's configured). Node keeps one pool.
const onWorkers = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";

const g = globalThis as unknown as { __tmDb?: Promise<DB>; __tmReady?: Promise<void> };

async function workerUrl(): Promise<string | undefined> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const env = (await getCloudflareContext({ async: true })).env as { HYPERDRIVE?: { connectionString: string } };
    if (env.HYPERDRIVE?.connectionString) return env.HYPERDRIVE.connectionString;
  } catch {
    /* not running under OpenNext */
  }
  return process.env.DATABASE_URL;
}

async function postgresDb(url: string, max: number): Promise<DB> {
  const { default: postgres } = await import("postgres");
  const { drizzle } = await import("drizzle-orm/postgres-js");
  // prepare:false works with poolers like Neon, PgBouncer and Hyperdrive.
  return drizzle(postgres(url, { max, prepare: false, fetch_types: false }), { schema }) as unknown as DB;
}

// Tables are created on first use (CREATE ... IF NOT EXISTS), once per server instance.
async function prepare(db: DB, runDdl: (db: DB) => Promise<void>) {
  g.__tmReady ??= (async () => {
    await runDdl(db);
    await seedFirstStaffUser(db);
  })().catch((err) => {
    g.__tmReady = undefined;
    throw err;
  });
  await g.__tmReady;
}

const execDdl = async (db: DB) => {
  for (const stmt of ddl.split(";").map((s) => s.trim()).filter(Boolean)) await db.execute(sql.raw(stmt));
};

async function connectNode(): Promise<DB> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const db = await postgresDb(url, 5);
    await prepare(db, execDdl);
    return db;
  }
  // Local development: an embedded Postgres stored in .data/pglite. No setup needed.
  const pglite = "@electric-sql/pglite";
  const { PGlite } = await import(/* webpackIgnore: true */ pglite);
  const { drizzle } = await import("drizzle-orm/pglite");
  const dir = process.env.PGLITE_DIR ?? ".data/pglite";
  const { mkdirSync } = await import("node:fs");
  mkdirSync(dir, { recursive: true });
  const client = new PGlite(dir);
  const db = drizzle(client, { schema }) as unknown as DB;
  await prepare(db, async () => void (await client.exec(ddl)));
  return db;
}

const workerDb = cache(async (): Promise<DB> => {
  const url = await workerUrl();
  if (!url) throw new Error("DATABASE_URL (or a HYPERDRIVE binding) is required on Cloudflare");
  const db = await postgresDb(url, 1);
  await prepare(db, execDdl);
  return db;
});

async function seedFirstStaffUser(db: DB) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const existing = await db.select({ id: schema.staffUsers.id }).from(schema.staffUsers).limit(1);
  if (existing.length) return;
  await db.insert(schema.staffUsers).values({ email, name: "Admin", passwordHash: await hashPassword(password) });
}

export function getDb(): Promise<DB> {
  if (onWorkers) return workerDb();
  g.__tmDb ??= connectNode().catch((err) => {
    g.__tmDb = undefined; // retry on the next request instead of caching the failure
    throw err;
  });
  return g.__tmDb;
}

export { schema };
