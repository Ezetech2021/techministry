import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { utcToZonedInput, DEFAULT_TZ } from "@/lib/tz";
import { EventForm } from "@/components/church-admin/EventForm";
import { ActionButton } from "@/components/church-admin/AdminForm";
import { deleteEventAction, toggleCheckInAction } from "../../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditEvent({ params }: Props) {
  const { tenant } = await adminContext();
  const tz = tenant.settings.timezone ?? DEFAULT_TZ;
  const { id } = await params;
  const db = await getDb();
  let event = null;
  let regs: (typeof schema.registrations.$inferSelect)[] = [];
  if (id !== "new") {
    if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
    [event] = await db.select().from(schema.events).where(and(eq(schema.events.tenantId, tenant.id), eq(schema.events.id, id))).limit(1);
    if (!event) notFound();
    regs = await db.select().from(schema.registrations).where(and(eq(schema.registrations.tenantId, tenant.id), eq(schema.registrations.eventId, id))).orderBy(asc(schema.registrations.createdAt));
  }
  const total = regs.reduce((n, r) => n + r.quantity, 0);
  return (
    <>
      <p><Link href="/admin/events">← All events</Link></p>
      <h1 style={{ fontSize: "1.8rem" }}>{event ? "Edit event" : "Add an event"}</h1>
      <div style={{ maxWidth: 760 }}>
        <EventForm
          tz={tz}
          event={{
            id: event?.id ?? "new",
            title: event?.title ?? "",
            startsAt: event ? utcToZonedInput(event.startsAt, tz) : "",
            endsAt: event?.endsAt ? utcToZonedInput(event.endsAt, tz) : "",
            location: event?.location ?? tenant.settings.address ?? "",
            description: event?.description ?? "",
            capacity: event?.capacity != null ? String(event.capacity) : "",
            price: event ? (event.priceCents / 100).toFixed(2) : "0",
            registrationOpen: event?.registrationOpen ?? true,
          }}
        />
      </div>
      {event && (
        <>
          <h2 style={{ fontSize: "1.4rem", marginTop: 36 }}>Registrations ({total} {total === 1 ? "person" : "people"})</h2>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>People</th><th>Paid</th><th>Check-in</th></tr></thead>
              <tbody>
                {regs.length === 0 && <tr><td colSpan={5}>No one has registered yet.</td></tr>}
                {regs.map((r) => (
                  <tr key={r.id}>
                    <td>{r.name}</td>
                    <td><a href={`mailto:${r.email}`}>{r.email}</a></td>
                    <td>{r.quantity}</td>
                    <td>{r.paymentId ? "Yes" : event.priceCents ? "No" : "Free"}</td>
                    <td>
                      <form action={toggleCheckInAction} className="inline-form">
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="eventId" value={event.id} />
                        <input type="hidden" name="checkedIn" value={r.checkedIn ? "0" : "1"} />
                        <button className="chip" aria-pressed={r.checkedIn}>{r.checkedIn ? "Checked in" : "Check in"}</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 32 }}><ActionButton action={deleteEventAction} fields={{ id: event.id }} label="Delete this event" question={"Delete this event and its registrations? This can't be undone."} to="/admin/events" /></div>
        </>
      )}
    </>
  );
}
