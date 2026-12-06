import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, gt } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { verifyPassword } from "./password";

// Church editors sign in on their own church's domain. The cookie is host-only, and every
// lookup checks that the user belongs to the church being edited.
const COOKIE = "tm_church";
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

export async function churchSignIn(tenantId: string, email: string, password: string) {
  const db = await getDb();
  const [u] = await db
    .select()
    .from(schema.churchUsers)
    .where(and(eq(schema.churchUsers.tenantId, tenantId), eq(schema.churchUsers.email, email.trim().toLowerCase())))
    .limit(1);
  if (!u || !(await verifyPassword(password, u.passwordHash))) return false;
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + 14 * 864e5);
  await db.insert(schema.churchSessions).values({ id: hashToken(token), userId: u.id, expiresAt });
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires: expiresAt });
  return true;
}

export async function churchSignOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    const db = await getDb();
    await db.delete(schema.churchSessions).where(eq(schema.churchSessions.id, hashToken(token)));
  }
  jar.delete(COOKIE);
}

export async function currentChurchUser(tenantId: string) {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const db = await getDb();
  const [row] = await db
    .select({ id: schema.churchUsers.id, email: schema.churchUsers.email, name: schema.churchUsers.name, role: schema.churchUsers.role, tenantId: schema.churchUsers.tenantId })
    .from(schema.churchSessions)
    .innerJoin(schema.churchUsers, eq(schema.churchSessions.userId, schema.churchUsers.id))
    .where(and(eq(schema.churchSessions.id, hashToken(token)), gt(schema.churchSessions.expiresAt, new Date())))
    .limit(1);
  if (!row || row.tenantId !== tenantId) return null;
  return row;
}

export async function requireChurchUser(tenantId: string) {
  const u = await currentChurchUser(tenantId);
  if (!u) redirect("/admin/sign-in");
  return u;
}
