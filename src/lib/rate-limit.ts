import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "@/db";

// Fixed-window limiter stored in Postgres, so it works across server instances.
export async function hitRateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const db = await getDb();
  const rows = await db.execute<{ count: number }>(sql`
    INSERT INTO rate_limits (key, window_start, count) VALUES (${key}, now(), 1)
    ON CONFLICT (key) DO UPDATE SET
      count = CASE WHEN rate_limits.window_start < now() - make_interval(secs => ${windowSeconds}) THEN 1 ELSE rate_limits.count + 1 END,
      window_start = CASE WHEN rate_limits.window_start < now() - make_interval(secs => ${windowSeconds}) THEN now() ELSE rate_limits.window_start END
    RETURNING count`);
  const list = (Array.isArray(rows) ? rows : (rows as { rows: { count: number }[] }).rows) as { count: number }[];
  return Number(list[0]?.count ?? 0) > limit;
}
