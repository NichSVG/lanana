import { experience, property, suite, testimonial } from "./collections";
import { homePage } from "./homePage";
import { imageWithAlt } from "./objects";
import { siteSettings } from "./siteSettings";

export const schemaTypes = [imageWithAlt, siteSettings, homePage, suite, experience, testimonial, property];

/** Documents that exist exactly once (edited from the sidebar, never created/deleted). */
export const singletonTypes = new Set(["siteSettings", "homePage"]);
