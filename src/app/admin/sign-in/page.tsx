"use client";

import { startTransition, useActionState } from "react";
import { signInAction } from "../actions";
import { Logo } from "@/components/Logo";

export default function StaffSignIn() {
  const [state, action, pending] = useActionState(signInAction, {});
  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <Logo />
      <div className="card" style={{ marginTop: 20 }}>
        <h1 style={{ fontSize: "1.6rem" }}>Staff sign in</h1>
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            startTransition(() => action(fd));
          }}
        >
          {state.error && <div className="alert err" role="alert">{state.error}</div>}
          <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
          <button className="btn btn-primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
        </form>
      </div>
    </div>
  );
}
