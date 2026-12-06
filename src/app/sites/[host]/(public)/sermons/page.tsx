import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { and, desc, eq, ilike, or } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { SermonCard } from "@/components/church/Cards";

type Props = { params: Promise<{ host: string }>; searchParams: Promise<{ q?: string; series?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTenantByHost((await params).host);
  return t ? { title: { absolute: `Sermons | ${t.name}` } } : {};
}

export default async function SermonsPage({ params, searchParams }: Props) {
  const tenant = await getTenantByHost((await params).host);
  if (!tenant) notFound();
  const { q = "", series = "" } = await searchParams;
  const db = await getDb();
  const term = q.trim().slice(0, 80);
  const conds = [eq(schema.sermons.tenantId, tenant.id)];
  if (term) {
    const like = `%${term.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
    conds.push(or(ilike(schema.sermons.title, like), ilike(schema.sermons.speaker, like), ilike(schema.sermons.scripture, like))!);
  }
  if (series) conds.push(eq(schema.sermons.series, series.slice(0, 120)));
  const list = await db.select().from(schema.sermons).where(and(...conds)).orderBy(desc(schema.sermons.preachedOn)).limit(60);
  const allSeries = await db.selectDistinct({ series: schema.sermons.series }).from(schema.sermons).where(eq(schema.sermons.tenantId, tenant.id));
  return (
    <>
      <section className="ch-pagehead"><div className="ch-wrap"><h1>Sermons</h1></div></section>
      <section className="ch-section">
        <div className="ch-wrap">
          <form className="ch-filters">
            <label className="sr-only" htmlFor="sq">Search sermons</label>
            <input id="sq" name="q" defaultValue={term} placeholder="Search by title, speaker, or scripture" />
            <label className="sr-only" htmlFor="ss">Series</label>
            <select id="ss" name="series" defaultValue={series}>
              <option value="">All series</option>
              {allSeries.filter((s) => s.series).map((s) => <option key={s.series}>{s.series}</option>)}
            </select>
            <button className="ch-btn">Search</button>
          </form>
          {list.length ? <div className="ch-grid">{list.map((s) => <SermonCard key={s.id} s={s} />)}</div> : <p>No sermons found.</p>}
        </div>
      </section>
    </>
  );
}
