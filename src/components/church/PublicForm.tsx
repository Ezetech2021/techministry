"use client";

import { startTransition, useActionState, useEffect, useState, type ReactNode } from "react";
import type { PublicFormState } from "@/app/sites/[host]/(public)/actions";

type Action = (prev: PublicFormState, fd: FormData) => Promise<PublicFormState>;

// Shared wrapper for church-site forms: spam signals, inline errors, and a test-mode notice.
export function PublicForm({ action, submitLabel, children }: { action: Action; submitLabel: string; children: (errors: Record<string, string>) => ReactNode }) {
  const [state, run, pending] = useActionState(action, { status: "idle" });
  const [startedAt, setStartedAt] = useState("");
  const [interacted, setInteracted] = useState("");
  useEffect(() => setStartedAt(String(Date.now())), []);

  if (state.status === "ok") {
    return (
      <div className="ch-alert ok" role="status">
        <p>{state.message}</p>
        {state.testMode && <p className="ch-meta">Test mode: no money was charged. Online payments go live once a payment provider is connected.</p>}
      </div>
    );
  }
  return (
    <form
      className="ch-form"
      onPointerDown={() => setInteracted("1")}
      onKeyDown={() => setInteracted("1")}
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => run(fd));
      }}
    >
      <input type="hidden" name="started_at" value={startedAt} />
      <input type="hidden" name="interacted" value={interacted} />
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_url" tabIndex={-1} autoComplete="off" /></label></div>
      {state.status === "error" && state.message && <div className="ch-alert err" role="alert">{state.message}</div>}
      {children(state.errors ?? {})}
      <button className="ch-btn" disabled={pending}>{pending ? "Working…" : submitLabel}</button>
    </form>
  );
}

export function Field({ name, label, error, ...rest }: { name: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="ch-field">
      <label htmlFor={`pf-${name}`}>{label}</label>
      <input id={`pf-${name}`} name={name} aria-invalid={error ? true : undefined} {...rest} />
      {error && <div className="ch-error">{error}</div>}
    </div>
  );
}
