import "server-only";
import { getDb, schema } from "@/db";
import { hashPassword } from "./password";
import { blockMeta } from "./blocks";

// Creates a church with starter pages, a General fund, and an owner account.
export async function createChurch(input: { name: string; slug: string; theme: string; planId: string; ownerEmail: string; ownerPassword: string }) {
  const db = await getDb();
  const [t] = await db
    .insert(schema.tenants)
    .values({ name: input.name, slug: input.slug, theme: input.theme, planId: input.planId, status: "setup", settings: { serviceTimes: "Sundays at 9:00 and 11:00 AM" } })
    .returning();
  await db.insert(schema.churchUsers).values({
    tenantId: t.id,
    email: input.ownerEmail.trim().toLowerCase(),
    name: "Owner",
    role: "owner",
    passwordHash: await hashPassword(input.ownerPassword),
  });
  await db.insert(schema.funds).values([{ tenantId: t.id, name: "General" }, { tenantId: t.id, name: "Missions" }]);
  await db.insert(schema.pages).values([
    {
      tenantId: t.id,
      slug: "home",
      title: "Home",
      navOrder: null,
      blocks: [
        { ...blockMeta.hero.starter, heading: `Welcome to ${input.name}` },
        blockMeta.serviceTimes.starter,
        blockMeta.features.starter,
        blockMeta.latestSermons.starter,
        blockMeta.upcomingEvents.starter,
        blockMeta.giving.starter,
      ] as never,
    },
    { tenantId: t.id, slug: "about", title: "About", navOrder: 1, blocks: [{ type: "text", heading: "Our story", body: "Tell people who you are and what you believe." }] as never },
    {
      tenantId: t.id,
      slug: "plan-a-visit",
      title: "Plan a visit",
      navOrder: 2,
      blocks: [
        { type: "text", heading: "What to expect", body: "Services last about an hour. Come as you are.\n\nKids check-in opens 15 minutes before each service." },
        { type: "serviceTimes", heading: "When and where" },
      ] as never,
    },
  ]);
  return t;
}
