import { createFileRoute } from "@tanstack/react-router";
import { LogoStrip } from "@/components/site/LogoStrip";
import { Showcase } from "@/components/site/Showcase";
import { Bars, Identity, LitHero, Switches, Words } from "@/components/site/Sections";
import { LampContact, WorkWindow } from "@/components/site/Effects";
import "@/components/site/studio.css";
import "./-home.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABDI X CODE — Creative Technology Studio" },
      { name: "description", content: "A creative technology studio building its own digital products, and websites and apps for businesses." },
      { property: "og:title", content: "ABDI X CODE — Creative Technology Studio" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: () => (
    <div className="home">
      <LitHero />
      <LogoStrip />
      <Words />
      <Switches />
      <WorkWindow />
      <Showcase />
      <Bars />
      <Identity />
      <LampContact />
    </div>
  ),
});
