import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Nav, Reveal, Toaster } from "@/components/client";
import { getProperties, getSettings } from "@/lib/data";
import "../globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-sans" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: s.seoTitle || s.name, template: `%s — ${s.name}` },
    description: s.seoDescription,
    openGraph: s.ogImage?.url ? { images: [s.ogImage.url] } : undefined,
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const [settings, properties] = await Promise.all([getSettings(), getProperties()]);
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="veil" aria-hidden>
          <span>{settings.name.toUpperCase()}</span>
        </div>
        <Nav settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} properties={properties} />
        <Toaster />
        <Reveal />
      </body>
    </html>
  );
}
