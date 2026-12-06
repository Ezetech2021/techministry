import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq, sum } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { fmtDate } from "@/components/church/Cards";
import { EventRegistration } from "@/components/church/EventRegistration";
import { formatCents } from "@/lib/payments";

type Props = { params: Promise<{ host: string; slug: string }> };

async function load(params: Props["params"]) {
  const { host, slug } = await params;
  const tenant = await getTenantByHost(host);
  if (!tenant) return null;
  const db = await getDb();
  const [e] = await db.select().from(schema.events).where(and(eq(schema.events.tenantId, tenant.id), eq(schema.events.slug, slug))).limit(1);
  if (!e) return null;
  const [{ taken }] = await db.select({ taken: sum(schema.registrations.quantity) }).from(schema.registrations).where(eq(schema.registrations.eventId, e.id));
  return { tenant, e, taken: Number(taken ?? 0) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await load(params);
  return r ? { title: { absolute: `${r.e.title} | ${r.tenant.name}` }, description: r.e.description.slice(0, 160) } : {};
}

export default async function EventPage({ params }: Props) {
  const r = await load(params);
  if (!r) notFound();
  const { e, tenant, taken } = r;
  const tz = tenant.settings.timezone;
  const left = e.capacity != null ? Math.max(0, e.capacity - taken) : null;
  const open = e.registrationOpen && e.startsAt > new Date() && left !== 0;
  return (
    <>
      <section className="ch-pagehead">
        <div className="ch-wrap">
          <p><Link href="/events">← All events</Link></p>
          <h1>{e.title}</h1>
          <p className="ch-meta">{fmtDate(e.startsAt, true, tz)}{e.endsAt ? ` to ${fmtDate(e.endsAt, true, tz)}` : ""}</p>
        </div>
      </section>
      <section className="ch-section">
        <div className="ch-wrap ch-split">
          <div className="ch-prose">
            {e.location && (
              <p><strong>Where:</strong> {e.location} · <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.location)}`} rel="noopener">Directions</a></p>
            )}
            <p><strong>Cost:</strong> {e.priceCents ? `${formatCents(e.priceCents)} per person` : "Free"}</p>
            {left != null && <p><strong>Spots left:</strong> {left}</p>}
            {e.description.split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="ch-card">
            <h2 style={{ fontSize: "1.3rem" }}>Register</h2>
            {open ? <EventRegistration eventId={e.id} paid={e.priceCents > 0} /> : <p>Registration is closed.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
