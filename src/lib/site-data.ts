export type Service = {
  id: number;
  name: string;
  category: string;
  description: string;
  startingPrice: string;
  features: string[];
};

export type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  body: string;
  rating: number;
};

export const BRAND = {
  name: "Abd'i",
  tagline: "Web & Design Studio",
  phone: "+91 9945485104",
  phoneRaw: "919945485104",
  founder: "Syed Abdulla",
};

export const SERVICES: Service[] = [
  {
    id: 1,
    name: "Custom Web Development",
    category: "Web",
    description:
      "Bespoke websites engineered with modern frontend stacks and reliable backends. Pixel-perfect, fast, accessible.",
    startingPrice: "From ₹25,000",
    features: ["React / Next.js / TanStack", "Responsive & accessible", "SEO-ready architecture", "CMS integration"],
  },
  {
    id: 2,
    name: "E-Commerce Store",
    category: "Web",
    description:
      "Custom online stores or WooCommerce builds engineered for speed, conversion, and scale.",
    startingPrice: "From ₹45,000",
    features: ["Custom checkout", "Payment gateway setup", "Inventory & order ops", "Performance tuning"],
  },
  {
    id: 3,
    name: "UI / UX Design",
    category: "Design",
    description:
      "Research-backed interfaces that move users through your product without friction.",
    startingPrice: "From ₹18,000",
    features: ["Wireframes & prototypes", "Design system", "Figma handoff", "Usability testing"],
  },
  {
    id: 4,
    name: "Logo & Brand Identity",
    category: "Design",
    description:
      "Distinctive marks, type, and brand systems that hold up across every touchpoint.",
    startingPrice: "From ₹8,000",
    features: ["Logo concepts", "Color & type system", "Brand guidelines PDF", "Source files"],
  },
  {
    id: 5,
    name: "SEO & Performance",
    category: "Web",
    description:
      "Technical audits, Core Web Vitals tuning, and on-page SEO to compound traffic over time.",
    startingPrice: "From ₹12,000",
    features: ["Lighthouse 95+", "Schema & metadata", "Keyword strategy", "Monthly reporting"],
  },
  {
    id: 6,
    name: "Landing Page",
    category: "Web",
    description:
      "High-converting single pages built around one goal — leads, signups, or sales.",
    startingPrice: "From ₹15,000",
    features: ["Conversion copy", "A/B-test ready", "Analytics wired", "Fast hosting setup"],
  },
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: 1, title: "NovaBrands Storefront", category: "E-Commerce", description: "Headless commerce build with custom checkout and 95+ Lighthouse score.", tags: ["Next.js", "Stripe", "Tailwind"] },
  { id: 2, title: "TechStart Marketing Site", category: "Web", description: "Marketing site and CMS for a fast-growing B2B SaaS.", tags: ["React", "Sanity", "Vercel"] },
  { id: 3, title: "Blaze Media Brand", category: "Branding", description: "Brand identity, logo system, and launch collateral for a media studio.", tags: ["Logo", "Guidelines"] },
  { id: 4, title: "Apex Dashboard UX", category: "UI/UX", description: "Internal analytics dashboard redesign — 38% faster task completion.", tags: ["Figma", "Design System"] },
  { id: 5, title: "SwiftCorp Landing", category: "Web", description: "High-converting landing page with multivariate test scaffolding.", tags: ["Astro", "Conversion"] },
  { id: 6, title: "Zenith Group Portal", category: "Web", description: "Members-only portal with auth, role-based access, and reporting.", tags: ["TanStack", "Postgres"] },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Priya R.", role: "Founder", company: "NovaBrands", rating: 5, body: "Syed shipped our storefront in three weeks. Conversion is up 22% and the codebase is a joy to maintain." },
  { id: 2, name: "Daniel K.", role: "CTO", company: "TechStart", rating: 5, body: "Direct, fast, and exacting. Abd'i delivers agency-scale work without the agency overhead." },
  { id: 3, name: "Asha M.", role: "Marketing Lead", company: "Apex Digital", rating: 5, body: "The new dashboard cut our onboarding time in half. Communication throughout was outstanding." },
];

export const STATS = {
  completedProjects: 47,
  totalOrders: 38,
  activeProjects: 6,
  pendingReview: 3,
};

export const CLIENTS = [
  { name: "TechStart Solutions", abbr: "TS" },
  { name: "Blaze Media", abbr: "BM" },
  { name: "NovaBrands", abbr: "NB" },
  { name: "Apex Digital", abbr: "AD" },
  { name: "SwiftCorp", abbr: "SC" },
  { name: "Zenith Group", abbr: "ZG" },
];
