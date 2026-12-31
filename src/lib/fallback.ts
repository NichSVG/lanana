/**
 * Placeholder (mock) content.
 *
 * - Shown on the site while Sanity has no content yet (or isn't configured).
 * - `npm run seed` uploads exactly this content into Sanity, so editors start
 *   from a filled-in Studio and simply replace the images and text.
 *
 * Positioning: a stylish 3–4 star boutique hotel in Denpasar — a step up from
 * Aralea Coliving (budget/coliving), not an ultra-luxury resort.
 */
import type { Experience, HomePage, Img, Property, SiteSettings, Suite, Testimonial } from "./types";

const u = (id: string, alt: string, w = 1800): Img => ({
  url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`,
  alt,
});

export const fallbackSettings: SiteSettings = {
  name: "La Nana",
  tagline: "Boutique Hotel · Bali",
  footerBlurb: "A boutique hotel in the heart of Denpasar — stylish rooms, a pool courtyard and a rooftop that catches the sunset.",
  operator: "Swarna Management",
  groupName: "A Swarna Management property",
  navigation: [
    { label: "Rooms", href: "/#rooms" },
    { label: "Facilities", href: "/#facilities" },
    { label: "Dining", href: "/#dining" },
    { label: "Explore", href: "/#explore" },
    { label: "Our Properties", href: "/#properties" },
  ],
  reserveLabel: "Book Now",
  bookingUrl: "",
  address: "Jl. Marlboro, Pemecutan Klod\nDenpasar Barat, Bali 80119",
  phone: "",
  whatsapp: "",
  email: "",
  instagram: "https://www.instagram.com/araleacoliving",
  seoTitle: "La Nana — Boutique Hotel in Denpasar, Bali",
  seoDescription:
    "Stylish boutique hotel in Denpasar, Bali with a pool courtyard, rooftop bar and comfortable rooms. From the team behind Aralea Coliving.",
  ogImage: null,
};

export const fallbackHome: HomePage = {
  hero: {
    eyebrow: "Boutique Hotel · Denpasar, Bali",
    heading: "Stay in style,\nin the *heart* of Bali.",
    subheading: "Thoughtfully designed rooms, a calm pool courtyard and warm Balinese hospitality — minutes from everything Denpasar has to offer.",
    slides: [
      u("photo-1566073771259-6a8506099945", "Hotel pool courtyard", 2400),
      u("photo-1582719508461-905c673771fd", "Deluxe room in tropical light", 2400),
      u("photo-1571896349842-33c89424de2d", "Pool framed by palms", 2400),
    ],
  },
  intro: {
    eyebrow: "Welcome to La Nana",
    heading: "Comfort, character and *calm* — without the resort price tag.",
    body: [
      "La Nana is a boutique hotel from Swarna Management, the team behind Aralea Coliving. We've taken everything guests love about Aralea — the friendly team, the central location, the easy-going feel — and added more space, more polish and more of the little touches that make a stay memorable.",
      "Expect natural materials, soft linens, rain showers and a pool you'll actually want to spend the afternoon by. Whether you're in Bali for business, a family visit or a long weekend, La Nana is an easy, comfortable base.",
    ],
    stats: [
      { value: "24", label: "Rooms & suites" },
      { value: "32", suffix: "m²", label: "Average room" },
      { value: "25", suffix: "min", label: "To the airport" },
      { value: "24h", label: "Front desk" },
    ],
  },
  house: {
    eyebrow: "The Hotel",
    heading: "Built around a *pool* courtyard.",
    body: [
      "Every room looks onto greenery or the pool. Mornings start with breakfast by the water; evenings end on the rooftop with a cold drink and the sunset over Denpasar.",
      "Tucked away from the main road, La Nana is quiet at night yet close to shopping, local warungs and the main routes to Kuta, Sanur and Ubud.",
    ],
    image: u("photo-1520250497591-112f2f40a3f4", "Pool and courtyard", 1400),
    insetImage: u("photo-1537996194471-e657df975ab4", "Balinese temple detail", 700),
    linkLabel: "Explore the area",
  },
  suitesSection: {
    eyebrow: "Rooms & Suites",
    heading: "Find your *room*.",
    body: "All rooms include breakfast, air conditioning, a smart TV, fast Wi-Fi, a rain shower and daily housekeeping.",
  },
  experiencesSection: {
    eyebrow: "Explore Bali",
    heading: "Easy days *out*.",
    body: "Our front desk can arrange tours, drivers and activities around the island. Scroll to see a few favourites →",
  },
  wellness: {
    eyebrow: "Massage & Relax",
    heading: "Unwind the *Balinese* way.",
    body: "Traditional Balinese massage and reflexology in our treatment room, or in the comfort of your own room. Book at the front desk.",
    image: u("photo-1544161515-4ab6ce6db874", "Balinese massage", 2400),
    buttonLabel: "Book a Massage",
  },
  dining: {
    eyebrow: "Café & Rooftop",
    heading: "Good food, *great* views.",
    body: [
      "Our café serves a generous breakfast each morning and a relaxed all-day menu of Indonesian favourites and Western comfort food.",
      "As the sun goes down, head up to the rooftop for fresh juices, coffee, cocktails and cold Bintang with a view across the city.",
    ],
    image: u("photo-1517248135467-4c7edcad34c4", "Café interior", 1400),
    linkLabel: "See the menu",
  },
  amenities: [
    { title: "Swimming Pool", body: "A courtyard pool with sun loungers, open from early morning until late evening." },
    { title: "Rooftop Bar", body: "Sunset drinks and light bites with views across Denpasar." },
    { title: "Café & Breakfast", body: "Daily breakfast included, plus an all-day menu and room service." },
    { title: "Work Lounge", body: "A quiet corner with fast Wi-Fi and a small meeting room for remote work." },
    { title: "Airport Transfers", body: "Comfortable pick-up and drop-off, arranged on request." },
    { title: "Secure Parking", body: "On-site parking with 24-hour security and CCTV." },
  ],
  gallery: [
    u("photo-1602002418082-a4443e081dd1", "Hotel exterior", 1200),
    u("photo-1584132967334-10e028bd69f7", "Pool deck", 1000),
    u("photo-1600011689032-8b628b8a8747", "Bathroom detail", 800),
    u("photo-1631049307264-da0ec9d70304", "Bedroom", 1000),
    u("photo-1559599101-f09722fb4948", "Breakfast", 800),
  ],
  testimonialsEyebrow: "What Guests Say",
  testimonialsHeading: "Stories from our *guests*.",
  reviewSummary: null,
  propertiesSection: {
    eyebrow: "Our Properties",
    heading: "More places to *stay* with us.",
    body: "La Nana is part of the Swarna Management family. Looking for something different? Discover our other properties in Bali.",
  },
  newsletter: { eyebrow: "Stay in Touch", heading: "Offers & news, *straight* to your inbox." },
};

export const fallbackSuites: Suite[] = [
  {
    title: "Deluxe Room",
    slug: "deluxe-room",
    size: 28,
    highlights: ["Queen or twin", "Garden view"],
    priceFrom: 650000,
    shortDescription: "A bright, comfortable room with everything you need for a restful stay.",
    description: [
      "Our Deluxe Room combines warm timber, soft linens and a calming palette of green and sand. A comfortable queen bed (or twin beds on request), a work desk and a rain shower make it ideal for both short and longer stays.",
    ],
    image: u("photo-1590490360182-c33d57733427", "Deluxe Room", 1400),
    amenities: ["Queen or twin beds", "Air conditioning", "Smart TV & fast Wi-Fi", "Rain shower & toiletries", "Work desk", "Daily breakfast"],
  },
  {
    title: "Deluxe Pool Access",
    slug: "deluxe-pool-access",
    size: 32,
    highlights: ["King bed", "Steps to pool"],
    priceFrom: 850000,
    shortDescription: "Step straight from your private terrace into the courtyard pool.",
    description: [
      "Ground-floor rooms with a private terrace opening directly onto the pool. A king bed, lounge chair and a minibar make this our most popular choice for couples.",
    ],
    image: u("photo-1611892440504-42a792e24d32", "Deluxe Pool Access room", 1400),
    amenities: ["King bed", "Private pool-side terrace", "Smart TV & fast Wi-Fi", "Minibar & kettle", "Rain shower", "Daily breakfast"],
  },
  {
    title: "Junior Suite",
    slug: "junior-suite",
    size: 40,
    highlights: ["King bed", "Balcony", "Bathtub"],
    priceFrom: 1100000,
    shortDescription: "Extra space to spread out, with a balcony and a deep soaking tub.",
    description: [
      "Upstairs with a furnished balcony, a separate seating area and a bathroom with both a bathtub and rain shower. Great for longer stays or when you simply want more room.",
    ],
    image: u("photo-1578683010236-d716f9a3f461", "Junior Suite", 1400),
    amenities: ["King bed", "Furnished balcony", "Sofa seating area", "Bathtub & rain shower", "Nespresso machine", "Daily breakfast"],
  },
  {
    title: "Family Suite",
    slug: "family-suite",
    size: 55,
    highlights: ["2 bedrooms", "Sleeps 4"],
    priceFrom: 1600000,
    shortDescription: "Two connected bedrooms and a shared lounge — perfect for families.",
    description: [
      "A king bedroom and a twin bedroom connected by a shared lounge, with two bathrooms so mornings stay relaxed. Close to the pool and ideal for families or friends travelling together.",
    ],
    image: u("photo-1566665797739-1674de7a421a", "Family Suite", 1400),
    amenities: ["King + twin bedrooms", "Shared lounge", "Two bathrooms", "Smart TV in both rooms", "Fridge & kettle", "Breakfast for 4"],
  },
];

export const fallbackExperiences: Experience[] = [
  { title: "Ubud Day Trip", tag: "Culture", description: "Rice terraces, the Monkey Forest and Ubud's art market with a private driver.", image: u("photo-1555400038-63f5ba517a47", "Balinese temple", 900) },
  { title: "Tanah Lot Sunset", tag: "Sunset", description: "Watch the sun set behind Bali's famous sea temple, just 45 minutes away.", image: u("photo-1537953773345-d172ccf13cf1", "Coastline at sunset", 900) },
  { title: "Balinese Cooking Class", tag: "Food", description: "Visit a local market and learn to cook classic Balinese dishes.", image: u("photo-1414235077428-338989a2e8c0", "Cooking and dining", 900) },
  { title: "Beaches of the South", tag: "Beach", description: "Kuta, Sanur and Jimbaran are all within an easy drive for a day by the sea.", image: u("photo-1604999333679-b86d54738315", "Bali beach", 900) },
];

export const fallbackTestimonials: Testimonial[] = [
  { quote: "Clean, stylish and so peaceful for a hotel in the middle of the city. The rooftop at sunset was the highlight of our trip.", author: "Placeholder Guest", source: "Sample quote", rating: 5, stayDetail: "Couple · Deluxe Pool Access" },
  { quote: "The pool-access room was perfect and the breakfast was generous. Staff remembered our names from day one.", author: "Sample Reviewer", source: "Sample quote", rating: 5, stayDetail: "Family · Family Suite" },
  { quote: "Friendly team, great location and easy to get anywhere in Denpasar. Would happily stay again on my next work trip.", author: "Demo Traveller", source: "Sample quote", rating: 4, stayDetail: "Business · Junior Suite" },
];

export const fallbackProperties: Property[] = [
  {
    name: "Aralea Coliving",
    category: "Coliving · Budget-friendly",
    location: "Denpasar, Bali",
    description: "Our community-focused coliving space with coworking, a café, rooftop and pool — ideal for digital nomads, remote workers and longer stays.",
    priceFrom: 200000,
    image: {
      url: "https://araleacoliving.com/wp-content/uploads/2023/05/aralea-coliving-coworking-space-bali-coliving-bali-stay-living-27.jpg",
      alt: "Aralea Coliving pool",
    },
    url: "https://araleacoliving.com/",
  },
];
