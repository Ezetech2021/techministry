import { adminContext } from "@/lib/church-admin";
import { AdminNav } from "@/components/church-admin/AdminNav";
import { CrossMark } from "@/components/Logo";
import { churchSignOutAction } from "../actions";
import { ActionButton } from "@/components/church-admin/AdminForm";

export default async function ChurchAdminLayout({ children }: { children: React.ReactNode }) {
  const { tenant, user } = await adminContext();
  return (
    <>
      <div className="admin-bar">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <CrossMark />
          <strong style={{ fontSize: "1.15rem" }}>{tenant.name}</strong>
          <a href="/" target="_blank" rel="noopener" className="form-note">View site ↗</a>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span className="form-note">{user.email}</span>
          <ActionButton action={churchSignOutAction} label="Sign out" to="/admin/sign-in" />
        </div>
      </div>
      <AdminNav />
      {children}
    </>
  );
}
