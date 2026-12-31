import { defineQuery } from "next-sanity";

// Every image is projected to a flat { url, alt, hotspot, lqip } shape
const img = `{ "url": asset->url, alt, hotspot, "lqip": asset->metadata.lqip }`;

export const settingsQuery = defineQuery(`*[_type == "siteSettings"][0]{
  ..., "ogImage": ogImage${img}
}`);

export const homeQuery = defineQuery(`*[_type == "homePage"][0]{
  hero{ ..., "slides": slides[]${img} },
  intro, suitesSection, experiencesSection, propertiesSection, amenities, testimonialsEyebrow, testimonialsHeading, reviewSummary, newsletter,
  house{ ..., "image": image${img}, "insetImage": insetImage${img} },
  wellness{ ..., "image": image${img} },
  dining{ ..., "image": image${img} },
  "gallery": gallery[]${img}
}`);

const suiteFields = `title, "slug": slug.current, size, highlights, priceFrom, shortDescription, description,
  "image": image${img}, "gallery": gallery[]${img}, amenities`;

export const suitesQuery = defineQuery(`*[_type == "suite" && defined(slug.current)] | order(order asc, title asc){ ${suiteFields} }`);
export const suiteQuery = defineQuery(`*[_type == "suite" && slug.current == $slug][0]{ ${suiteFields} }`);
export const suiteSlugsQuery = defineQuery(`*[_type == "suite" && defined(slug.current)].slug.current`);

export const experiencesQuery = defineQuery(`*[_type == "experience"] | order(order asc, title asc){
  title, tag, description, "image": image${img}
}`);

export const testimonialsQuery = defineQuery(`*[_type == "testimonial"] | order(order asc){ quote, author, source, rating, stayDetail }`);

export const propertiesQuery = defineQuery(`*[_type == "property" && defined(url)] | order(order asc, name asc){
  name, category, location, description, priceFrom, url, "image": image${img}
}`);
