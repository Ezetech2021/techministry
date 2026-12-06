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

- `src/config/site.ts`: company details, contact info, and the five plans with prices. **Edit this file to change names, phone numbers, and prices.**
- `src/content/`: marketing copy, designs, blog posts, help articles, guides, and videos.
- `src/app/(marketing)/`: every public page of the sales site.
- `src/app/admin/`: staff sign-in and the lead inbox (status and notes per lead).
- `src/app/sites/[host]/`: church sites. Middleware sends any domain that isn't a TechMinistry domain here. Phase 2 replaces the placeholder with the church site renderer.
- `src/middleware.ts` and `src/lib/tenant.ts`: domain routing, plus redirects from old title-case paths such as `/Pricing`.
- `src/lib/leads.ts`: the lead form handler. Each submission is validated, checked for spam (hidden field, time on page, real interaction), rate limited, saved, and optionally sent to `LEAD_WEBHOOK_URL`.
- `src/db/`: database schema and connection.

## Placeholders to replace before launch

Search the code for `PLACEHOLDER`. The main ones are the final domain, phone numbers, address, legal name, team, company story, job openings, legal pages, and the sample reviews (marked "Sample" on the site). Prices start at placeholder figures in `src/config/site.ts`.

## Not in Phase 1

Payments (the provider is on hold), email sending, the client portal, and the church site builder come in later phases.
