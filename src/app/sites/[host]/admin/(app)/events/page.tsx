import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { fmtDate } from "@/components/church/Cards";
import { formatCents } from "@/lib/payments";

type Props = { searchParams: Promise<{ saved?: string }> };

export default async function EventsAdmin({ searchParams }: Props) {
  const { tenant } = await adminContext();
  const { saved } = await searchParams;
  const db = await getDb();
  const rows = await db
    .select({
      e: schema.events,
      taken: sql<number>`coalesce((select sum(${schema.registrations.quantity}) from ${schema.registrations} where ${schema.registrations.eventId} = ${schema.events.id}), 0)`,
    })
    .from(schema.events)
    .where(eq(schema.events.tenantId, tenant.id))
    .orderBy(desc(schema.events.startsAt))
    .limit(500);
  const tz = tenant.settings.timezone;
  return (
    <>
      <div className="admin-bar">
        <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Events</h1>
        <Link className="btn btn-primary" href="/admin/events/new">Add an event</Link>
      </div>
      {saved && <div className="alert ok" role="status" style={{ marginBottom: 16 }}>Event saved.</div>}
      <div className="table-scroll">
        <table>
          <thead><tr><th>When</th><th>Event</th><th>Cost</th><th>Registered</th><th>Registration</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={5}>No events yet.</td></tr>}
            {rows.map(({ e, taken }) => (
              <tr key={e.id}>
                <td>{fmtDate(e.startsAt, true, tz)}</td>
                <td><Link href={`/admin/events/${e.id}`}>{e.title}</Link></td>
                <td>{e.priceCents ? formatCents(e.priceCents) : "Free"}</td>
                <td>{Number(taken)}{e.capacity != null ? ` / ${e.capacity}` : ""}</td>
                <td>{e.registrationOpen ? "Open" : "Closed"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
