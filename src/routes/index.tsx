import { createFileRoute, Link } from "@tanstack/react-router";
import { LogoStrip } from "@/components/site/LogoStrip";
import { Showcase } from "@/components/site/Showcase";
import { Bars, Globe, Hero, Switches, Words } from "@/components/site/Studio";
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
      <Hero />
      <LogoStrip />
      <Words />
      <Switches />
      <Showcase />
      <Bars />
      <Globe />
      <section className="container-luxe home-end">
        <h2>Have an idea in the dark?</h2>
        <Link to="/contact" className="home-btn">Switch it on</Link>
      </section>
    </div>
  ),
});
