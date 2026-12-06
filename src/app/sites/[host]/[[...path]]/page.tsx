import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { CrossMark } from "@/components/Logo";

// Church sites are served here after middleware routes them by domain.
// Phase 2 replaces this placeholder with the full church site renderer (themes, pages, sermons, events, giving).

type Props = { params: Promise<{ host: string; path?: string[] }> };

async function findTenant(rawHost: string) {
  const host = decodeURIComponent(rawHost).toLowerCase();
  const db = await getDb();
  const base = (process.env.TENANT_BASE_DOMAIN ?? "techministry.app").toLowerCase();
  if (host.endsWith(`.${base}`)) {
    const slug = host.slice(0, -(base.length + 1));
    const [t] = await db.select().from(schema.tenants).where(eq(schema.tenants.slug, slug)).limit(1);
    return t ?? null;
  }
  const [row] = await db
    .select({ t: schema.tenants })
    .from(schema.domains)
    .innerJoin(schema.tenants, eq(schema.domains.tenantId, schema.tenants.id))
    .where(eq(schema.domains.host, host))
    .limit(1);
  return row?.t ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await findTenant((await params).host);
  return { title: { absolute: t?.name ?? "Site not found" }, robots: { index: false } };
}

export default async function TenantSite({ params }: Props) {
  const t = await findTenant((await params).host);
  if (!t) notFound();
  return (
    <main id="main" className="section" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <div className="container center">
        <h1>{t.name}</h1>
        <p className="lead">Our new website is on its way. Please check back soon.</p>
        <p className="form-note" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><CrossMark size={18} /> Built with TechMinistry</p>
      </div>
    </main>
  );
}
