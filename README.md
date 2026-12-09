# Website 2027

New portfolio site for Rojin Rokhosh. Dark theme.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. All fonts are self-hosted with Fontsource.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home dashboard: about, three projects, social links, project of the month, menu |
| `/portfolio` | All 9 projects as cards, with filters |
| `/work/starcks` | Starcks: The Game, full flow, icons, mascots and jerseys, web app, brand book |
| `/work/mellow` | Mellow PMU: proposals, logo, pictogram, color, type, social, merch, website |
| `/work/lumen` | Lumen: idea, proposals, color, type, applications |
| `/work/miya` | Miya Medicina Estetica: proposals, color, type, social, clinic, website |
| `/work/alibrandi` | Studio Alibrandi: final design, palette, type, audit, handoff deck |
| `/work/giorgelle` | Giorgelle: final design, palette, type, audit, handoff deck |
| `/work/aura` | Aura Medical Clinic: brand, social, design system, live site |
| `/work/deriv` | Deriv: brand book, before and after, icons, illustrations, marketing |
| `/work/safarestan` | Safarestan: website, app, marketing, results |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## How the pages are made

The pages come from the design files in `design/` (the Claude Design mockup, updated with the Figma edits of December 2026).

1. `design/*.dc.html` is the source for each page: markup, styles and the small state logic for the interactions (palette hover and tints, proposal toggles, deck slides, website tabs, Lumen pointer light, home menu, portfolio filters).
2. `scripts/dc2tsx.py` converts each file into a React client component in `components/pages/`.
3. `design/image-map.json` maps each image in the design to its file in `public/images/`.

To change a page, edit its file in `design/` and run:

```bash
python3 scripts/dc2tsx.py design design/image-map.json
```

Do not edit `components/pages/*.tsx` by hand: the script writes over them.

`lib/dc.ts` holds the small runtime (state hook and helpers). `lib/projects.ts` holds the project routes and page titles.

## Open items

- Years are still `[YEAR]` on Lumen, Miya, Alibrandi, Giorgelle and Aura.
- Resume, Contact, About and Beyond Design links go to `#`. They need their pages or files.

## Analytics and cookies

- Set `NEXT_PUBLIC_MIXPANEL_TOKEN` (see `.env.example`). Without it, no analytics code runs.
- Mixpanel loads only after the visitor accepts analytics in the cookie banner (`components/site/CookieBanner.tsx`, `lib/consent.ts`). It uses the EU data centre and does not keep IP addresses.
- Track an event with `track('Event name', { ...props })` from `lib/consent.ts`; it does nothing without consent.
- The privacy and cookie policy is at `/privacy` (`components/pages/Privacy.tsx`). Update it when you add a form service or new tools.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import `rojinroo213-png/Website_2027`.
2. Framework preset: **Next.js** (found by itself). Keep the default build command and output.
3. Under **Environment Variables**, add `NEXT_PUBLIC_MIXPANEL_TOKEN` with your Mixpanel project token (optional; without it analytics stays off).
4. Deploy. Every push to `main` then deploys to production, and every pull request gets a preview link.
5. To use rojinrokhosh.com, add it under **Settings → Domains** and follow the DNS steps Vercel shows.

## SEO

- Titles, descriptions, canonical URLs, Open Graph data, breadcrumbs and JSON-LD for every page live in `lib/seo.ts`. Breadcrumb names live in `lib/routes.ts`.
- Each page file renders `<JsonLd path="…" />`. Home has WebSite, Person and ProfessionalService (a LocalBusiness type); inner pages have BreadcrumbList; case studies add CreativeWork.
- `app/sitemap.ts`, `app/robots.ts` and `app/manifest.ts` generate `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest`. `public/llms.txt` describes the site for AI tools.
- A new case study needs: a page in `app/work/<slug>/page.tsx`, an entry in `PROJECTS` (`lib/seo.ts`), a name in `CRUMB` (`lib/routes.ts`) and a line in `public/llms.txt`.
- Italian text (`lib/it.json`, `lib/legacy-it.ts`) is a separate chunk that only Italian visitors download.
