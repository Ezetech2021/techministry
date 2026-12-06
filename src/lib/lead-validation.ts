import { z } from "zod";

// Which forms exist and whether they are warm (a person wants to talk) or cold (a download or newsletter).
export const formKinds = {
  consultation: "warm",
  contact: "warm",
  "neighbor-reach": "warm",
  careers: "warm",
  guide: "cold",
  newsletter: "cold",
} as const;
export type FormKind = keyof typeof formKinds;

const text = (max: number) => z.string().trim().max(max).default("");
const phone = z
  .string()
  .trim()
  .max(40)
  .default("")
  .refine((v) => v === "" || /^[+()\-.\s\d]{7,}$/.test(v), "Enter a valid phone number");
const url = z
  .string()
  .trim()
  .max(300)
  .default("")
  .refine((v) => v === "" || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v), "Enter a valid web address");

const base = z.object({
  firstName: text(80),
  lastName: text(80),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")),
  phone,
  organization: text(160),
  orgType: text(40),
  website: url,
  message: text(4000),
  bestTime: text(80),
  position: text(120),
  resumeLink: url,
  attendance: text(40),
  guide: text(120),
});

const required = (fields: (keyof z.infer<typeof base>)[]) =>
  base.superRefine((v, ctx) => {
    for (const f of fields) if (!v[f]) ctx.addIssue({ code: "custom", path: [f], message: "This field is required" });
  });

export const leadSchemas: Record<FormKind, ReturnType<typeof required>> = {
  consultation: required(["firstName", "lastName", "phone", "organization", "orgType"]),
  contact: required(["firstName", "message"]),
  "neighbor-reach": required(["firstName", "lastName", "phone", "organization"]),
  careers: required(["firstName", "lastName", "position"]),
  guide: required(["firstName"]),
  newsletter: required([]),
};

export type SpamSignals = { honeypot: string; startedAt: number; interacted: string; now: number };

// Three cheap bot checks, the same ideas many form handlers use:
// a hidden field people never fill, a minimum time on the page, and proof of a real interaction.
export function looksLikeSpam(s: SpamSignals): string | null {
  if (s.honeypot.trim() !== "") return "honeypot";
  if (!Number.isFinite(s.startedAt)) return "no-timer";
  const elapsed = s.now - s.startedAt;
  if (elapsed < 3000) return "too-fast";
  if (elapsed > 24 * 3600 * 1000) return "stale";
  if (s.interacted !== "1") return "no-interaction";
  return null;
}

export type LeadInput = z.infer<typeof base>;

export function parseLead(kind: FormKind, data: Record<string, string>) {
  const res = leadSchemas[kind].safeParse(data);
  if (res.success) return { ok: true as const, value: res.data };
  const errors: Record<string, string> = {};
  for (const issue of res.error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return { ok: false as const, errors };
}
