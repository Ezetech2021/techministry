import { pgTable, text, timestamp, integer, jsonb, uuid, index } from "drizzle-orm/pg-core";

// A church (tenant). Every church-owned row in later phases carries tenant_id.
export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  status: text("status").notNull().default("setup"), // setup | live | paused
  planId: text("plan_id"),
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
