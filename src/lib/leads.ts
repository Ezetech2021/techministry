"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getDb, schema } from "@/db";
import { formKinds, looksLikeSpam, parseLead, type FormKind } from "./lead-validation";
import { hitRateLimit } from "./rate-limit";

export type LeadState = {
  status: "idle" | "ok" | "error";
  message?: string;
  errors?: Record<string, string>;
  redirectTo?: string;
  link?: { href: string; label: string };
};

const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" ? v : "";
};

export async function submitLead(_prev: LeadState, fd: FormData): Promise<LeadState> {
  const kind = str(fd, "form") as FormKind;
  if (!(kind in formKinds)) return { status: "error", message: "Unknown form." };

  const spam = looksLikeSpam({
    honeypot: str(fd, "company_url"),
    startedAt: Number(str(fd, "started_at")),
    interacted: str(fd, "interacted"),
    now: Date.now(),
  });
  // Bots get a normal-looking success so they don't retry, but nothing is saved as a lead.
  if (spam) return { status: "ok", message: "Thanks! We'll be in touch soon." };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipKey = createHash("sha256").update(ip + (process.env.SESSION_SECRET ?? "")).digest("hex").slice(0, 32);
  if (await hitRateLimit(`lead:${ipKey}`, 8, 3600)) {
    return { status: "error", message: "Too many submissions from your connection. Please try again later." };
  }

  const fields = [
    "firstName", "lastName", "email", "phone", "organization", "orgType", "website", "message",
    "bestTime", "position", "resumeLink", "attendance", "guide",
  ];
  const data = Object.fromEntries(fields.map((f) => [f, str(fd, f)]));
  const parsed = parseLead(kind, data);
  if (!parsed.ok) return { status: "error", message: "Please fix the highlighted fields.", errors: parsed.errors };

  const v = parsed.value;
  const extra: Record<string, string> = {};
  for (const k of ["bestTime", "position", "resumeLink", "attendance", "guide"] as const) if (v[k]) extra[k] = v[k];

  const db = await getDb();
  const [lead] = await db
    .insert(schema.leads)
    .values({
      form: kind,
      temperature: formKinds[kind],
      firstName: v.firstName,
      lastName: v.lastName,
      email: v.email,
      phone: v.phone,
      organization: v.organization,
      orgType: v.orgType,
      website: v.website,
      message: v.message,
      extra,
      sourcePath: str(fd, "source_path").slice(0, 200),
    })
    .returning({ id: schema.leads.id });

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    // Best effort: a slow or failing webhook never blocks the visitor.
    fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: lead.id, form: kind, ...v, extra }),
      signal: AbortSignal.timeout(4000),
    }).catch(() => {});
  }

  if (formKinds[kind] === "warm") return { status: "ok", redirectTo: `/thank-you?form=${kind}` };
  if (kind === "guide") {
    // Email delivery arrives with the email provider. Until then the guide opens right away.
    return { status: "ok", message: "Thanks! Your guide is ready.", link: { href: "/guides/church-website-checklist", label: "Open the guide" } };
  }
  return { status: "ok", message: "You're subscribed. Thank you!" };
}
