"use client";

import { useState } from "react";

type Result = { domain?: string; available?: boolean | null; error?: string };

const suggest = (name: string) => {
  const base = name.split(".")[0];
  return [`${base}.church`, `${base}church.org`, `visit${base}.org`, `${base}.org`].filter((d) => d !== name);
};

export function DomainChecker() {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const check = async (domain: string) => {
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch(`/api/domain-check?domain=${encodeURIComponent(domain)}`);
      setResult(await res.json());
    } catch {
      setResult({ error: "Something went wrong. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <form className="search" onSubmit={(e) => { e.preventDefault(); if (value.trim()) check(value.trim()); }}>
        <label htmlFor="domain" className="sr-only">Domain name</label>
        <input id="domain" placeholder="gracechurch.org" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" />
        <button className="btn btn-primary" disabled={busy}>{busy ? "Checking…" : "Check"}</button>
      </form>
      <div aria-live="polite" style={{ marginTop: 18 }}>
        {result?.error && <div className="alert err">{result.error}</div>}
        {result?.available === true && <div className="alert ok"><strong>{result.domain}</strong> looks available.</div>}
        {result?.available === false && (
          <div className="alert err">
            <strong>{result.domain}</strong> is already registered. Ideas to try:{" "}
            {suggest(result.domain!).map((d, i) => (
              <span key={d}>{i > 0 && ", "}<button className="chip" style={{ padding: "2px 10px" }} onClick={() => { setValue(d); check(d); }}>{d}</button></span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
