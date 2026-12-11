"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { startTransition, useActionState, useEffect, useState, type FormEvent } from "react";
import { submitLead, type LeadState } from "@/lib/leads";
import { orgTypes, plans } from "@/config/site";
import type { FormKind } from "@/lib/lead-validation";

type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "textarea" | "select";
  required?: boolean;
  options?: readonly string[];
  autoComplete?: string;
  half?: boolean;
};

const F = {
  firstName: { name: "firstName", label: "First name", required: true, autoComplete: "given-name", half: true },
  lastName: { name: "lastName", label: "Last name", required: true, autoComplete: "family-name", half: true },
  email: { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
  phone: { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
  organization: { name: "organization", label: "Church or organization", required: true, autoComplete: "organization", half: true },
  orgType: { name: "orgType", label: "Organization type", type: "select", required: true, options: orgTypes, half: true },
  website: { name: "website", label: "Current website (if any)", type: "url", half: true },
  bestTime: { name: "bestTime", label: "Best time to call", type: "select", options: ["Morning", "Afternoon", "Evening", "Any time"], half: true },
  message: { name: "message", label: "How can we help?", type: "textarea" },
} satisfies Record<string, FieldDef>;

const presets: Record<FormKind, FieldDef[]> = {
  consultation: [F.firstName, F.lastName, F.email, F.phone, F.organization, F.orgType, F.website, F.bestTime, { ...F.message, label: "Tell us about your goals" }],
  contact: [F.firstName, { ...F.lastName, required: false }, F.email, { ...F.phone, required: false }, { ...F.message, required: true }],
  "neighbor-reach": [F.firstName, F.lastName, F.email, F.phone, F.organization, { name: "attendance", label: "Average weekly attendance", type: "select", options: ["Under 100", "100–249", "250–499", "500+"], half: true }, F.website, { ...F.message, label: "Anything we should know?" }],
  careers: [F.firstName, F.lastName, F.email, { ...F.phone, required: false }, { name: "position", label: "Position", required: true, half: true }, { name: "resumeLink", label: "Link to your resume or portfolio", type: "url", half: true }, { ...F.message, label: "Why this role?" }],
  guide: [{ ...F.firstName, half: false }, { ...F.email, half: false }, { ...F.organization, required: false, half: false }],
  newsletter: [{ ...F.email, half: false }],
};

const submitLabels: Record<FormKind, string> = {
  consultation: "Request my consultation",
  contact: "Send message",
  "neighbor-reach": "Check my church's fit",
  careers: "Send application",
  guide: "Get the guide",
  newsletter: "Subscribe",
};

const initial: LeadState = { status: "idle" };

export function LeadForm({ kind, inline = false, hidden = {} }: { kind: FormKind; inline?: boolean; hidden?: Record<string, string> }) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [startedAt, setStartedAt] = useState("");
  const [interacted, setInteracted] = useState("");

  useEffect(() => setStartedAt(String(Date.now())), []);
  useEffect(() => {
    if (state.redirectTo) router.push(state.redirectTo);
  }, [state.redirectTo, router]);

  const plan = plans.find((p) => p.id === params.get("plan"));
  const prefill: Record<string, string> = { email: (params.get("email") ?? "").slice(0, 300) };
  const fields = presets[kind];
  const err = state.errors ?? {};

  if (state.status === "ok" && !state.redirectTo) {
    return (
      <div className="alert ok" role="status">
        {state.message}
        {state.link && <> <Link href={state.link.href}>{state.link.label}</Link></>}
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => keepValues(e, action)}
      className={inline ? "inline-form" : "form"}
      onPointerDown={() => setInteracted("1")}
      onKeyDown={() => setInteracted("1")}
      onTouchStart={() => setInteracted("1")}
    >
      <input type="hidden" name="form" value={kind} />
      <input type="hidden" name="started_at" value={startedAt} />
      <input type="hidden" name="interacted" value={interacted} />
      <input type="hidden" name="source_path" value={pathname} />
      {plan && <input type="hidden" name="guide" value={`Interested in ${plan.name}`} />}
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div className="hp" aria-hidden="true">
        <label>Leave this field empty<input type="text" name="company_url" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {plan && !inline && <p className="form-note">Plan selected: <strong>{plan.name}</strong></p>}
      {state.status === "error" && state.message && <div className="alert err" role="alert">{state.message}</div>}

      {inline ? (
        fields.map((f) => <Field key={f.name} f={f} error={err[f.name]} initial={prefill[f.name]} />)
      ) : (
        <Rows fields={fields} err={err} prefill={prefill} />
      )}

      <div>
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "Sending…" : submitLabels[kind]}
        </button>
      </div>
      {!inline && <p className="form-note">We only use your details to reply to you. See our <Link href="/privacy">privacy policy</Link>.</p>}
    </form>
  );
}

// Submitting through onSubmit (instead of the form action prop) stops React from clearing
// every field when the server returns validation errors.
function keepValues(e: FormEvent<HTMLFormElement>, action: (fd: FormData) => void) {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  startTransition(() => action(fd));
}

function Rows({ fields, err, prefill }: { fields: FieldDef[]; err: Record<string, string>; prefill: Record<string, string> }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    const next = fields[i + 1];
    if (f.half && next?.half) {
      out.push(
        <div className="form-row" key={f.name}>
          <Field f={f} error={err[f.name]} initial={prefill[f.name]} />
          <Field f={next} error={err[next.name]} initial={prefill[next.name]} />
        </div>,
      );
      i++;
    } else out.push(<Field key={f.name} f={f} error={err[f.name]} initial={prefill[f.name]} />);
  }
  return <>{out}</>;
}

function Field({ f, error, initial }: { f: FieldDef; error?: string; initial?: string }) {
  const id = `f-${f.name}`;
  const common = {
    id,
    name: f.name,
    required: f.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
  } as const;
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}{f.required ? " *" : ""}</label>
      {f.type === "textarea" ? (
        <textarea {...common} maxLength={4000} />
      ) : f.type === "select" ? (
        <select {...common} defaultValue="">
          <option value="" disabled>Choose one</option>
          {f.options!.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input {...common} type={f.type ?? "text"} autoComplete={f.autoComplete} maxLength={300} defaultValue={initial || undefined} />
      )}
      {error && <div className="error" id={`${id}-err`}>{error}</div>}
    </div>
  );
}
