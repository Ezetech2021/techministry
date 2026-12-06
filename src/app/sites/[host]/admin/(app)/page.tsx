import Link from "next/link";
import { and, count, eq, gte, sum } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { formatCents } from "@/lib/payments";

export default async function Dashboard() {
  const { tenant } = await adminContext();
  const db = await getDb();
  const t = tenant.id;
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const [[pages], [sermons], [events], [given]] = await Promise.all([
    db.select({ n: count() }).from(schema.pages).where(eq(schema.pages.tenantId, t)),
    db.select({ n: count() }).from(schema.sermons).where(eq(schema.sermons.tenantId, t)),
    db.select({ n: count() }).from(schema.events).where(and(eq(schema.events.tenantId, t), gte(schema.events.startsAt, new Date()))),
    db.select({ total: sum(schema.payments.amountCents) }).from(schema.payments).where(and(eq(schema.payments.tenantId, t), eq(schema.payments.kind, "gift"), eq(schema.payments.status, "succeeded"), gte(schema.payments.createdAt, monthStart))),
  ]);
  return (
    <>
      <h1 style={{ fontSize: "1.8rem" }}>Welcome back</h1>
      <div className="cadmin-cards">
        <Link href="/admin/pages"><strong>{pages.n}</strong>Pages</Link>
        <Link href="/admin/sermons"><strong>{sermons.n}</strong>Sermons</Link>
        <Link href="/admin/events"><strong>{events.n}</strong>Upcoming events</Link>
        <Link href="/admin/giving"><strong>{formatCents(Number(given.total ?? 0))}</strong>Given this month</Link>
      </div>
      <h2 style={{ fontSize: "1.3rem" }}>Quick actions</h2>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <Link className="btn btn-primary" href="/admin/sermons/new">Add a sermon</Link>
        <Link className="btn btn-secondary" href="/admin/events/new">Add an event</Link>
        <Link className="btn btn-secondary" href="/admin/pages">Edit pages</Link>
      </div>
      {tenant.status === "setup" && <p className="form-note" style={{ marginTop: 24 }}>Your site is in setup. Your TechMinistry team will take it live when you're ready.</p>}
    </>
  );
}
