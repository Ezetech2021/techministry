import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { pageHref } from "@/lib/church";
import { NewPageForm } from "@/components/church-admin/NewPageForm";

export default async function PagesList() {
  const { tenant } = await adminContext();
  const db = await getDb();
  const rows = await db.select().from(schema.pages).where(eq(schema.pages.tenantId, tenant.id)).orderBy(asc(schema.pages.navOrder), asc(schema.pages.title));
  rows.sort((a, b) => (a.slug === "home" ? -1 : b.slug === "home" ? 1 : 0));
  return (
    <>
      <h1 style={{ fontSize: "1.8rem" }}>Pages</h1>
      <div className="table-scroll" style={{ marginBottom: 28 }}>
        <table>
          <thead><tr><th>Title</th><th>Address</th><th>Status</th><th>In menu</th></tr></thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td><Link href={`/admin/pages/${p.id}`}>{p.title}</Link></td>
                <td><a href={pageHref(p.slug)} target="_blank" rel="noopener">{pageHref(p.slug)}</a></td>
                <td>{p.published ? <span className="status">Published</span> : <span className="status new">Draft</span>}</td>
                <td>{p.slug === "home" ? "Home" : p.navOrder != null ? `Yes (${p.navOrder})` : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 style={{ fontSize: "1.3rem" }}>Add a page</h2>
      <div style={{ maxWidth: 520 }}><NewPageForm /></div>
    </>
  );
}
