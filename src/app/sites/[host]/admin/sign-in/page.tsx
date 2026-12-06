import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getTenantByHost } from "@/lib/church";
import { currentChurchUser } from "@/lib/church-auth";
import { SignInForm } from "@/components/church-admin/SignInForm";

type Props = { params: Promise<{ host: string }> };

export const metadata: Metadata = { title: { absolute: "Sign in" } };

export default async function ChurchSignIn({ params }: Props) {
  const tenant = await getTenantByHost((await params).host);
  if (!tenant) notFound();
  if (await currentChurchUser(tenant.id)) redirect("/admin");
  return (
    <div style={{ maxWidth: 420, margin: "48px auto" }}>
      <h1 style={{ fontSize: "1.7rem" }}>Sign in to edit {tenant.name}</h1>
      <SignInForm />
    </div>
  );
}
