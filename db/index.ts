import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;

/** Raw Neon HTTP client, or null when no database is configured (local dev). */
const sql = url ? neon(url) : null;

/** Drizzle client over Neon's HTTP driver, or null without DATABASE_URL. */
export const db = sql ? drizzle({ client: sql, schema }) : null;

export const hasDatabase = Boolean(db);

let schemaReady: Promise<void> | null = null;

/**
 * Creates the enquiries table if it doesn't exist. Runs at most once per
 * server instance; a failure clears the cache so the next request retries.
 */
export function ensureSchema() {
  if (!sql) return Promise.resolve();
  schemaReady ??= sql
    .query(schema.CREATE_ENQUIRIES_SQL)
    .then(() => undefined)
    .catch((err) => {
      schemaReady = null;
      throw err;
    });
  return schemaReady;
}
