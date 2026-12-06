import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { embedUrl } from "@/lib/blocks";
import { fmtDate } from "@/components/church/Cards";

type Props = { params: Promise<{ host: string; slug: string }> };

async function load(params: Props["params"]) {
  const { host, slug } = await params;
  const tenant = await getTenantByHost(host);
  if (!tenant) return null;
  const db = await getDb();
  const [s] = await db.select().from(schema.sermons).where(and(eq(schema.sermons.tenantId, tenant.id), eq(schema.sermons.slug, slug))).limit(1);
  return s ? { tenant, s } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await load(params);
  return r ? { title: { absolute: `${r.s.title} | ${r.tenant.name}` } } : {};
}

export default async function SermonPage({ params }: Props) {
  const r = await load(params);
  if (!r) notFound();
  const { s } = r;
  const video = s.videoUrl ? embedUrl(s.videoUrl) : null;
  const audioOk = /^https:\/\//i.test(s.audioUrl);
  return (
    <>
      <section className="ch-pagehead">
        <div className="ch-wrap">
          <p><Link href="/sermons">← All sermons</Link></p>
          <h1>{s.title}</h1>
          <p className="ch-meta">{fmtDate(s.preachedOn)}{s.speaker ? ` · ${s.speaker}` : ""}{s.scripture ? ` · ${s.scripture}` : ""}{s.series ? ` · ${s.series}` : ""}</p>
        </div>
      </section>
      <section className="ch-section">
        <div className="ch-wrap ch-prose">
          {video && <div className="ch-video"><iframe src={video} title={s.title} allow="encrypted-media; picture-in-picture" allowFullScreen /></div>}
          {audioOk && <audio controls preload="none" src={s.audioUrl} style={{ width: "100%", marginTop: 16 }} />}
          {s.notes.split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>
    </>
  );
}
