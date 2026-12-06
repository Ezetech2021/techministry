import Link from "next/link";
import { asc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireStaff } from "@/lib/auth";
import { Logo } from "@/components/Logo";
import { plans } from "@/config/site";
import { themes } from "@/lib/themes";
import { CreateChurchForm, DomainForm } from "./forms";
import { removeDomainAction, setChurchStatusAction } from "../church-actions";

export default async function ChurchesAdmin() {
  await requireStaff();
  const db = await getDb();
  const [tenants, domains] = await Promise.all([
    db.select().from(schema.tenants).orderBy(asc(schema.tenants.name)),
    db.select().from(schema.domains),
  ]);
  const base = (process.env.TENANT_BASE_DOMAIN ?? "techministry.app").toLowerCase();
  const local = base === "localhost" || base.endsWith(".localhost");
  const url = (slug: string) => `${local ? "http" : "https"}://${slug}.${base}${local ? ":3000" : ""}`;
  const cname = process.env.CUSTOM_DOMAIN_CNAME ?? "cname.vercel-dns.com";
  return (
    <>
      <div className="admin-bar">
        <Logo href="/admin" />
        <nav style={{ display: "flex", gap: 16 }}><Link href="/admin">Leads</Link><Link href="/admin/churches" aria-current="page">Churches</Link></nav>
      </div>
      <h1 style={{ fontSize: "1.8rem" }}>Churches</h1>
      <div className="table-scroll" style={{ marginBottom: 32 }}>
        <table>
          <thead><tr><th>Church</th><th>Plan</th><th>Status</th><th>Domains</th></tr></thead>
          <tbody>
            {tenants.length === 0 && <tr><td colSpan={4}>No churches yet. Create the first one below.</td></tr>}
            {tenants.map((t) => (
              <tr key={t.id}>
                <td>
                  <strong>{t.name}</strong>
                  <div><a href={url(t.slug)} target="_blank" rel="noopener">{url(t.slug).replace(/^https?:\/\//, "")}</a> · <a href={`${url(t.slug)}/admin`} target="_blank" rel="noopener">editor</a></div>
                </td>
                <td>{plans.find((p) => p.id === t.planId)?.name ?? "None"}</td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    {(["setup", "live", "paused"] as const).map((s) => (
                      <form key={s} action={setChurchStatusAction}>
                        <input type="hidden" name="id" value={t.id} />
                        <input type="hidden" name="status" value={s} />
                        <button className="chip" aria-pressed={t.status === s}>{s}</button>
                      </form>
                    ))}
                  </div>
                </td>
                <td>
                  {domains.filter((d) => d.tenantId === t.id).map((d) => (
                    <form key={d.host} action={removeDomainAction} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <input type="hidden" name="host" value={d.host} />
                      <span>{d.host}</span>
                      <button className="link-btn" aria-label={`Remove ${d.host}`}>remove</button>
                    </form>
                  ))}
                  <DomainForm id={t.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details style={{ marginBottom: 32 }}>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>DNS steps to give a church for its own domain</summary>
        <ol>
          <li>Add the domain above.</li>
          <li>At the church&apos;s domain registrar, add a CNAME record for <code>www</code> pointing to <code>{cname}</code>.</li>
          <li>For the bare domain, add the A record your hosting provider lists (or forward it to the www address).</li>
          <li>Add the same domain to the hosting project so a certificate is issued. This step is manual until hosting is chosen.</li>
        </ol>
      </details>
      <h2 style={{ fontSize: "1.4rem" }}>Create a church</h2>
      <div style={{ maxWidth: 640 }}>
        <CreateChurchForm plans={plans.map((p) => ({ id: p.id, name: p.name }))} themes={Object.entries(themes).map(([id, t]) => ({ id, name: t.name }))} base={base} />
      </div>
    </>
  );
}
