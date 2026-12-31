import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Nav, Reveal, Toaster } from "@/components/client";
import { Effects, MobileBookBar } from "@/components/interactive";
import { Logo, formatIDR } from "@/components/ui";
import { getProperties, getSettings, getSuites } from "@/lib/data";
import "../globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-sans" });

export const viewport: Viewport = {
  themeColor: "#0e1c26",
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: s.seoTitle || s.name, template: `%s — ${s.name}` },
    description: s.seoDescription,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: s.name,
      url: "/",
      images: s.ogImage?.url ? [s.ogImage.url] : undefined,
    },
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const [settings, properties, rooms] = await Promise.all([getSettings(), getProperties(), getSuites()]);
  const prices = rooms.map((r) => r.priceFrom).filter((p): p is number => !!p);
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="veil" aria-hidden>
          <Logo variant="white" alt="" priority />
        </div>
        <Nav settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} properties={properties} />
        <MobileBookBar
          label={settings.reserveLabel || "Book Now"}
          fromText={prices.length ? `From ${formatIDR(Math.min(...prices))} / night` : undefined}
          whatsapp={settings.whatsapp}
        />
        <Toaster />
        <Effects />
        <Reveal />
      </body>
    </html>
  );
}
