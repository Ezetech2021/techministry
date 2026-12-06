"use client";

import { startTransition, useActionState } from "react";
import { addDomainAction, createChurchAction, type ChurchCreateState } from "../church-actions";

export function CreateChurchForm({ plans, themes, base }: { plans: { id: string; name: string }[]; themes: { id: string; name: string }[]; base: string }) {
  const [state, run, pending] = useActionState(createChurchAction, {} as ChurchCreateState);
  const err = state.errors ?? {};
  if (state.created) {
    const c = state.created;
    return (
      <div className="alert ok" role="status">
        <p><strong>{c.name}</strong> is ready at <a href={c.url} target="_blank" rel="noopener">{c.url}</a>.</p>
        <p>Editor sign-in: <a href={`${c.url}/admin/sign-in`}>{c.url}/admin/sign-in</a><br />Email: {c.email}<br />Temporary password: <code>{c.password}</code></p>
        <p className="form-note">This password is shown only once. Share it with the church securely.</p>
        <button className="btn btn-secondary" onClick={() => location.reload()}>Create another</button>
      </div>
    );
  }
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => run(fd)); }}>
      {state.error && <div className="alert err" role="alert">{state.error}</div>}
      <div className="field"><label htmlFor="c-name">Church name</label><input id="c-name" name="name" required maxLength={100} aria-invalid={!!err.name || undefined} />{err.name && <div className="error">{err.name}</div>}</div>
      <div className="field">
        <label htmlFor="c-slug">Site address</label>
        <input id="c-slug" name="slug" maxLength={42} placeholder="gracechurch" aria-describedby="c-slug-hint" aria-invalid={!!err.slug || undefined} />
        <div className="form-note" id="c-slug-hint">Becomes &lt;address&gt;.{base}. Leave blank to use the name.</div>
        {err.slug && <div className="error">{err.slug}</div>}
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="c-plan">Plan</label><select id="c-plan" name="planId">{plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <div className="field"><label htmlFor="c-theme">Theme</label><select id="c-theme" name="theme">{themes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
      </div>
      <div className="field"><label htmlFor="c-email">Church owner&apos;s email</label><input id="c-email" name="ownerEmail" type="email" required aria-invalid={!!err.ownerEmail || undefined} />{err.ownerEmail && <div className="error">{err.ownerEmail}</div>}</div>
      <div><button className="btn btn-primary" disabled={pending}>{pending ? "Creating…" : "Create church"}</button></div>
    </form>
  );
}

export function DomainForm({ id }: { id: string }) {
  const [state, run, pending] = useActionState(addDomainAction, {});
  return (
    <form style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }} onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => run(fd)); }}>
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`d-${id}`}>Custom domain</label>
      <input id={`d-${id}`} name="host" placeholder="gracechurch.org" style={{ padding: 6, borderRadius: 6, border: "1px solid #cfc6b8", width: 170 }} />
      <button className="chip" disabled={pending}>Add domain</button>
      {state.error && <div className="error" style={{ width: "100%" }}>{state.error}</div>}
      {state.ok && <div className="form-note" style={{ width: "100%" }}>{state.ok}</div>}
    </form>
  );
}
