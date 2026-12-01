# TeddyPups U.A.E.

**Live URL:** https://insta-biz-web-puppyclone-assignment.vercel.app

A storybook-style website for a Dubai teacup puppy boutique: a day-to-night scrolling home page, a filterable puppy catalogue, puppy profiles with galleries and enquiry forms, and a small admin page for reading enquiries.

## Stack

- **Next.js 16** (App Router, Cache Components, Server Actions), **React 19**, **TypeScript**
- **Tailwind CSS v4**
- **Motion** + **Lenis** for scroll animation and smooth scrolling (respects `prefers-reduced-motion`)
- **Zod** for form validation
- **Neon Postgres** + **Drizzle ORM** (HTTP driver) for enquiries
- **Playwright** smoke tests, **ESLint**

## Structure

```
app/
  page.tsx                 home: eight stacked "sky" scenes
  puppies/                 catalogue (filters in the URL) and [slug] profiles
  happy-families/  how-it-works/  faq/  contact/  gone-home/
  admin/enquiries/         password-protected enquiry list
  actions/enquiry.ts       server action: validate, honeypot, save
  not-found.tsx  sitemap.ts  robots.ts  layout.tsx  globals.css
components/
  home/      scenes (Hero, MeetHallway + HallwayTrack, Paths, ChatJourney + ChatSteps, Passport, Dusk, Night, HomeScene)
  motion/    SmoothScroll, Reveal/InView, Mascot, PageCurtain, PlanePath, ScrollSun
  layout/    Header, MobileMenu, Footer, WhatsAppBar
  puppies/   PuppyCard, PuppyFilters, Gallery, EnquiryForm
  ui/        Button, Chip, Accordion, Lightbox, Icons, Decor, Teddy (mascot SVG)
data/        puppies, family photos, FAQs, site settings
db/          Drizzle schema + Neon client (ensureSchema creates the table if missing)
lib/         filters, WhatsApp links, puppy helpers, admin auth
proxy.ts     returns a real 404 for unknown /puppies/* slugs
tests/       Playwright smoke tests
public/      media (photos, videos) and brand assets
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Production | Neon Postgres connection string. Set automatically when Neon is connected to the Vercel project. Without it, enquiries are logged to the server console instead of saved. |
| `DATABASE_URL_UNPOOLED` | Optional | Used by `drizzle-kit` (`db:push`) if present. |
| `ADMIN_PASSWORD` | Optional | Turns on `/admin/enquiries`. Also signs the admin session cookie. Without it the page shows "Admin disabled". |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for metadata and the sitemap (defaults to the live domain). |

## Local setup

```bash
npm install
npm run dev          # http://localhost:3000
```

No database is needed locally: form submissions are validated and logged to the terminal. To work against the real database, pull the Vercel env vars first:

```bash
vercel env pull .env.local
npm run dev
```

`.env*` files are git-ignored.

### Database

The `enquiries` table is defined in `db/schema.ts`. On the first enquiry (or admin page load) each server instance runs an idempotent `CREATE TABLE IF NOT EXISTS`, so a fresh Neon database needs no manual step. To manage the schema with Drizzle instead:

```bash
npm run db:push      # needs DATABASE_URL (or DATABASE_URL_UNPOOLED) in the environment
npm run db:studio    # browse the data
```

## Deploying on Vercel

1. Import the GitHub repository in Vercel (framework: Next.js, default build settings).
2. Connect a Neon Postgres database from the Vercel Storage tab; this adds `DATABASE_URL` to Production and Preview.
3. Add `ADMIN_PASSWORD` under Project → Settings → Environment Variables.
4. Deploy. Visit `/admin/enquiries` and sign in to see submissions.

## Testing

```bash
npm run lint
npm run build
npx playwright install chromium   # once; or set PW_CHANNEL=chrome / msedge to use an installed browser
npm run test:e2e                  # starts the production server and runs tests/smoke.spec.ts
```

The smoke tests cover every route returning 200, real 404s for unknown pages and puppies, the filter chips updating (and restoring) the URL, and inline validation on both forms. They run on a desktop and a mobile viewport.
