/**
 * Seeds Sanity with the placeholder content from src/lib/fallback.ts,
 * uploading every image into the Sanity media library.
 *
 *   npm run seed
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN (Editor role) in .env.local.
 * Safe to re-run: documents use fixed IDs and are replaced, images are de-duplicated by Sanity.
 */
import { createClient } from "@sanity/client";
import {
  fallbackExperiences,
  fallbackHome,
  fallbackProperties,
  fallbackSettings,
  fallbackSuites,
  fallbackTestimonials,
} from "../src/lib/fallback";
import type { Img } from "../src/lib/types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local first.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-10-01",
  token,
  useCdn: false,
});

const cache = new Map<string, string>();
let keyN = 0;
const key = () => `k${(++keyN).toString(36)}${Math.random().toString(36).slice(2, 7)}`;

async function image(img?: Img | null, withKey = false) {
  if (!img?.url) return undefined;
  let assetId = cache.get(img.url);
  if (!assetId) {
    process.stdout.write(`  ↑ ${img.alt || img.url}\n`);
    const res = await fetch(img.url);
    if (!res.ok) throw new Error(`Download failed (${res.status}): ${img.url}`);
    const asset = await client.assets.upload("image", Buffer.from(await res.arrayBuffer()), {
      filename: `${(img.alt || "image").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`,
    });
    assetId = asset._id;
    cache.set(img.url, assetId);
  }
  return {
    ...(withKey ? { _key: key() } : {}),
    _type: "imageWithAlt",
    alt: img.alt,
    asset: { _type: "reference", _ref: assetId },
  };
}
const images = async (list?: Img[]) => Promise.all((list ?? []).map((i) => image(i, true)));
const keyed = <T extends object>(list?: T[]) => (list ?? []).map((o) => ({ _key: key(), ...o }));

async function main() {
  console.log("Seeding site settings…");
  const { ogImage, navigation, ...settings } = fallbackSettings;
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    ...settings,
    navigation: keyed(navigation),
    ogImage: await image(ogImage),
  });

  console.log("Seeding home page…");
  const h = fallbackHome;
  await client.createOrReplace({
    _id: "homePage",
    _type: "homePage",
    hero: { ...h.hero, slides: await images(h.hero.slides) },
    intro: { ...h.intro, stats: keyed(h.intro.stats) },
    house: { ...h.house, image: await image(h.house.image), insetImage: await image(h.house.insetImage) },
    suitesSection: h.suitesSection,
    experiencesSection: h.experiencesSection,
    wellness: { ...h.wellness, image: await image(h.wellness.image) },
    dining: { ...h.dining, image: await image(h.dining.image) },
    amenities: keyed(h.amenities),
    gallery: await images(h.gallery),
    testimonialsEyebrow: h.testimonialsEyebrow,
    propertiesSection: h.propertiesSection,
    newsletter: h.newsletter,
  });

  console.log("Seeding residences…");
  for (const [i, s] of fallbackSuites.entries()) {
    await client.createOrReplace({
      _id: `suite-${s.slug}`,
      _type: "suite",
      title: s.title,
      slug: { _type: "slug", current: s.slug },
      order: (i + 1) * 10,
      size: s.size,
      highlights: s.highlights,
      priceFrom: s.priceFrom,
      shortDescription: s.shortDescription,
      description: s.description,
      image: await image(s.image),
      gallery: await images(s.gallery),
      amenities: s.amenities,
    });
  }

  console.log("Seeding experiences…");
  for (const [i, e] of fallbackExperiences.entries()) {
    await client.createOrReplace({
      _id: `experience-${i + 1}`,
      _type: "experience",
      title: e.title,
      order: (i + 1) * 10,
      tag: e.tag,
      description: e.description,
      image: await image(e.image),
    });
  }

  console.log("Seeding guest quotes…");
  for (const [i, t] of fallbackTestimonials.entries()) {
    await client.createOrReplace({ _id: `testimonial-${i + 1}`, _type: "testimonial", order: (i + 1) * 10, ...t });
  }

  console.log("Seeding other properties…");
  for (const [i, p] of fallbackProperties.entries()) {
    await client.createOrReplace({
      _id: `property-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      _type: "property",
      name: p.name,
      order: (i + 1) * 10,
      category: p.category,
      location: p.location,
      description: p.description,
      priceFrom: p.priceFrom,
      image: await image(p.image),
      url: p.url,
    });
  }

  // Remove placeholder rooms from earlier seeds that no longer exist
  const keep = fallbackSuites.map((s) => `suite-${s.slug}`);
  await client.delete({ query: `*[_type == "suite" && _id match "suite-*" && !(_id in $keep)]`, params: { keep } });

  console.log("\n✓ Done. Open /studio to edit everything.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
