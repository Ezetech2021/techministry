"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { churchSignIn, churchSignOut } from "@/lib/church-auth";
import { adminContext, field, type AdminState } from "@/lib/church-admin";
import { blocksSchema, slugify } from "@/lib/blocks";
import { churchSettingsSchema } from "@/lib/church-settings";
import { themeIds } from "@/lib/themes";
import { zonedToUtc } from "@/lib/tz";
import { parseAmountToCents } from "@/lib/payments";
import { hitRateLimit } from "@/lib/rate-limit";

const issues = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0] ?? "form"), i.message]));
const uuid = (v: string) => (/^[0-9a-f-]{36}$/i.test(v) ? v : "00000000-0000-0000-0000-000000000000");
const reserved = new Set(["admin", "sermons", "events", "give", "api", "sites"]);

export async function churchSignInAction(_prev: AdminState, fd: FormData): Promise<AdminState> {
  const tenant = await getTenantByHost((await headers()).get("host") ?? "");
  if (!tenant) return { error: "This site is not available." };
  const email = field(fd, "email").toLowerCase();
  if (await hitRateLimit(`church-signin:${tenant.id}:${email}`, 8, 900)) return { error: "Too many attempts. Wait 15 minutes and try again." };
  if (!(await churchSignIn(tenant.id, email, field(fd, "password")))) return { error: "That email and password don't match." };
  return { redirectTo: "/admin" };
}

export async function churchSignOutAction() {
  await churchSignOut();
}

// ---------- Pages ----------
export async function createPageAction(_prev: AdminState, fd: FormData): Promise<AdminState> {
  const { tenant } = await adminContext();
  const title = field(fd, "title").slice(0, 80);
  const slug = slugify(field(fd, "slug") || title);
  if (!title) return { errors: { title: "Give the page a title" } };
  if (!slug || slug === "home" || reserved.has(slug)) return { errors: { slug: "Choose a different web address" } };
  const db = await getDb();
  const [dupe] = await db.select({ id: schema.pages.id }).from(schema.pages).where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.slug, slug))).limit(1);
  if (dupe) return { errors: { slug: "A page already uses that address" } };
  const [p] = await db
    .insert(schema.pages)
    .values({ tenantId: tenant.id, slug, title, published: false, blocks: [{ type: "text", heading: title, body: "" }] })
    .returning({ id: schema.pages.id });
  return { redirectTo: `/admin/pages/${p.id}` };
}

export async function savePageAction(_prev: AdminState, fd: FormData): Promise<AdminState> {
  const { tenant } = await adminContext();
  const id = uuid(field(fd, "id"));
  const db = await getDb();
  const [page] = await db.select().from(schema.pages).where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.id, id))).limit(1);
  if (!page) return { error: "Page not found." };

  let blocks;
  try {
    const parsed = blocksSchema.safeParse(JSON.parse(field(fd, "blocks") || "[]"));
    if (!parsed.success) return { error: `A section has a problem: ${parsed.error.issues[0]?.message ?? "invalid"}` };
    blocks = parsed.data;
  } catch {
    return { error: "Couldn't read the page sections." };
  }
  const title = field(fd, "title").slice(0, 80);
  if (!title) return { errors: { title: "Give the page a title" } };
  const isHome = page.slug === "home";
  const slug = isHome ? "home" : slugify(field(fd, "slug"));
  if (!isHome && (!slug || slug === "home" || reserved.has(slug))) return { errors: { slug: "Choose a different web address" } };
  if (!isHome) {
    const [dupe] = await db.select({ id: schema.pages.id }).from(schema.pages).where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.slug, slug), ne(schema.pages.id, id))).limit(1);
    if (dupe) return { errors: { slug: "A page already uses that address" } };
  }
  const inMenu = fd.get("inMenu") === "on";
  const order = Number.parseInt(field(fd, "navOrder"), 10);
  await db
    .update(schema.pages)
    .set({
      title,
      slug,
      blocks,
      published: isHome ? true : fd.get("published") === "on",
      navOrder: !isHome && inMenu ? (Number.isFinite(order) ? Math.min(Math.max(order, 0), 99) : 50) : null,
      updatedAt: new Date(),
    })
    .where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.id, id)));
  revalidatePath("/", "layout");
  return { saved: true };
}

