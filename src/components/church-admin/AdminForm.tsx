"use client";

import { createContext, startTransition, useActionState, useContext, useEffect, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { AdminState } from "@/lib/church-admin";

type Action = (prev: AdminState, fd: FormData) => Promise<AdminState>;
const ErrorsCtx = createContext<Record<string, string>>({});

// Submits without React's automatic form reset, so fields keep what the editor typed when a save fails.
export function AdminForm({ action, submitLabel, children, className = "form" }: { action: Action; submitLabel: string; children: ReactNode; className?: string }) {
  const [state, run, pending] = useActionState(action, {});
  const router = useRouter();
  useEffect(() => {
    if (state.redirectTo) router.push(state.redirectTo);
  }, [state, router]);
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => run(fd));
      }}
    >
      {state.error && <div className="alert err" role="alert">{state.error}</div>}
      {state.saved && !pending && <div className="alert ok" role="status">Saved.</div>}
      <ErrorsCtx.Provider value={state.errors ?? {}}>{children}</ErrorsCtx.Provider>
      <div><button className="btn btn-primary" disabled={pending}>{pending ? "Saving…" : submitLabel}</button></div>
    </form>
  );
}

type FieldProps = { name: string; label: string; hint?: string; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement> & { rows?: number };

export function F({ name, label, hint, textarea, rows, ...rest }: FieldProps) {
  const err = useContext(ErrorsCtx)[name];
  const id = `f-${name}`;
  const common = { id, name, "aria-invalid": err ? true : undefined, "aria-describedby": hint ? `${id}-hint` : undefined };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea {...common} rows={rows ?? 6} defaultValue={rest.defaultValue as string} required={rest.required} maxLength={rest.maxLength} />
      ) : (
        <input {...common} {...rest} />
      )}
      {hint && <div className="form-note" id={`${id}-hint`}>{hint}</div>}
      {err && <div className="error">{err}</div>}
    </div>
  );
}

export function FieldError({ name }: { name: string }) {
  const err = useContext(ErrorsCtx)[name];
  return err ? <div className="error">{err}</div> : null;
}

// Runs a server action (delete, sign out) and then navigates on the client.
export function ActionButton({ action, fields = {}, label, question, to, className = "btn btn-secondary" }: { action: (fd: FormData) => Promise<void>; fields?: Record<string, string>; label: string; question?: string; to: string; className?: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={() => {
        if (question && !window.confirm(question)) return;
        const fd = new FormData();
        for (const [k, v] of Object.entries(fields)) fd.set(k, v);
        start(async () => {
          await action(fd);
          router.push(to);
          router.refresh();
        });
      }}
    >
      {pending ? "Working…" : label}
    </button>
  );
}
