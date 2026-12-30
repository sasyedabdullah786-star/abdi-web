import { createFileRoute } from "@tanstack/react-router";
import { LogoStrip } from "@/components/site/LogoStrip";
import { Showcase } from "@/components/site/Showcase";
import { Bars, Globe, Switches, Words } from "@/components/site/Studio";
import { LampContact, LitHero, WorkWindow } from "@/components/site/Effects";
import { note } from "@/components/site/Cord";
import "./-home.css";

// Every switch and process bar plays a soft note
function sound(e: React.MouseEvent) {
  const b = (e.target as HTMLElement).closest("button[aria-pressed]");
  if (b?.parentElement) note(392 + Array.from(b.parentElement.children).indexOf(b) * 66);
}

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
    <div className="home" onClick={sound}>
      <LitHero />
      <LogoStrip />
      <Words />
      <Switches />
      <WorkWindow />
      <Showcase />
      <Bars />
      <Globe />
      <LampContact />
    </div>
  ),
});
