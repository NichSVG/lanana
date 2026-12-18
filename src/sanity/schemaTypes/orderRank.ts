import { defineField } from "sanity";

export const orderRankField = defineField({
  name: "order",
  title: "Display order",
  type: "number",
  description: "Lower numbers appear first.",
  initialValue: 10,
});
