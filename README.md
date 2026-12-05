# Graphic Oasis — website

Portfolio site for Graphic Oasis, built with Next.js (App Router) and Sanity CMS.

- `/` home (slogan + logo packages) · `/packages` (price calculator → WhatsApp) · `/portfolio` · `/contact` · `/services` · `/about`
- `/studio` — the content editor the client uses to change text, services, projects, packages, prices, add-ons and contact details.

The site works without Sanity: until a project is connected it shows the built-in content in `src/content/fallback.ts`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Connect Sanity (one time)

1. Create a free project at https://www.sanity.io/manage (dataset: `production`, public).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. In the Sanity project → **API → CORS origins**, add `http://localhost:3000` and the live site URL, both with **Allow credentials** ticked.
4. Log in and load the starting content:
   ```bash
   npx sanity login
   npm run seed
   ```
5. Invite the client under **Members** in sanity.io/manage. They edit at `https://<your-site>/studio`.

Published edits appear on the live site within about a minute (pages revalidate every 60 seconds).

## Where things live

| What | File |
|---|---|
| Content shapes | `src/content/types.ts` |
| Built-in / seed content | `src/content/fallback.ts` |
| CMS fields the client sees | `src/sanity/schemaTypes/` |
| Studio layout | `sanity.config.ts` |
| Calculator | `src/components/Calculator.tsx` |
| Styles (brand colours, Outfit) | `src/app/globals.css` |

Client guide for adding portfolio projects: `docs/how-to-add-a-project.md`.

## Package rules in the calculator

- Each logo package lists which add-ons can be bought with it and which are already included (editable per package in the Studio).
- With no logo package chosen, step 02 shows the stand-alone **stationery** packages (business card, letterhead, cover page) instead of add-ons, so nothing is charged twice.
- The logo package with a **badge** (currently Platinum, "Most Popular") is highlighted on the home and packages pages.
- "Per post" packages ask for a quantity; "Monthly" packages ask for a number of months.
