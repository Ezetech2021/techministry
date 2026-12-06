import "server-only";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getTenantByHost } from "./church";
import { requireChurchUser } from "./church-auth";

// Every church-admin page and action resolves the church from the request host and
// requires a signed-in editor of that same church.
export async function adminContext() {
  const tenant = await getTenantByHost((await headers()).get("host") ?? "");
  if (!tenant) notFound();
  const user = await requireChurchUser(tenant.id);
  return { tenant, user };
}

// Actions return redirectTo instead of calling redirect(): a server-side redirect from an action is
// resolved against the internal route tree, which skips the per-church host rewrite.
export type AdminState = { error?: string; errors?: Record<string, string>; saved?: boolean; redirectTo?: string };
export const field = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string).trim() : "");