export async function deletePageAction(fd: FormData) {
  const { tenant } = await adminContext();
  const db = await getDb();
  await db.delete(schema.pages).where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.id, uuid(field(fd, "id"))), ne(schema.pages.slug, "home")));
  
}

// ---------- Sermons ----------
const sermonSchema = z.object({
  title: z.string().min(1, "Enter a title").max(160),
  preachedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  speaker: z.string().max(100),
  series: z.string().max(100),
  scripture: z.string().max(100),
  videoUrl: z.union([z.literal(""), z.url("Enter a full link starting with https://")]),
  audioUrl: z.union([z.literal(""), z.url("Enter a full link starting with https://").refine((v) => v.startsWith("https://"), "Audio links must start with https://")]),
  notes: z.string().max(20000),
});

export async function saveSermonAction(_prev: AdminState, fd: FormData): Promise<AdminState> {
  const { tenant } = await adminContext();
  const parsed = sermonSchema.safeParse(Object.fromEntries(Object.keys(sermonSchema.shape).map((k) => [k, field(fd, k)])));
  if (!parsed.success) return { error: "Please fix the highlighted fields.", errors: issues(parsed.error) };
  const db = await getDb();
  const id = field(fd, "id");
  const base = slugify(`${parsed.data.title}`) || "sermon";
  if (id === "new") {
    let slug = `${base}-${parsed.data.preachedOn}`;
    const [dupe] = await db.select({ id: schema.sermons.id }).from(schema.sermons).where(and(eq(schema.sermons.tenantId, tenant.id), eq(schema.sermons.slug, slug))).limit(1);
    if (dupe) slug = `${slug}-${Date.now().toString(36)}`;
    await db.insert(schema.sermons).values({ tenantId: tenant.id, slug, ...parsed.data });
  } else {
    await db.update(schema.sermons).set(parsed.data).where(and(eq(schema.sermons.tenantId, tenant.id), eq(schema.sermons.id, uuid(id))));
  }
  revalidatePath("/", "layout");
  return { redirectTo: "/admin/sermons?saved=1" };
}

export async function deleteSermonAction(fd: FormData) {
  const { tenant } = await adminContext();
  const db = await getDb();
  await db.delete(schema.sermons).where(and(eq(schema.sermons.tenantId, tenant.id), eq(schema.sermons.id, uuid(field(fd, "id")))));
  
}

