import { pgTable, text, timestamp, integer, jsonb, uuid, index, boolean, date, uniqueIndex } from "drizzle-orm/pg-core";
import type { Block } from "@/lib/blocks";
import type { ChurchSettings } from "@/lib/church-settings";

// A church (tenant). Every church-owned row in later phases carries tenant_id.
export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  status: text("status").notNull().default("setup"), // setup | live | paused
  planId: text("plan_id"),
  theme: text("theme").notNull().default("evergreen"),
  settings: jsonb("settings").$type<ChurchSettings>().notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Custom domains and subdomains that point at a church site.
export const domains = pgTable("domains", {
  host: text("host").primaryKey(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
});

export const staffUsers = pgTable("staff_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default(""),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(), // sha256 of the cookie token
  userId: uuid("user_id").notNull().references(() => staffUsers.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    form: text("form").notNull(), // consultation | contact | guide | newsletter | careers | neighbor-reach
    temperature: text("temperature").notNull(), // warm | cold
    firstName: text("first_name").notNull().default(""),
    lastName: text("last_name").notNull().default(""),
    email: text("email").notNull(),
    phone: text("phone").notNull().default(""),
    organization: text("organization").notNull().default(""),
    orgType: text("org_type").notNull().default(""),
    website: text("website").notNull().default(""),
    message: text("message").notNull().default(""),
    extra: jsonb("extra").$type<Record<string, string>>().notNull().default({}),
    status: text("status").notNull().default("new"), // new | contacted | qualified | won | lost | spam
    notes: text("notes").notNull().default(""),
    sourcePath: text("source_path").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("leads_created_idx").on(t.createdAt)],
);

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
  count: integer("count").notNull(),
});

// ---- Church site data. Every table carries tenant_id and every query filters by it. ----

export const churchUsers = pgTable(
  "church_users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    name: text("name").notNull().default(""),
    role: text("role").notNull().default("editor"), // owner | editor
    passwordHash: text("password_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("church_users_tenant_email").on(t.tenantId, t.email)],
);

export const churchSessions = pgTable("church_sessions", {
  id: text("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => churchUsers.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const pages = pgTable(
  "pages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(), // "home" is the homepage
    title: text("title").notNull(),
    blocks: jsonb("blocks").$type<Block[]>().notNull().default([]),
    published: boolean("published").notNull().default(true),
    navOrder: integer("nav_order"), // null = not in the menu
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("pages_tenant_slug").on(t.tenantId, t.slug)],
);

export const sermons = pgTable(
  "sermons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    preachedOn: date("preached_on").notNull(),
    speaker: text("speaker").notNull().default(""),
    series: text("series").notNull().default(""),
    scripture: text("scripture").notNull().default(""),
    videoUrl: text("video_url").notNull().default(""),
    audioUrl: text("audio_url").notNull().default(""),
    notes: text("notes").notNull().default(""),
  },
  (t) => [uniqueIndex("sermons_tenant_slug").on(t.tenantId, t.slug)],
);

export const events = pgTable(
  "events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }),
    location: text("location").notNull().default(""),
    description: text("description").notNull().default(""),
    capacity: integer("capacity"), // null = unlimited
    priceCents: integer("price_cents").notNull().default(0),
    registrationOpen: boolean("registration_open").notNull().default(true),
  },
  (t) => [uniqueIndex("events_tenant_slug").on(t.tenantId, t.slug)],
);

export const registrations = pgTable("registrations", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  eventId: uuid("event_id").notNull().references(() => events.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  quantity: integer("quantity").notNull().default(1),
  paymentId: uuid("payment_id"),
  checkedIn: boolean("checked_in").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const funds = pgTable("funds", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  active: boolean("active").notNull().default(true),
});

// Every money movement goes through the payments interface and is recorded here.
export const payments = pgTable("payments", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // gift | ticket
  amountCents: integer("amount_cents").notNull(),
  currency: text("currency").notNull().default("usd"),
  fundId: uuid("fund_id"),
  eventId: uuid("event_id"),
  frequency: text("frequency").notNull().default("once"), // once | monthly
  payerName: text("payer_name").notNull(),
  payerEmail: text("payer_email").notNull(),
  provider: text("provider").notNull(),
  providerRef: text("provider_ref").notNull().default(""),
  status: text("status").notNull(), // succeeded | failed
  testMode: boolean("test_mode").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
