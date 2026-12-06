import "server-only";
import { cache } from "react";
import { and, asc, eq, isNotNull } from "drizzle-orm";
import { getDb, schema } from "@/db";

// Finds the church for a request host: a subdomain of TENANT_BASE_DOMAIN, or a custom domain.
export const getTenantByHost = cache(async (rawHost: string) => {
  const host = decodeURIComponent(rawHost).toLowerCase().replace(/:\d+$/, "");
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
});

export type Tenant = NonNullable<Awaited<ReturnType<typeof getTenantByHost>>>;

export const getNavPages = cache(async (tenantId: string) => {
  const db = await getDb();
  return db
    .select({ slug: schema.pages.slug, title: schema.pages.title })
    .from(schema.pages)
    .where(and(eq(schema.pages.tenantId, tenantId), eq(schema.pages.published, true), isNotNull(schema.pages.navOrder)))
    .orderBy(asc(schema.pages.navOrder));
});

export const pageHref = (slug: string) => (slug === "home" ? "/" : `/${slug}`);
