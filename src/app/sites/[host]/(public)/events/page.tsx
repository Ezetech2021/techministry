import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { and, asc, eq, gte } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { EventCard } from "@/components/church/Cards";

type Props = { params: Promise<{ host: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTenantByHost((await params).host);
  return t ? { title: { absolute: `Events | ${t.name}` } } : {};
}

export default async function EventsPage({ params }: Props) {
  const tenant = await getTenantByHost((await params).host);
  if (!tenant) notFound();
  const db = await getDb();
  const list = await db.select().from(schema.events).where(and(eq(schema.events.tenantId, tenant.id), gte(schema.events.startsAt, new Date()))).orderBy(asc(schema.events.startsAt)).limit(100);
  return (
    <>
      <section className="ch-pagehead"><div className="ch-wrap"><h1>Events</h1></div></section>
      <section className="ch-section">
        <div className="ch-wrap">
          {list.length ? <div className="ch-grid">{list.map((e) => <EventCard key={e.id} e={e} tz={tenant.settings.timezone} />)}</div> : <p>No upcoming events right now. Check back soon.</p>}
        </div>
      </section>
    </>
  );
}
