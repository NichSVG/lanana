import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";
import { eyebrowField, headingField, paragraphsField } from "./objects";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "intro", title: "Intro" },
    { name: "house", title: "The House" },
    { name: "sections", title: "Rooms & Activities" },
    { name: "wellness", title: "Wellness" },
    { name: "dining", title: "Dining & Amenities" },
    { name: "gallery", title: "Gallery & Quotes" },
    { name: "properties", title: "Our properties" },
    { name: "newsletter", title: "Newsletter" },
  ],
  fields: [
    defineField({
      name: "hero",
      type: "object",
      group: "hero",
      fields: [
        eyebrowField,
        headingField(),
        defineField({ name: "subheading", type: "text", rows: 2 }),
        defineField({
          name: "slides",
          title: "Slideshow images",
          type: "array",
          of: [defineArrayMember({ type: "imageWithAlt" })],
          validation: (r) => r.min(1),
        }),
      ],
    }),

    defineField({
      name: "intro",
      type: "object",
      group: "intro",
      fields: [
        eyebrowField,
        headingField(),
        paragraphsField(),
        defineField({
          name: "stats",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "stat",
              fields: [
                defineField({ name: "value", type: "string" }),
                defineField({ name: "suffix", type: "string", description: "Optional small text, e.g. m²" }),
                defineField({ name: "label", type: "string" }),
              ],
              preview: { select: { title: "value", subtitle: "label" } },
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "house",
      title: "The House",
      type: "object",
      group: "house",
      fields: [
        eyebrowField,
        headingField(),
        paragraphsField(),
        defineField({ name: "image", type: "imageWithAlt" }),
        defineField({ name: "insetImage", title: "Small overlapping image", type: "imageWithAlt" }),
        defineField({ name: "linkLabel", type: "string" }),
      ],
    }),

    defineField({
      name: "suitesSection",
      title: "Rooms section",
      type: "object",
      group: "sections",
      fields: [eyebrowField, headingField(), defineField({ name: "body", type: "text", rows: 3 })],
    }),
    defineField({
      name: "experiencesSection",
      title: "Activities section",
      type: "object",
      group: "sections",
      fields: [eyebrowField, headingField(), defineField({ name: "body", type: "text", rows: 3 })],
    }),

    defineField({
      name: "wellness",
      type: "object",
      group: "wellness",
      fields: [
        eyebrowField,
        headingField(),
        defineField({ name: "body", type: "text", rows: 3 }),
        defineField({ name: "image", type: "imageWithAlt" }),
        defineField({ name: "buttonLabel", type: "string" }),
      ],
    }),

    defineField({
      name: "dining",
      type: "object",
      group: "dining",
      fields: [
        eyebrowField,
        headingField(),
        paragraphsField(),
        defineField({ name: "image", type: "imageWithAlt" }),
        defineField({ name: "linkLabel", type: "string" }),
      ],
    }),
    defineField({
      name: "amenities",
      type: "array",
      group: "dining",
      of: [
        defineArrayMember({
          type: "object",
          name: "amenity",
          fields: [defineField({ name: "title", type: "string" }), defineField({ name: "body", type: "text", rows: 2 })],
        }),
      ],
    }),

    defineField({
      name: "gallery",
      type: "array",
      group: "gallery",
      description: "Five images work best for the mosaic layout.",
      of: [defineArrayMember({ type: "imageWithAlt" })],
    }),
    defineField({ name: "testimonialsEyebrow", title: "Guest quotes label", type: "string", group: "gallery", hidden: true }),
    defineField({ ...headingField("testimonialsHeading", "Guest quotes heading"), group: "gallery" }),
    defineField({
      name: "reviewSummary",
      title: "Review score badge",
      type: "object",
      group: "gallery",
      description: "Optional. Fill in once you have real reviews, e.g. 4.8 from 120 Google reviews. Leave empty to hide the badge.",
      fields: [
        defineField({ name: "score", title: "Score (out of 5)", type: "number", validation: (r) => r.min(0).max(5) }),
        defineField({ name: "count", title: "Number of reviews", type: "number" }),
        defineField({ name: "source", type: "string", description: "e.g. Google, Tripadvisor, Booking.com" }),
        defineField({ name: "url", title: "Link to reviews", type: "url" }),
      ],
    }),

    defineField({
      name: "propertiesSection",
      title: "Our properties section",
      type: "object",
      group: "properties",
      description: "The properties themselves are managed under 'Our properties' in the sidebar.",
      fields: [eyebrowField, headingField(), defineField({ name: "body", type: "text", rows: 3 })],
    }),

    defineField({
      name: "newsletter",
      type: "object",
      group: "newsletter",
      fields: [eyebrowField, headingField()],
    }),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});
