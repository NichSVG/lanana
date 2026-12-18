# La Nana Residences

Luxury sister website to [Aralea Coliving](https://araleacoliving.com/), built with **Next.js 16** and **Sanity** (embedded Studio at `/studio`).

All text and images come from Sanity. Until Sanity has content, the site shows the placeholder content in `src/lib/fallback.ts`.

## 1. Connect Sanity (one time)

1. Create a free project at <https://www.sanity.io/manage>. Its dataset should be `production`.
2. Copy the **Project ID** into `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xy
   ```
3. In the project's **API → CORS origins**, add `http://localhost:3000` (and later your live domain), with *Allow credentials* ticked. This lets the embedded Studio log in.
4. In **API → Tokens**, create a token with **Editor** rights and put it in `.env.local` as `SANITY_API_WRITE_TOKEN`.
5. Load the placeholder content (images included) into Sanity:
   ```
   npm run seed
   ```
6. Run `npm run dev` and open <http://localhost:3000/studio>. From there you can edit the Home page, Site settings, Residences, Experiences and Guest quotes.

## 2. Instant updates after publishing (production)

The site caches Sanity content for up to an hour. To make published changes appear right away:

1. Set `SANITY_REVALIDATE_SECRET` to any long random string, both in `.env.local` and on your host.
2. In sanity.io/manage → **API → Webhooks**, add a webhook with:
   - URL: `https://<your-domain>/api/revalidate`
   - Trigger on: create, update, delete
   - Secret: the same value as `SANITY_REVALIDATE_SECRET`

## Editing tips

- In headings, wrap a word in `*asterisks*` to set it in gold italic, e.g. `Quiet luxury, *beautifully* kept.` Press Enter to break a heading onto a new line.
- Set a **hotspot** on each image so the important part stays in frame when the image is cropped.
- **Site settings → Booking engine URL**: the page the "Check Availability" and "Reserve this residence" buttons open, for example a Swiftbook or Staah link.
- **Site settings → Sister house** controls every link to Aralea: the nav, the sister-house section and the footer.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` / `npm start` | Make a production build and serve it |
| `npm run seed` | Upload the placeholder content into Sanity. Re-running it replaces those documents. |

## Structure

```
sanity.config.ts            Studio config (singletons, desk structure)
src/sanity/schemaTypes/     Content models
src/lib/queries.ts          GROQ queries
src/lib/data.ts             Cached fetchers with placeholder fallback
src/lib/fallback.ts         Placeholder content (also the seed source)
src/app/(site)/             Public website
src/app/studio/             Embedded Sanity Studio
src/app/api/revalidate/     Webhook for on-publish cache refresh
design/mockup.html          Original static design mockup
```
