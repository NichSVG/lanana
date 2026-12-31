export type Img = {
  url: string;
  alt?: string;
  hotspot?: { x: number; y: number } | null;
  lqip?: string | null;
};

export type Section = { eyebrow?: string; heading?: string; body?: string };

export type SiteSettings = {
  name: string;
  tagline?: string;
  footerBlurb?: string;
  operator?: string;
  navigation?: { label: string; href: string }[];
  reserveLabel?: string;
  bookingUrl?: string;
  address?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  instagram?: string;
  groupName?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: Img | null;
};

export type HomePage = {
  hero: { eyebrow?: string; heading?: string; subheading?: string; slides: Img[] };
  intro: { eyebrow?: string; heading?: string; body?: string[]; stats?: { value: string; suffix?: string; label: string }[] };
  house: { eyebrow?: string; heading?: string; body?: string[]; image?: Img | null; insetImage?: Img | null; linkLabel?: string };
  suitesSection: Section;
  experiencesSection: Section;
  wellness: Section & { image?: Img | null; buttonLabel?: string };
  dining: { eyebrow?: string; heading?: string; body?: string[]; image?: Img | null; linkLabel?: string };
  amenities?: { title: string; body: string }[];
  gallery?: Img[];
  testimonialsEyebrow?: string;
  testimonialsHeading?: string;
  reviewSummary?: { score?: number; count?: number; source?: string; url?: string } | null;
  propertiesSection: Section;
  newsletter: { eyebrow?: string; heading?: string };
};

export type Suite = {
  title: string;
  slug: string;
  size?: number;
  highlights?: string[];
  priceFrom?: number;
  shortDescription?: string;
  description?: string[];
  image: Img;
  gallery?: Img[];
  amenities?: string[];
};

export type Experience = { title: string; tag?: string; description?: string; image: Img };
export type Testimonial = { quote: string; author?: string; source?: string; rating?: number; stayDetail?: string };
export type Property = {
  name: string;
  category?: string;
  location?: string;
  description?: string;
  priceFrom?: number;
  image: Img;
  url: string;
};
