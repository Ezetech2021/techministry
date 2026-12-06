import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { GiveForm } from "@/components/church/GiveForm";
import { getPaymentProvider } from "@/lib/payments";

type Props = { params: Promise<{ host: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTenantByHost((await params).host);
  return t ? { title: { absolute: `Give | ${t.name}` } } : {};
}

export default async function GivePage({ params }: Props) {
  const tenant = await getTenantByHost((await params).host);
  if (!tenant) notFound();
  const db = await getDb();
  const funds = await db.select({ id: schema.funds.id, name: schema.funds.name }).from(schema.funds).where(and(eq(schema.funds.tenantId, tenant.id), eq(schema.funds.active, true)));
  const testMode = getPaymentProvider().testMode;
  return (
    <>
      <section className="ch-pagehead"><div className="ch-wrap"><h1>Give</h1><p className="ch-lead">Thank you for supporting the ministry of {tenant.name}.</p></div></section>
      <section className="ch-section">
        <div className="ch-wrap" style={{ maxWidth: 560 }}>
          {testMode && <div className="ch-alert warn">Online giving is in test mode. Gifts are recorded but no money is charged.</div>}
          <div className="ch-card">{funds.length ? <GiveForm funds={funds} /> : <p>Online giving isn't set up yet.</p>}</div>
        </div>
      </section>
    </>
  );
}
