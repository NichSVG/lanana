import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "brand", title: "Brand", default: true },
    { name: "booking", title: "Booking" },
    { name: "contact", title: "Contact" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "name", title: "Brand name", type: "string", group: "brand", validation: (r) => r.required() }),
    defineField({ name: "tagline", title: "Tagline under logo", type: "string", group: "brand" }),
    defineField({ name: "footerBlurb", title: "Footer blurb", type: "text", rows: 3, group: "brand" }),
    defineField({ name: "operator", title: "Operated by", type: "string", group: "brand" }),
    defineField({
      name: "navigation",
      title: "Main navigation",
      type: "array",
      group: "brand",
      of: [
        defineArrayMember({
          type: "object",
          name: "navLink",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string", description: "e.g. #suites or /suites/pool-villa" }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
    }),

    defineField({ name: "reserveLabel", title: "Reserve button label", type: "string", group: "booking" }),
    defineField({
      name: "bookingUrl",
      title: "Booking engine URL",
      type: "url",
      group: "booking",
      description: "Where 'Check availability' sends guests. Leave empty to show a message instead.",
    }),

    defineField({ name: "address", type: "text", rows: 3, group: "contact" }),
    defineField({ name: "phone", type: "string", group: "contact" }),
    defineField({ name: "whatsapp", title: "WhatsApp number (digits, with country code)", type: "string", group: "contact" }),
    defineField({ name: "email", type: "string", group: "contact" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url", group: "contact" }),

    defineField({
      name: "groupName",
      title: "Group / company name",
      type: "string",
      group: "brand",
      description: "Shown in the footer, e.g. 'A Swarna Management property'.",
    }),

    defineField({ name: "seoTitle", title: "SEO title", type: "string", group: "seo" }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 3, group: "seo" }),
    defineField({ name: "ogImage", title: "Social share image", type: "imageWithAlt", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
