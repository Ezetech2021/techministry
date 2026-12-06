import Link from "next/link";
import type { schema } from "@/db";
import { formatCents } from "@/lib/payments";

type Sermon = typeof schema.sermons.$inferSelect;
type Event = typeof schema.events.$inferSelect;

export const fmtDate = (d: string | Date, withTime = false, timeZone = "America/Chicago") =>
  new Date(typeof d === "string" && d.length === 10 ? `${d}T12:00:00Z` : d).toLocaleString("en-US", {
    weekday: withTime ? "short" : undefined,
    month: "long",
    day: "numeric",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
    timeZone: typeof d === "string" && d.length === 10 ? "UTC" : timeZone,
  });

export function SermonCard({ s }: { s: Sermon }) {
  return (
    <Link href={`/sermons/${s.slug}`} className="ch-card ch-card-link">
      <div className="ch-meta">{fmtDate(s.preachedOn)}{s.series ? ` · ${s.series}` : ""}</div>
      <h3>{s.title}</h3>
      <p>{[s.speaker, s.scripture].filter(Boolean).join(" · ")}</p>
    </Link>
  );
}

export function EventCard({ e, tz }: { e: Event; tz?: string }) {
  return (
    <Link href={`/events/${e.slug}`} className="ch-card ch-card-link">
      <div className="ch-meta">{fmtDate(e.startsAt, true, tz)}</div>
      <h3>{e.title}</h3>
      <p>{[e.location, e.priceCents ? formatCents(e.priceCents) : "Free"].filter(Boolean).join(" · ")}</p>
    </Link>
  );
}