// ---------- Events ----------
export async function saveEventAction(_prev: AdminState, fd: FormData): Promise<AdminState> {
  const { tenant } = await adminContext();
  const tz = tenant.settings.timezone ?? "America/Chicago";
  const errors: Record<string, string> = {};
  const title = field(fd, "title").slice(0, 160);
  if (!title) errors.title = "Enter a title";
  const startsAt = zonedToUtc(field(fd, "startsAt"), tz);
  if (Number.isNaN(startsAt.getTime())) errors.startsAt = "Pick a start date and time";
  const endRaw = field(fd, "endsAt");
  const endsAt = endRaw ? zonedToUtc(endRaw, tz) : null;
  if (endsAt && (Number.isNaN(endsAt.getTime()) || endsAt <= startsAt)) errors.endsAt = "End must be after the start";
  const capRaw = field(fd, "capacity");
  const capacity = capRaw ? Number.parseInt(capRaw, 10) : null;
  if (capacity != null && (!Number.isInteger(capacity) || capacity < 1 || capacity > 100000)) errors.capacity = "Enter a whole number, or leave blank for no limit";
  const priceRaw = field(fd, "price");
  let priceCents = 0;
  if (priceRaw && priceRaw !== "0") {
    priceCents = parseAmountToCents(priceRaw);
    if (!Number.isFinite(priceCents) || priceCents < 100) errors.price = "Enter a price like 15 or 15.00 (at least $1), or 0 for free";
  }
  if (Object.keys(errors).length) return { error: "Please fix the highlighted fields.", errors };
  const values = {
    title,
    startsAt,
    endsAt,
    location: field(fd, "location").slice(0, 200),
    description: field(fd, "description").slice(0, 20000),
    capacity,
    priceCents,
    registrationOpen: fd.get("registrationOpen") === "on",
  };
  const db = await getDb();
  const id = field(fd, "id");
  if (id === "new") {
    let slug = `${slugify(title) || "event"}-${field(fd, "startsAt").slice(0, 10)}`;
    const [dupe] = await db.select({ id: schema.events.id }).from(schema.events).where(and(eq(schema.events.tenantId, tenant.id), eq(schema.events.slug, slug))).limit(1);
    if (dupe) slug = `${slug}-${Date.now().toString(36)}`;
    await db.insert(schema.events).values({ tenantId: tenant.id, slug, ...values });
  } else {
    await db.update(schema.events).set(values).where(and(eq(schema.events.tenantId, tenant.id), eq(schema.events.id, uuid(id))));
  }
  revalidatePath("/", "layout");
  return { redirectTo: "/admin/events?saved=1" };
}

export async function deleteEventAction(fd: FormData) {
  const { tenant } = await adminContext();
  const db = await getDb();
  await db.delete(schema.events).where(and(eq(schema.events.tenantId, tenant.id), eq(schema.events.id, uuid(field(fd, "id")))));
  
}

export async function toggleCheckInAction(fd: FormData) {
  const { tenant } = await adminContext();
  const db = await getDb();
  const id = uuid(field(fd, "id"));
  await db
    .update(schema.registrations)
    .set({ checkedIn: fd.get("checkedIn") === "1" })
    .where(and(eq(schema.registrations.tenantId, tenant.id), eq(schema.registrations.id, id)));
  revalidatePath(`/admin/events/${uuid(field(fd, "eventId"))}`);
}

// ---------- Giving ----------
export async function addFundAction(fd: FormData) {
  const { tenant } = await adminContext();
  const name = field(fd, "name").slice(0, 60);
  if (name) {
    const db = await getDb();
    await db.insert(schema.funds).values({ tenantId: tenant.id, name });
  }
  revalidatePath("/admin/giving");
}

export async function toggleFundAction(fd: FormData) {
  const { tenant } = await adminContext();
  const db = await getDb();
  await db
    .update(schema.funds)
    .set({ active: fd.get("active") === "1" })
    .where(and(eq(schema.funds.tenantId, tenant.id), eq(schema.funds.id, uuid(field(fd, "id")))));
  revalidatePath("/admin/giving");
}

// ---------- Settings ----------
export async function saveSettingsAction(_prev: AdminState, fd: FormData): Promise<AdminState> {
  const { tenant } = await adminContext();
  const name = field(fd, "name").slice(0, 100);
  const parsed = churchSettingsSchema.safeParse(Object.fromEntries(Object.keys(churchSettingsSchema.shape).map((k) => [k, field(fd, k)])));
  const errors: Record<string, string> = parsed.success ? {} : issues(parsed.error);
  if (!name) errors.name = "Enter your church's name";
  const theme = field(fd, "theme");
  if (!(themeIds as string[]).includes(theme)) errors.theme = "Pick a theme";
  if (!parsed.success || Object.keys(errors).length) return { error: "Please fix the highlighted fields.", errors };
  const db = await getDb();
  await db.update(schema.tenants).set({ name, theme, settings: parsed.data }).where(eq(schema.tenants.id, tenant.id));
  revalidatePath("/", "layout");
  return { saved: true };
}
