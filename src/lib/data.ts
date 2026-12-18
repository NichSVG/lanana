import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/client";
import {
  fallbackExperiences,
  fallbackHome,
  fallbackProperties,
  fallbackSettings,
  fallbackSuites,
  fallbackTestimonials,
} from "./fallback";
import {
  experiencesQuery,
  homeQuery,
  propertiesQuery,
  settingsQuery,
  suiteQuery,
  suiteSlugsQuery,
  suitesQuery,
  testimonialsQuery,
} from "./queries";
import type { Experience, HomePage, Property, SiteSettings, Suite, Testimonial } from "./types";

/** Tag attached to every Sanity fetch; /api/revalidate invalidates it on publish. */
export const SANITY_TAG = "sanity";

async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(groq, params);
  } catch (err) {
    console.error("[sanity] fetch failed, using placeholder content:", err);
    return null;
  }
}

/** Merge a Sanity object over the fallback so half-filled documents never break the layout. */
function merge<T extends object>(fallback: T, data: Partial<T> | null): T {
  if (!data) return fallback;
  const out = { ...fallback } as Record<string, unknown>;
  for (const [k, v] of Object.entries(data)) {
    if (v === null || v === undefined || (Array.isArray(v) && v.length === 0)) continue;
    const fb = out[k];
    out[k] = fb && typeof fb === "object" && !Array.isArray(fb) && typeof v === "object" && !Array.isArray(v) ? merge(fb, v) : v;
  }
  return out as T;
}

const nonEmpty = <T,>(data: T[] | null, fallback: T[]) => (data && data.length ? data : fallback);

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return merge(fallbackSettings, await query<SiteSettings>(settingsQuery));
}

export async function getHome(): Promise<HomePage> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return merge(fallbackHome, await query<HomePage>(homeQuery));
}

export async function getSuites(): Promise<Suite[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return nonEmpty(await query<Suite[]>(suitesQuery), fallbackSuites);
}

export async function getSuite(slug: string): Promise<Suite | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  const suite = await query<Suite>(suiteQuery, { slug });
  if (suite) return suite;
  // Only fall back to placeholder suites while Sanity has no suites at all
  const slugs = await query<string[]>(suiteSlugsQuery);
  if (slugs?.length) return null;
  return fallbackSuites.find((s) => s.slug === slug) ?? null;
}

export async function getSuiteSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return nonEmpty(await query<string[]>(suiteSlugsQuery), fallbackSuites.map((s) => s.slug));
}

export async function getExperiences(): Promise<Experience[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return nonEmpty(await query<Experience[]>(experiencesQuery), fallbackExperiences);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return nonEmpty(await query<Testimonial[]>(testimonialsQuery), fallbackTestimonials);
}

export async function getProperties(): Promise<Property[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);
  return nonEmpty(await query<Property[]>(propertiesQuery), fallbackProperties);
}
