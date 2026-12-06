"use client";

import { churchSignInAction } from "@/app/sites/[host]/admin/actions";
import { AdminForm, F } from "./AdminForm";

export function SignInForm() {
  return (
    <AdminForm action={churchSignInAction} submitLabel="Sign in">
      <F name="email" label="Email" type="email" autoComplete="username" required />
      <F name="password" label="Password" type="password" autoComplete="current-password" required />
    </AdminForm>
  );
}
