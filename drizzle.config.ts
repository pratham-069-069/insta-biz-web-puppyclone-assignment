import { defineConfig } from "drizzle-kit";

// Used by `npm run db:push` / `db:studio`. Needs DATABASE_URL in the environment
// (e.g. `vercel env pull .env.local`, then run with that env loaded).
export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "",
  },
});
