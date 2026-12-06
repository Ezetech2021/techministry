"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { requireStaff } from "@/lib/auth";
import { createChurch } from "@/lib/church-seed";
import { plans } from "@/config/site";
import { themeIds } from "@/lib/themes";
import { slugify } from "@/lib/blocks";
import { parseHostList } from "@/lib/tenant";

export type ChurchCreateState = { error?: string; errors?: Record<string, string>; created?: { name: string; url: string; email: string; password: string } };

const reservedSlugs = new Set(["www", "admin", "api", "app", "mail", "support", "help", "billing", "status"]);
const tenantBase = () => (process.env.TENANT_BASE_DOMAIN ?? "techministry.app").toLowerCase();
const siteUrl = (slug: string) => {
  const base = tenantBase();
  const local = base === "localhost" || base.endsWith(".localhost");
  return `${local ? "http" : "https"}://${slug}.${base}${local ? ":3000" : ""}`;
};

const createSchema = z.object({
  name: z.string().trim().min(2, "Enter the church's name").max(100),
  slug: z.string().regex(/^[a-z0-9](?:[a-z0-9-]{0,40}[a-z0-9])?$/, "Use lowercase letters, numbers and dashes").refine((s) => !reservedSlugs.has(s), "That address is reserved"),
  planId: z.string().refine((p) => plans.some((x) => x.id === p), "Pick a plan"),
  theme: z.string().refine((t) => (themeIds as string[]).includes(t), "Pick a theme"),
  ownerEmail: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
});

export async function createChurchAction(_prev: ChurchCreateState, fd: FormData): Promise<ChurchCreateState> {
  await requireStaff();
  const get = (k: string) => String(fd.get(k) ?? "");
  const parsed = createSchema.safeParse({ name: get("name"), slug: slugify(get("slug") || get("name")).slice(0, 42), planId: get("planId"), theme: get("theme"), ownerEmail: get("ownerEmail") });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", errors: Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])) };
  const db = await getDb();
  const [dupe] = await db.select({ id: schema.tenants.id }).from(schema.tenants).where(eq(schema.tenants.slug, parsed.data.slug)).limit(1);
  if (dupe) return { error: "Please fix the highlighted fields.", errors: { slug: "Another church already uses that address" } };
  const password = randomBytes(12).toString("base64url");
  await createChurch({ ...parsed.data, ownerPassword: password });
  revalidatePath("/admin/churches");
  return { created: { name: parsed.data.name, url: siteUrl(parsed.data.slug), email: parsed.data.ownerEmail, password } };
}

export async function setChurchStatusAction(fd: FormData) {
  await requireStaff();
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id) || !["setup", "live", "paused"].includes(status)) return;
  const db = await getDb();
  await db.update(schema.tenants).set({ status }).where(eq(schema.tenants.id, id));
  revalidatePath("/admin/churches");
}

const hostRe = /^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

export async function addDomainAction(_prev: { error?: string; ok?: string }, fd: FormData): Promise<{ error?: string; ok?: string }> {
  await requireStaff();
  const id = String(fd.get("id") ?? "");
  const host = String(fd.get("host") ?? "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { error: "Unknown church." };
  if (!hostRe.test(host)) return { error: "Enter a domain like gracechurch.org" };
  const base = tenantBase();
  const marketing = parseHostList(process.env.MARKETING_HOSTS ?? "localhost:3000").map((h) => h.replace(/:\d+$/, ""));
  if (host === base || host.endsWith(`.${base}`) || marketing.includes(host)) return { error: "That domain belongs to TechMinistry." };
  const db = await getDb();
  const [taken] = await db.select().from(schema.domains).where(eq(schema.domains.host, host)).limit(1);
  if (taken) return { error: taken.tenantId === id ? "That domain is already connected." : "Another church already uses that domain." };
  const rows = [{ host, tenantId: id }];
  if (host.split(".").length === 2) rows.push({ host: `www.${host}`, tenantId: id });
  await db.insert(schema.domains).values(rows).onConflictDoNothing();
  revalidatePath("/admin/churches");
  return { ok: `Added ${rows.map((r) => r.host).join(" and ")}.` };
}

export async function removeDomainAction(fd: FormData) {
  await requireStaff();
  const db = await getDb();
  await db.delete(schema.domains).where(eq(schema.domains.host, String(fd.get("host") ?? "")));
  revalidatePath("/admin/churches");
}
