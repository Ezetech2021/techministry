"use client";

import { useState } from "react";
import { giveAction } from "@/app/sites/[host]/(public)/actions";
import { Field, PublicForm } from "./PublicForm";

const presets = ["25", "50", "100", "250"];

export function GiveForm({ funds }: { funds: { id: string; name: string }[] }) {
  const [amount, setAmount] = useState("50");
  return (
    <PublicForm action={giveAction} submitLabel="Give">
      {(err) => (
        <>
          <fieldset className="ch-field">
            <legend>Amount</legend>
            <div className="ch-chips">
              {presets.map((p) => (
                <button type="button" key={p} className="ch-chip" aria-pressed={amount === p} onClick={() => setAmount(p)}>${p}</button>
              ))}
            </div>
            <label htmlFor="pf-amount" className="sr-only">Other amount</label>
            <input id="pf-amount" name="amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={err.amount ? true : undefined} />
            {err.amount && <div className="ch-error">{err.amount}</div>}
          </fieldset>
          <div className="ch-field">
            <label htmlFor="pf-fund">Fund</label>
            <select id="pf-fund" name="fundId" defaultValue={funds[0]?.id}>
              {funds.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
            {err.fundId && <div className="ch-error">{err.fundId}</div>}
          </div>
          <fieldset className="ch-field">
            <legend>How often</legend>
            <label className="ch-radio"><input type="radio" name="frequency" value="once" defaultChecked /> One time</label>
            <label className="ch-radio"><input type="radio" name="frequency" value="monthly" /> Every month</label>
          </fieldset>
          <Field name="name" label="Your name" required autoComplete="name" error={err.name} />
          <Field name="email" label="Email for your receipt" type="email" required autoComplete="email" error={err.email} />
        </>
      )}
    </PublicForm>
  );
}
