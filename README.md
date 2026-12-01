# TeddyPups U.A.E.

A storybook-style website for a Dubai teacup puppy boutique, built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run lint` – ESLint

## Structure

- `app/` – routes: home, `/puppies`, `/puppies/[slug]`, `/happy-families`, `/how-it-works`, `/faq`, `/contact`, `/gone-home`, plus `sitemap.ts`, `robots.ts`, the 404 page and the `enquiry` server action
- `components/` – `layout` (header, mobile menu, footer, WhatsApp bar), `home` (the eight home scenes), `puppies`, `ui`
- `data/` – puppies, family photos, FAQs and site settings
- `lib/` – filtering, WhatsApp links, puppy helpers
- `public/media`, `public/brand` – photos, videos and logo

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used in metadata and the sitemap |
| `DATABASE_URL` | Neon Postgres connection (enquiry storage, coming next). Without it, enquiries are logged to the server console. |
