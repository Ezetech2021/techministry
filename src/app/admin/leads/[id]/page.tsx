import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireStaff } from "@/lib/auth";
import { updateLeadAction } from "../../actions";
import { leadStatuses } from "../../statuses";

export default async function LeadDetail({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const db = await getDb();
  const [l] = await db.select().from(schema.leads).where(eq(schema.leads.id, id)).limit(1);
  if (!l) notFound();
  const facts: [string, string][] = [
    ["Form", `${l.form} (${l.temperature})`],
    ["Email", l.email],
    ["Phone", l.phone],
    ["Organization", l.organization],
    ["Organization type", l.orgType],
    ["Website", l.website],
    ["Submitted from", l.sourcePath],
    ["Received", l.createdAt.toLocaleString("en-US")],
    ...Object.entries(l.extra),
  ];
  return (
    <>
      <p><Link href="/admin">← All leads</Link></p>
      <h1 style={{ fontSize: "1.8rem" }}>{`${l.firstName} ${l.lastName}`.trim() || l.email}</h1>
      <div className="split" style={{ alignItems: "start" }}>
        <div className="card">
          <table><tbody>{facts.filter(([, v]) => v).map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
          {l.message && <><h3 style={{ marginTop: 18 }}>Message</h3><p style={{ whiteSpace: "pre-wrap" }}>{l.message}</p></>}
        </div>
        <form action={updateLeadAction} className="card form">
          <input type="hidden" name="id" value={l.id} />
          <div className="field">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue={l.status}>{leadStatuses.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          <div className="field"><label htmlFor="notes">Notes</label><textarea id="notes" name="notes" defaultValue={l.notes} /></div>
          <button className="btn btn-primary">Save</button>
        </form>
      </div>
    </>
  );
}
