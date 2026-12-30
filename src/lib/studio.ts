import { useSiteContent } from "@/lib/site-content";

export const STUDIO = {
  lamp: "go on, pull it ↑",
  headline: "We switch ideas on.",
  intro: "A creative technology studio in Bengaluru. Websites, apps, AI and software products.",
  words: "We build our own things first. A money diary. An assistant for Alipur. Then we build yours with the same care.",
  services: "Websites | Business sites, stores and dashboards, designed for phones first.\nApps | Phone apps with clear screens and secure sign-in.\nAI automation | Less repeated work, with a person still in control.\nSaaS and platforms | Products that many users can sign up for.",
  steps: "Understand | We agree on the problem first.\nDesign | You see and try it before we build.\nBuild | Small parts, so you can check progress.\nLaunch | We test, publish and fix.",
  city: "Bengaluru",
  lat: "13",
  lon: "77.6",
  globeLine: "Built here. Used anywhere.",
  lostTitle: "This page sank.",
  lostText: "Grab a number and throw it.",
};

export const useStudio = (): typeof STUDIO => ({ ...STUDIO, ...(useSiteContent().studio ?? {}) });

export const rows = (text: string) =>
  text.split("\n").filter((l) => l.trim()).map((l) => {
    const [name, ...rest] = l.split("|");
    return { name: name.trim(), text: rest.join("|").trim() };
  });
