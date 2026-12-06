import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { blocksSchema } from "@/lib/blocks";
import { pageHref } from "@/lib/church";
import { PageEditForm } from "@/components/church-admin/PageEditForm";
import { ActionButton } from "@/components/church-admin/AdminForm";
import { deletePageAction } from "../../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditPage({ params }: Props) {
  const { tenant } = await adminContext();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const db = await getDb();
  const [page] = await db.select().from(schema.pages).where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.id, id))).limit(1);
  if (!page) notFound();
  const blocks = blocksSchema.safeParse(page.blocks);
  return (
    <>
      <p><Link href="/admin/pages">← All pages</Link></p>
      <div className="admin-bar">
        <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Edit “{page.title}”</h1>
        <a className="btn btn-secondary" href={pageHref(page.slug)} target="_blank" rel="noopener">View page ↗</a>
      </div>
      <PageEditForm
        page={{ id: page.id, title: page.title, slug: page.slug, published: page.published, navOrder: page.navOrder, blocks: blocks.success ? blocks.data : [] }}
      />
      {page.slug !== "home" && (
        <div style={{ marginTop: 32 }}><ActionButton action={deletePageAction} fields={{ id: page.id }} label="Delete this page" question={`Delete “${page.title}”? This can't be undone.`} to="/admin/pages" /></div>
      )}
    </>
  );
}
