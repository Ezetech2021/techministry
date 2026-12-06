"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { requireStaff, signIn, signOut } from "@/lib/auth";
import { hitRateLimit } from "@/lib/rate-limit";
import { leadStatuses } from "./statuses";


export async function signInAction(_prev: { error?: string }, fd: FormData): Promise<{ error?: string }> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (await hitRateLimit(`signin:${email}`, 10, 900)) return { error: "Too many attempts. Try again in 15 minutes." };
  if (!email || !password || !(await signIn(email, password))) return { error: "Email or password is incorrect." };
  redirect("/admin");
}

export async function signOutAction() {
  await signOut();
  redirect("/admin/sign-in");
}

export async function updateLeadAction(fd: FormData) {
  await requireStaff();
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  const notes = String(fd.get("notes") ?? "").slice(0, 10000);
  if (!/^[0-9a-f-]{36}$/i.test(id) || !(leadStatuses as readonly string[]).includes(status)) return;
  const db = await getDb();
  await db.update(schema.leads).set({ status, notes }).where(eq(schema.leads.id, id));
  revalidatePath("/admin");
  revalidatePath(`/admin/leads/${id}`);
}
