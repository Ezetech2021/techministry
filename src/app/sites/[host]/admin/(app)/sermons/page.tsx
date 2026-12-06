import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";

type Props = { searchParams: Promise<{ saved?: string }> };

export default async function SermonsAdmin({ searchParams }: Props) {
  const { tenant } = await adminContext();
  const { saved } = await searchParams;
  const db = await getDb();
  const rows = await db.select().from(schema.sermons).where(eq(schema.sermons.tenantId, tenant.id)).orderBy(desc(schema.sermons.preachedOn)).limit(500);
  return (
    <>
      <div className="admin-bar">
        <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Sermons</h1>
        <Link className="btn btn-primary" href="/admin/sermons/new">Add a sermon</Link>
      </div>
      {saved && <div className="alert ok" role="status" style={{ marginBottom: 16 }}>Sermon saved.</div>}
      <div className="table-scroll">
        <table>
          <thead><tr><th>Date</th><th>Title</th><th>Speaker</th><th>Series</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={4}>No sermons yet.</td></tr>}
            {rows.map((s) => (
              <tr key={s.id}>
                <td>{s.preachedOn}</td>
                <td><Link href={`/admin/sermons/${s.id}`}>{s.title}</Link></td>
                <td>{s.speaker}</td>
                <td>{s.series}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
