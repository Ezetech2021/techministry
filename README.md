# TechMinistry

Church and ministry website platform. Phase 1 contains the foundation (database, staff sign-in, domain routing) and the TechMinistry sales site with lead capture and a staff lead inbox. The architecture and build phases are described in the approved architecture report.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then set ADMIN_EMAIL and ADMIN_PASSWORD
npm run dev                  # http://localhost:3000
```

No database setup is needed for local work. With `DATABASE_URL` empty, the app uses an embedded Postgres (PGlite) stored in `.data/`. Set `DATABASE_URL` to a hosted Postgres for staging and production. Tables are created automatically on first start.

The first staff account is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when no staff user exists. Sign in at `/admin`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (domain routing, form validation, spam checks) |

## How it is organized

- `src/config/site.ts`: company details, contact info, and the five plans with prices. **Edit this file to change names, phone numbers, and prices.** Plan prices are final.
- `src/content/`: marketing copy, designs, blog posts, help articles, guides, and videos.
- `src/app/(marketing)/`: every public page of the sales site.
- `src/app/admin/`: staff sign-in and the lead inbox (status and notes per lead).
- `src/app/sites/[host]/`: church sites. Middleware sends any domain that isn't a TechMinistry domain here. Phase 2 replaces the placeholder with the church site renderer.
- `src/middleware.ts` and `src/lib/tenant.ts`: domain routing, plus redirects from old title-case paths such as `/Pricing`.
- `src/lib/leads.ts`: the lead form handler. Each submission is validated, checked for spam (hidden field, time on page, real interaction), rate limited, saved, and optionally sent to `LEAD_WEBHOOK_URL`.
- `src/db/`: database schema and connection.

## Placeholders to replace before launch

Search the code for `PLACEHOLDER`. The main ones are the final domain, address, legal name, team, company story, job openings, legal pages, and the sample reviews (marked "Sample" on the site).

## Not in Phase 1

Payments (the provider is on hold), email sending, the client portal, and the church site builder come in later phases.

## Church websites (Phase 2)

Each church gets a site at `<slug>.TENANT_BASE_DOMAIN` (or its own domain) with pages built from
sections, sermons, events with registration, and online giving.

Try it locally:

1. Start with `MARKETING_HOSTS=localhost:3000 TENANT_BASE_DOMAIN=localhost npm run dev`.
2. Sign in at http://localhost:3000/admin and open **Churches** to create one. A temporary
   password for the church's editor is shown once.
3. Visit `http://<slug>.localhost:3000` for the public site and `/admin` there for the editor.

Payments run through `src/lib/payments`. Until a provider is chosen, the test provider records
gifts and tickets and charges nothing; every screen says so.

## Deploying to Cloudflare Workers

The app runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`).
Cloudflare has no Postgres of its own, so use a hosted Postgres such as Neon (free tier works).

1. Create a Postgres database and copy its connection string.
2. Cloudflare dashboard → Workers & Pages → Create → Import a repository → this repo.
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
3. In the Worker's Settings → Variables and Secrets, add secrets `DATABASE_URL`,
   `SESSION_SECRET` (any long random string), `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
   Plain settings (`MARKETING_HOSTS`, `TENANT_BASE_DOMAIN`) live in `wrangler.jsonc`.
4. Optional: put the database behind Hyperdrive and uncomment the `hyperdrive` binding.

Church sites need a real domain with a wildcard route (`*.TENANT_BASE_DOMAIN/*`); the
`workers.dev` address always shows the sales site.

Test the Worker locally: put the same values in `.dev.vars`, then `npm run cf:preview`.
