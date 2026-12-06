import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getTenantByHost } from "@/lib/church";
import { blocksSchema } from "@/lib/blocks";
import { BlockView } from "@/components/church/BlockView";

type Props = { params: Promise<{ host: string; slug?: string[] }> };

async function load(params: Props["params"]) {
  const { host, slug } = await params;
  const tenant = await getTenantByHost(host);
  if (!tenant || (slug && slug.length > 1)) return null;
  const pageSlug = slug?.[0] ? decodeURIComponent(slug[0]).toLowerCase() : "home";
  const db = await getDb();
  const [page] = await db
    .select()
    .from(schema.pages)
    .where(and(eq(schema.pages.tenantId, tenant.id), eq(schema.pages.slug, pageSlug), eq(schema.pages.published, true)))
    .limit(1);
  return page ? { tenant, page } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await load(params);
  if (!r) return {};
  const title = r.page.slug === "home" ? r.tenant.name : `${r.page.title} | ${r.tenant.name}`;
  return { title: { absolute: title }, description: r.tenant.settings.tagline || undefined };
}

export default async function ChurchPage({ params }: Props) {
  const r = await load(params);
  if (!r) notFound();
  // Re-validate stored blocks so a bad row can never break rendering.
  const parsed = blocksSchema.safeParse(r.page.blocks);
  const blocks = parsed.success ? parsed.data : [];
  return (
    <>
      {r.page.slug !== "home" && blocks[0]?.type !== "hero" && (
        <section className="ch-pagehead"><div className="ch-wrap"><h1>{r.page.title}</h1></div></section>
      )}
      {blocks.map((b, i) => <BlockView key={i} block={b} tenant={r.tenant} />)}
    </>
  );
}
