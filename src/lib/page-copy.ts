export const ABOUT_KEY = "about_page";
export const SERVICES_KEY = "services_page";

export const ABOUT_DEFAULT = {
  eyebrow: "About",
  title1: "A studio that builds",
  title2: "what comes next.",
  intro1: "ABDI X CODE is an independent creative technology studio in Bengaluru.",
  intro2: "We make our own products, and websites and apps for businesses.",
  photo: "",
  founder_role: "Built by",
  founder_name: "ABD\"I",
  founder_quote: "",
  founder_bio: "Working across design, software and AI.",
  location: "Bengaluru, India",
  principles: [
    { t: "Solve real problems", d: "We start with the need, not the technology." },
    { t: "Keep it simple", d: "Complex things should feel easy to use." },
    { t: "Build it properly", d: "Useful, reliable and accessible software." },
  ],
  cta_title: "Got an idea worth building?",
  cta_text: "Tell us about it.",
  cta_button: "Start a project",
};

export const SERVICES_DEFAULT = {
  eyebrow: "What we do",
  title: "Services",
  intro: "Websites, web apps, AI-powered products and design.",
};

export type AboutCopy = typeof ABOUT_DEFAULT;
export type ServicesCopy = typeof SERVICES_DEFAULT;
