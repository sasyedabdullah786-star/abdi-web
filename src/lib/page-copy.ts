export const ABOUT_KEY = "about_page";
export const SERVICES_KEY = "services_page";

export const ABOUT_DEFAULT = {
  eyebrow: "// About the studio",
  title1: "One craftsman.",
  title2: "Agency-scale work.",
  intro1:
    "ABDI X CODE is an independent creative technology studio based in Bengaluru, working with founders, makers, and small teams worldwide. We build websites, stores, brands, and the occasional weird thing — all by hand, all with intent.",
  intro2:
    "No middlemen, no account managers, no project-manager-of-the-project-manager. You talk to the person doing the work.",
  photo: "",
  founder_role: "Founder & Lead",
  founder_name: "Syed Abdulla",
  founder_quote:
    "\"I started ABDI X CODE because the best digital work I've seen came from small, obsessive teams — not from departments. My job is to give one founder the experience of working with that kind of team, without the overhead.\"",
  founder_bio:
    "Background in product design and full-stack engineering. Comfortable across React, TypeScript, Supabase, Figma, Shopify, motion, and the unglamorous infra that holds it all together.",
  location: "Bengaluru, India · Working worldwide",
  principles: [
    { t: "Care", d: "Every detail. Every cursor state, every edge case, every kerning pair." },
    { t: "Craft", d: "Hand-written code. Type-safe, accessible, fast. No drag-and-drop bloat." },
    { t: "Distinction", d: "Your brand should not look like anyone else's. We design accordingly." },
    { t: "Shipping", d: "Done beats perfect. We move fast and iterate in public." },
  ],
  cta_title: "Got an idea worth building?",
  cta_text: "Tell us about it. We respond personally within 24 hours.",
  cta_button: "Start a project",
};

export const SERVICES_DEFAULT = {
  eyebrow: "What we do",
  title: "Services",
  intro:
    "From a single landing page to an entire commerce stack — pick a starting point or talk to us about the whole thing.",
};

export type AboutCopy = typeof ABOUT_DEFAULT;
export type ServicesCopy = typeof SERVICES_DEFAULT;
