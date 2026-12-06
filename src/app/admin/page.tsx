import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireStaff } from "@/lib/auth";
import { Logo } from "@/components/Logo";
import { signOutAction } from "./actions";
import { leadStatuses } from "./statuses";

type Props = { searchParams: Promise<{ status?: string; form?: string }> };

const fmt = (d: Date) => d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export default async function LeadInbox({ searchParams }: Props) {
  const user = await requireStaff();
  const { status } = await searchParams;
  const db = await getDb();
  const filter = status && (leadStatuses as readonly string[]).includes(status) ? eq(schema.leads.status, status) : undefined;
  const rows = await db.select().from(schema.leads).where(filter).orderBy(desc(schema.leads.createdAt)).limit(200);
  const counts = await db.select({ status: schema.leads.status, n: count() }).from(schema.leads).groupBy(schema.leads.status);
  const n = (s: string) => counts.find((c) => c.status === s)?.n ?? 0;

  return (
    <>
      <div className="admin-bar">
        <Logo href="/admin" />
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link href="/admin/churches">Churches</Link>
          <span className="form-note">{user.email}</span>
          <form action={signOutAction}><button className="btn btn-secondary">Sign out</button></form>
        </div>
      </div>
      <h1 style={{ fontSize: "1.8rem" }}>Leads</h1>
      <div className="filters">
        <Link className="chip" aria-pressed={!filter} href="/admin">All</Link>
        {leadStatuses.map((s) => (
          <Link key={s} className="chip" aria-pressed={status === s} href={`/admin?status=${s}`}>{s} ({n(s)})</Link>
        ))}
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Received</th><th>Name</th><th>Organization</th><th>Form</th><th>Email</th><th>Status</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={6}>No leads yet.</td></tr>}
            {rows.map((l) => (
              <tr key={l.id}>
                <td>{fmt(l.createdAt)}</td>
                <td><Link href={`/admin/leads/${l.id}`}>{`${l.firstName} ${l.lastName}`.trim() || "(no name)"}</Link></td>
                <td>{l.organization}</td>
                <td>{l.form} <span className="form-note">({l.temperature})</span></td>
                <td>{l.email}</td>
                <td><span className={`status ${l.status}`}>{l.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
