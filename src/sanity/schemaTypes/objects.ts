import { defineField, defineType } from "sanity";

/** Image with required alt text and hotspot/crop enabled. */
export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alternative text",
      type: "string",
      description: "Describe the image for screen readers and SEO.",
    }),
  ],
});

/** Shared "heading" helper: wrap words in *asterisks* to set them in blue italic. */
export const headingField = (name = "heading", title = "Heading") =>
  defineField({
    name,
    title,
    type: "string",
    description: "Wrap a word in *asterisks* to render it in blue italic, e.g. Quiet luxury, *beautifully* kept.",
  });

export const eyebrowField = defineField({
  name: "eyebrow",
  title: "Eyebrow (small label above heading)",
  type: "string",
  // No longer shown on the site: the design leads with the heading itself.
  hidden: true,
});

export const paragraphsField = (name = "body", title = "Paragraphs") =>
  defineField({ name, title, type: "array", of: [{ type: "text", rows: 4 }] });
