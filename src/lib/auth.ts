import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, gt } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { verifyPassword } from "./password";

const COOKIE = "tm_session";
const MAX_AGE_DAYS = 14;
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

export async function signIn(email: string, password: string): Promise<boolean> {
  const db = await getDb();
  const [user] = await db
    .select()
    .from(schema.staffUsers)
    .where(eq(schema.staffUsers.email, email.trim().toLowerCase()))
    .limit(1);
  if (!user || !(await verifyPassword(password, user.passwordHash))) return false;
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + MAX_AGE_DAYS * 864e5);
  await db.insert(schema.sessions).values({ id: hashToken(token), userId: user.id, expiresAt });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
  return true;
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    const db = await getDb();
    await db.delete(schema.sessions).where(eq(schema.sessions.id, hashToken(token)));
  }
  jar.delete(COOKIE);
}

export async function currentStaff() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const db = await getDb();
  const [row] = await db
    .select({ id: schema.staffUsers.id, email: schema.staffUsers.email, name: schema.staffUsers.name })
    .from(schema.sessions)
    .innerJoin(schema.staffUsers, eq(schema.sessions.userId, schema.staffUsers.id))
    .where(and(eq(schema.sessions.id, hashToken(token)), gt(schema.sessions.expiresAt, new Date())))
    .limit(1);
  return row ?? null;
}

export async function requireStaff() {
  const user = await currentStaff();
  if (!user) redirect("/admin/sign-in");
  return user;
}
