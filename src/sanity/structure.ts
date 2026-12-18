import { CogIcon } from "@sanity/icons/Cog";
import { CommentIcon } from "@sanity/icons/Comment";
import { HomeIcon } from "@sanity/icons/Home";
import { SparklesIcon } from "@sanity/icons/Sparkles";
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("La Nana")
    .items([
      S.listItem().title("Home page").icon(HomeIcon).child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem().title("Site settings").icon(CogIcon).child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("suite").title("Rooms"),
      S.documentTypeListItem("experience").title("Activities").icon(SparklesIcon),
      S.documentTypeListItem("testimonial").title("Guest quotes").icon(CommentIcon),
      S.divider(),
      S.documentTypeListItem("property").title("Our properties").icon(EarthGlobeIcon),
    ]);
