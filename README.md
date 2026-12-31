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

## 2. Deploy to Vercel

The project needs no `vercel.json`: Vercel detects Next.js and runs `npm run build`.

### Environment variables

`.env.vercel.production` (gitignored, on your machine only) holds the production values, including a freshly generated `SANITY_REVALIDATE_SECRET`. In Vercel → **Project → Settings → Environment Variables**, paste the file's contents and tick **Production** (and **Preview** if you want preview deployments to load content).

| Variable | Needed on Vercel | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | Sanity project to read from |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | Usually `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | yes | Sanity API date |
| `SANITY_REVALIDATE_SECRET` | yes | Verifies the publish webhook |
| `NEXT_PUBLIC_SITE_URL` | optional | Custom domain for canonical URLs and the sitemap. Without it, Vercel's production domain is used. |
| `SANITY_API_WRITE_TOKEN` | **no** | Only for `npm run seed` locally. Keep it off the host. |

Changing an environment variable on Vercel only takes effect after a redeploy.

### First deploy

Either way works:

- **From GitHub (recommended):** push this repo to GitHub, then in Vercel choose **Add New → Project**, import the repo, add the variables above and deploy. Every push to the main branch then redeploys.
- **From this machine:** run `npx vercel login`, then `npx vercel link`, add the variables, and run `npx vercel --prod`.

### After the first deploy (Sanity side)

1. **CORS:** sanity.io/manage → project → **API → CORS origins** → add `https://<your-domain>` with **Allow credentials** ticked, so `/studio` works on the live site. Add the custom domain too once you have one.
2. **Instant updates:** the site caches Sanity content for up to an hour. To show published changes right away, add a webhook in **API → Webhooks**:
   - URL: `https://<your-domain>/api/revalidate`
   - Dataset: `production`, trigger on create, update, delete
   - HTTP method: POST
   - Secret: the `SANITY_REVALIDATE_SECRET` value from `.env.vercel.production`
3. **Check:** publish a small change in `/studio` and reload the site. `https://<your-domain>/robots.txt` and `/sitemap.xml` should list the live domain.

### Before going live

- Set the **booking engine URL** in Site settings. Until then, "Check availability" shows a "coming soon" message.
- Replace the sample guest quotes, the placeholder photos and the room prices with real ones.
- The newsletter form only shows a thank-you message. Connect a mailing service before relying on it.
- Add a WhatsApp number in Site settings to show the floating WhatsApp button.

## Editing tips

- In headings, wrap a word in `*asterisks*` to set it in blue italic, e.g. `Quiet luxury, *beautifully* kept.` Press Enter to break a heading onto a new line.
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
