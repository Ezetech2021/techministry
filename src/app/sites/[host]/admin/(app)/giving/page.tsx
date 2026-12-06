import { and, desc, eq, gte, sum } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { adminContext } from "@/lib/church-admin";
import { formatCents, getPaymentProvider } from "@/lib/payments";
import { addFundAction, toggleFundAction } from "../../actions";

export default async function GivingAdmin() {
  const { tenant } = await adminContext();
  const db = await getDb();
  const t = tenant.id;
  const yearStart = new Date(new Date().getFullYear(), 0, 1);
  const [funds, payments, byFund] = await Promise.all([
    db.select().from(schema.funds).where(eq(schema.funds.tenantId, t)),
    db.select().from(schema.payments).where(eq(schema.payments.tenantId, t)).orderBy(desc(schema.payments.createdAt)).limit(200),
    db
      .select({ fundId: schema.payments.fundId, total: sum(schema.payments.amountCents) })
      .from(schema.payments)
      .where(and(eq(schema.payments.tenantId, t), eq(schema.payments.kind, "gift"), eq(schema.payments.status, "succeeded"), gte(schema.payments.createdAt, yearStart)))
      .groupBy(schema.payments.fundId),
  ]);
  const fundName = (id: string | null) => funds.find((f) => f.id === id)?.name ?? "";
  const ytd = (id: string) => Number(byFund.find((b) => b.fundId === id)?.total ?? 0);
  const provider = getPaymentProvider();
  return (
    <>
      <h1 style={{ fontSize: "1.8rem" }}>Giving</h1>
      {provider.testMode && (
        <div className="alert" style={{ background: "#fff6dd", marginBottom: 20 }}>
          Online payments are in test mode. Gifts and tickets are recorded here, but no money moves until a payment provider is connected.
        </div>
      )}
      <h2 style={{ fontSize: "1.3rem" }}>Funds</h2>
      <div className="table-scroll" style={{ marginBottom: 12 }}>
        <table>
          <thead><tr><th>Fund</th><th>Given this year</th><th>Shown on Give page</th></tr></thead>
          <tbody>
            {funds.map((f) => (
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{formatCents(ytd(f.id))}</td>
                <td>
                  <form action={toggleFundAction} className="inline-form">
                    <input type="hidden" name="id" value={f.id} />
                    <input type="hidden" name="active" value={f.active ? "0" : "1"} />
                    <button className="chip" aria-pressed={f.active}>{f.active ? "Shown" : "Hidden"}</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form action={addFundAction} style={{ display: "flex", gap: 10, marginBottom: 32, flexWrap: "wrap" }}>
        <label htmlFor="fund-name" className="sr-only">New fund name</label>
        <input id="fund-name" name="name" placeholder="New fund, e.g. Building" maxLength={60} required style={{ padding: 10, borderRadius: 8, border: "1px solid #cfc6b8", font: "inherit" }} />
        <button className="btn btn-secondary">Add fund</button>
      </form>
      <h2 style={{ fontSize: "1.3rem" }}>Recent gifts and tickets</h2>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Date</th><th>Name</th><th>Type</th><th>Amount</th><th>Fund</th><th>Frequency</th></tr></thead>
          <tbody>
            {payments.length === 0 && <tr><td colSpan={6}>Nothing yet.</td></tr>}
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{p.createdAt.toLocaleDateString("en-US", { timeZone: tenant.settings.timezone ?? "America/Chicago" })}</td>
                <td>{p.payerName}<div className="form-note">{p.payerEmail}</div></td>
                <td>{p.kind === "gift" ? "Gift" : "Event ticket"}{p.testMode ? " (test)" : ""}</td>
                <td>{formatCents(p.amountCents)}</td>
                <td>{fundName(p.fundId)}</td>
                <td>{p.frequency === "monthly" ? "Monthly" : "One time"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
