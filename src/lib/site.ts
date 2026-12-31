/**
 * The site's public origin, used for canonical URLs, social previews,
 * robots.txt and the sitemap.
 *
 * Order: NEXT_PUBLIC_SITE_URL (set this once you have a custom domain)
 * → Vercel's production domain (set automatically by Vercel)
 * → localhost for development.
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (fromVercel ? `https://${fromVercel}` : "http://localhost:3000")
).replace(/\/+$/, "");
