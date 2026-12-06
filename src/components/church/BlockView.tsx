import Link from "next/link";
import { and, asc, desc, eq, gte } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { embedUrl, type Block } from "@/lib/blocks";
import type { Tenant } from "@/lib/church";
import { SermonCard, EventCard } from "./Cards";

const paragraphs = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

function Btn({ href, label }: { href: string; label: string }) {
  if (!label || !href) return null;
  return href.startsWith("/") ? <Link href={href} className="ch-btn">{label}</Link> : <a href={href} className="ch-btn" rel="noopener">{label}</a>;
}

export async function BlockView({ block, tenant }: { block: Block; tenant: Tenant }) {
  switch (block.type) {
    case "hero":
      return (
        <section className="ch-hero">
          <div className="ch-wrap">
            <h1>{block.heading}</h1>
            {block.text && <p className="ch-lead">{block.text}</p>}
            <Btn href={block.buttonHref} label={block.buttonLabel} />
          </div>
        </section>
      );
    case "text":
      return (
        <section className="ch-section">
          <div className="ch-wrap ch-prose">
            {block.heading && <h2>{block.heading}</h2>}
            {paragraphs(block.body).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>
      );
    case "serviceTimes": {
      const s = tenant.settings;
      return (
        <section className="ch-section ch-alt">
          <div className="ch-wrap ch-split">
            <h2>{block.heading || "Join us"}</h2>
            <div>
              {s.serviceTimes ? <p style={{ whiteSpace: "pre-line", fontSize: "1.2rem" }}>{s.serviceTimes}</p> : <p>Service times coming soon.</p>}
              {s.address && (
                <p>
                  {s.address}
                  <br />
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} rel="noopener">Get directions</a>
                </p>
              )}
            </div>
          </div>
        </section>
      );
    }
    case "features":
      return (
        <section className="ch-section">
          <div className="ch-wrap">
            {block.heading && <h2>{block.heading}</h2>}
            <div className="ch-grid">
              {block.items.map((it, i) => <div key={i} className="ch-card"><h3>{it.title}</h3><p>{it.text}</p></div>)}
            </div>
          </div>
        </section>
      );
    case "cta":
      return (
        <section className="ch-section ch-band">
          <div className="ch-wrap ch-center">
            <h2>{block.heading}</h2>
            {block.text && <p className="ch-lead">{block.text}</p>}
            <Btn href={block.buttonHref} label={block.buttonLabel} />
          </div>
        </section>
      );
    case "latestSermons": {
      const db = await getDb();
      const list = await db.select().from(schema.sermons).where(eq(schema.sermons.tenantId, tenant.id)).orderBy(desc(schema.sermons.preachedOn)).limit(block.count);
      return (
        <section className="ch-section ch-alt">
          <div className="ch-wrap">
            <h2>{block.heading || "Recent messages"}</h2>
            {list.length ? <div className="ch-grid">{list.map((s) => <SermonCard key={s.id} s={s} />)}</div> : <p>Messages will appear here soon.</p>}
            <p><Link href="/sermons">All sermons →</Link></p>
          </div>
        </section>
      );
    }
    case "upcomingEvents": {
      const db = await getDb();
      const list = await db
        .select()
        .from(schema.events)
        .where(and(eq(schema.events.tenantId, tenant.id), gte(schema.events.startsAt, new Date())))
        .orderBy(asc(schema.events.startsAt))
        .limit(block.count);
      return (
        <section className="ch-section">
          <div className="ch-wrap">
            <h2>{block.heading || "Upcoming events"}</h2>
            {list.length ? <div className="ch-grid">{list.map((e) => <EventCard key={e.id} e={e} tz={tenant.settings.timezone} />)}</div> : <p>No upcoming events right now.</p>}
            <p><Link href="/events">All events →</Link></p>
          </div>
        </section>
      );
    }
    case "giving":
      return (
        <section className="ch-section ch-band">
          <div className="ch-wrap ch-center">
            <h2>{block.heading || "Give"}</h2>
            {block.text && <p className="ch-lead">{block.text}</p>}
            <Link href="/give" className="ch-btn">Give online</Link>
          </div>
        </section>
      );
    case "video": {
      const src = embedUrl(block.url);
      if (!src) return null; // nothing to show visitors until a valid link is added
      return (
        <section className="ch-section">
          <div className="ch-wrap">
            {block.heading && <h2>{block.heading}</h2>}
            <div className="ch-video"><iframe src={src} title={block.heading || "Video"} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" /></div>
          </div>
        </section>
      );
    }
  }
}
