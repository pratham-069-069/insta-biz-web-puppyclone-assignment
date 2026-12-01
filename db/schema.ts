import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  /** "contact" (letter form) or "puppy" (enquiry on a puppy page). */
  source: text("source").$type<"contact" | "puppy">().notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  area: text("area"),
  puppyId: text("puppy_id"),
  message: text("message"),
  userAgent: text("user_agent"),
});

export type Enquiry = typeof enquiries.$inferSelect;
export type NewEnquiry = typeof enquiries.$inferInsert;

/**
 * Same table as plain SQL, run idempotently before the first insert on each
 * server instance (see ensureSchema in db/index.ts). Keep in sync with the
 * Drizzle definition above; `npm run db:push` does the same from a dev machine.
 */
export const CREATE_ENQUIRIES_SQL = `
CREATE TABLE IF NOT EXISTS enquiries (
  id serial PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  source text NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  area text,
  puppy_id text,
  message text,
  user_agent text
)`;
