import { CommentIcon } from "@sanity/icons/Comment";
import { SparklesIcon } from "@sanity/icons/Sparkles";
import { HomeIcon } from "@sanity/icons/Home";
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { orderRankField } from "./orderRank";
import { defineArrayMember, defineField, defineType } from "sanity";

export const suite = defineType({
  name: "suite",
  title: "Room type",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    orderRankField,
    defineField({ name: "size", title: "Size (m²)", type: "number" }),
    defineField({ name: "highlights", title: "Card highlights", type: "array", of: [{ type: "string" }], description: "2–3 short facts shown on the card, e.g. King bed" }),
    defineField({ name: "priceFrom", title: "Price from (IDR / night)", type: "number" }),
    defineField({ name: "shortDescription", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Full description", type: "array", of: [{ type: "text", rows: 4 }] }),
    defineField({ name: "image", title: "Main image", type: "imageWithAlt", validation: (r) => r.required() }),
    defineField({ name: "gallery", type: "array", of: [defineArrayMember({ type: "imageWithAlt" })] }),
    defineField({ name: "amenities", title: "Included", type: "array", of: [{ type: "string" }] }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "priceFrom", media: "image" }, prepare: ({ title, subtitle, media }) => ({ title, subtitle: subtitle ? `From IDR ${Number(subtitle).toLocaleString("id-ID")}` : "", media }) },
});

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  icon: SparklesIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    orderRankField,
    defineField({ name: "tag", title: "Small tag on image", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "image", type: "imageWithAlt", validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "tag", media: "image" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Guest quote",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({ name: "quote", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "author", type: "string" }),
    defineField({ name: "source", type: "string", description: "e.g. Google Review, Tripadvisor" }),
    defineField({
      name: "rating",
      title: "Star rating",
      type: "number",
      options: { list: [5, 4, 3, 2, 1] },
      validation: (r) => r.min(1).max(5),
    }),
    defineField({ name: "stayDetail", title: "Stay details", type: "string", description: "e.g. Couple · Deluxe Pool Access · March 2027" }),
    orderRankField,
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "quote", author: "author", rating: "rating" },
    prepare: ({ title, author, rating }) => ({ title, subtitle: [rating ? "★".repeat(rating) : "", author].filter(Boolean).join("  ") }),
  },
});

export const property = defineType({
  name: "property",
  title: "Other property",
  type: "document",
  icon: EarthGlobeIcon,
  description: "Other hotels in the group, e.g. Aralea Coliving. Each links out to its own website.",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    orderRankField,
    defineField({ name: "category", title: "Type", type: "string", description: "e.g. Coliving · Budget-friendly" }),
    defineField({ name: "location", type: "string", description: "e.g. Denpasar, Bali" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "priceFrom", title: "Price from (IDR / night)", type: "number" }),
    defineField({ name: "image", type: "imageWithAlt", validation: (r) => r.required() }),
    defineField({ name: "url", title: "Website", type: "url", validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "location", media: "image" } },
});
