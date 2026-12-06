"use server";

import { createHash, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { and, eq, sum } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { looksLikeSpam } from "@/lib/lead-validation";
import { hitRateLimit } from "@/lib/rate-limit";
import { formatCents, getPaymentProvider, parseAmountToCents } from "@/lib/payments";

export type PublicFormState = { status: "idle" | "ok" | "error"; message?: string; errors?: Record<string, string>; testMode?: boolean };

const str = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");

// The church comes from the request's own host, never from a form field.
async function context() {
  const h = await headers();
  const tenant = await getTenantByHost(h.get("host") ?? "");
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipKey = createHash("sha256").update(ip + (process.env.SESSION_SECRET ?? "")).digest("hex").slice(0, 32);
  return { tenant, ipKey };
}

function spam(fd: FormData) {
  return looksLikeSpam({ honeypot: str(fd, "company_url"), startedAt: Number(str(fd, "started_at")), interacted: str(fd, "interacted"), now: Date.now() });
}

const person = z.object({
  name: z.string().trim().min(1, "Enter your name").max(120),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")),
});

const issues = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0] ?? "form"), i.message]));

export async function registerForEvent(_prev: PublicFormState, fd: FormData): Promise<PublicFormState> {
  const { tenant, ipKey } = await context();
  if (!tenant) return { status: "error", message: "This site is not available." };
  if (spam(fd)) return { status: "ok", message: "You're registered." };
  if (await hitRateLimit(`reg:${tenant.id}:${ipKey}`, 10, 3600)) return { status: "error", message: "Too many attempts. Please try again later." };

  const parsed = person.extend({ quantity: z.coerce.number().int().min(1, "At least 1").max(10, "At most 10") }).safeParse({
    name: str(fd, "name"),
    email: str(fd, "email"),
    quantity: str(fd, "quantity") || "1",
  });
  if (!parsed.success) return { status: "error", message: "Please fix the highlighted fields.", errors: issues(parsed.error) };

  const db = await getDb();
  const [event] = await db
    .select()
    .from(schema.events)
    .where(and(eq(schema.events.tenantId, tenant.id), eq(schema.events.id, str(fd, "eventId").slice(0, 36))))
    .limit(1);
  if (!event || !event.registrationOpen || event.startsAt < new Date()) return { status: "error", message: "Registration is closed for this event." };

  if (event.capacity != null) {
    const [{ taken }] = await db
      .select({ taken: sum(schema.registrations.quantity) })
      .from(schema.registrations)
      .where(eq(schema.registrations.eventId, event.id));
    if (Number(taken ?? 0) + parsed.data.quantity > event.capacity) return { status: "error", message: "Sorry, there aren't enough spots left." };
  }

  let paymentId: string | null = null;
  let testMode = false;
  if (event.priceCents > 0) {
    const provider = getPaymentProvider();
    const amount = event.priceCents * parsed.data.quantity;
    const result = await provider.charge({
      tenantId: tenant.id,
      amountCents: amount,
      currency: "usd",
      description: `${event.title} x${parsed.data.quantity}`,
      payerName: parsed.data.name,
      payerEmail: parsed.data.email,
      frequency: "once",
      idempotencyKey: randomUUID(),
    });
    if (!result.ok) return { status: "error", message: result.error };
    const [p] = await db
      .insert(schema.payments)
      .values({ tenantId: tenant.id, kind: "ticket", amountCents: amount, eventId: event.id, payerName: parsed.data.name, payerEmail: parsed.data.email, provider: provider.name, providerRef: result.providerRef, status: "succeeded", testMode: result.testMode })
      .returning({ id: schema.payments.id });
    paymentId = p.id;
    testMode = result.testMode;
  }

  await db.insert(schema.registrations).values({ tenantId: tenant.id, eventId: event.id, name: parsed.data.name, email: parsed.data.email, quantity: parsed.data.quantity, paymentId });
  const paid = event.priceCents > 0 ? ` Total: ${formatCents(event.priceCents * parsed.data.quantity)}.` : "";
  return { status: "ok", message: `You're registered for ${event.title}.${paid}`, testMode };
}

export async function giveAction(_prev: PublicFormState, fd: FormData): Promise<PublicFormState> {
  const { tenant, ipKey } = await context();
  if (!tenant) return { status: "error", message: "This site is not available." };
  if (spam(fd)) return { status: "ok", message: "Thank you for your gift." };
  if (await hitRateLimit(`give:${tenant.id}:${ipKey}`, 10, 3600)) return { status: "error", message: "Too many attempts. Please try again later." };

  const parsed = person.safeParse({ name: str(fd, "name"), email: str(fd, "email") });
  const errors: Record<string, string> = parsed.success ? {} : issues(parsed.error);
  const amountCents = parseAmountToCents(str(fd, "amount"));
  if (!Number.isFinite(amountCents)) errors.amount = "Enter an amount like 25 or 25.50";
  const frequency = str(fd, "frequency") === "monthly" ? "monthly" : "once";
  const db = await getDb();
  const [fund] = await db
    .select()
    .from(schema.funds)
    .where(and(eq(schema.funds.tenantId, tenant.id), eq(schema.funds.id, str(fd, "fundId").slice(0, 36)), eq(schema.funds.active, true)))
    .limit(1);
  if (!fund) errors.fundId = "Choose a fund";
  if (!parsed.success || Object.keys(errors).length) return { status: "error", message: "Please fix the highlighted fields.", errors };

  const provider = getPaymentProvider();
  const result = await provider.charge({
    tenantId: tenant.id,
    amountCents,
    currency: "usd",
    description: `Gift to ${fund!.name}`,
    payerName: parsed.data.name,
    payerEmail: parsed.data.email,
    frequency,
    idempotencyKey: randomUUID(),
  });
  if (!result.ok) return { status: "error", message: result.error, errors: { amount: result.error } };
  await db.insert(schema.payments).values({
    tenantId: tenant.id,
    kind: "gift",
    amountCents,
    fundId: fund!.id,
    frequency,
    payerName: parsed.data.name,
    payerEmail: parsed.data.email,
    provider: provider.name,
    providerRef: result.providerRef,
    status: "succeeded",
    testMode: result.testMode,
  });
  return {
    status: "ok",
    message: `Thank you! Your ${frequency === "monthly" ? "monthly " : ""}gift of ${formatCents(amountCents)} to ${fund!.name} was received.`,
    testMode: result.testMode,
  };
}
