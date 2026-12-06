import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { SermonForm } from "@/components/church-admin/SermonForm";
import { ActionButton } from "@/components/church-admin/AdminForm";
import { deleteSermonAction } from "../../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditSermon({ params }: Props) {
  const { tenant } = await adminContext();
  const { id } = await params;
  let sermon = null;
  if (id !== "new") {
    if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
    const db = await getDb();
    [sermon] = await db.select().from(schema.sermons).where(and(eq(schema.sermons.tenantId, tenant.id), eq(schema.sermons.id, id))).limit(1);
    if (!sermon) notFound();
  }
  return (
    <>
      <p><Link href="/admin/sermons">← All sermons</Link></p>
      <h1 style={{ fontSize: "1.8rem" }}>{sermon ? "Edit sermon" : "Add a sermon"}</h1>
      <div style={{ maxWidth: 760 }}>
        <SermonForm
          sermon={sermon ?? { id: "new", title: "", preachedOn: new Date().toISOString().slice(0, 10), speaker: "", series: "", scripture: "", videoUrl: "", audioUrl: "", notes: "" }}
        />
      </div>
      {sermon && (
        <div style={{ marginTop: 32 }}><ActionButton action={deleteSermonAction} fields={{ id: sermon.id }} label="Delete this sermon" question={"Delete this sermon? This can't be undone."} to="/admin/sermons" /></div>
      )}
    </>
  );
}
