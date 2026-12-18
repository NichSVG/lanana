/**
 * Embedded Sanity Studio, served at /studio.
 * Editors log in with their Sanity account to manage every image and text on the site.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
