import { createFileRoute, Link } from "@tanstack/react-router";
import { Code2, Palette, Rocket, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ABDI X CODE Studio" },
      {
        name: "description",
        content:
          "ABDI X CODE is a one-craftsman web & design studio led by Syed Abdulla, building agency-scale digital work for founders worldwide.",
      },
      { property: "og:title", content: "About ABDI X CODE" },
      { property: "og:description", content: "One craftsman, agency-scale work." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="container-luxe py-24 max-w-4xl">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">About the studio</div>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">
          One craftsman. <span className="text-gradient-gold italic">Agency</span>-scale work.
        </h1>
        <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
          ABDI X CODE is an independent web & design studio based in Bengaluru, working with
          founders, makers, and small teams worldwide. We build websites, stores, brands, and the
          occasional weird thing — all by hand, all with intent.
        </p>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          No middlemen, no account managers, no project-manager-of-the-project-manager. You talk to
          the person doing the work.
        </p>
      </section>

      <section className="border-y border-border/40 bg-card/30">
        <div className="container-luxe py-20 grid md:grid-cols-[1fr_2fr] gap-12 items-center">
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border/60 grid place-items-center">
            <div className="font-display text-9xl text-gradient-gold">SA</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
              Founder & Lead
            </div>
            <h2 className="font-display text-4xl">Syed Abdulla</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              "I started ABDI X CODE because the best digital work I've seen came from small,
              obsessive teams — not from departments. My job is to give one founder the experience
              of working with that kind of team, without the overhead."
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Background in product design and full-stack engineering. Comfortable across React,
              TypeScript, Supabase, Figma, Shopify, motion, and the unglamorous infra that holds it
              all together.
            </p>
            <div className="mt-6 inline-flex items-center px-4 py-2 rounded-full border border-border text-sm text-muted-foreground">
              Bengaluru, India · Working worldwide
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">How we work</div>
          <h2 className="font-display text-4xl md:text-5xl">Principles</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              i: Heart,
              t: "Care",
              d: "Every detail. Every cursor state, every edge case, every kerning pair.",
            },
            {
              i: Code2,
              t: "Craft",
              d: "Hand-written code. Type-safe, accessible, fast. No drag-and-drop bloat.",
            },
            {
              i: Palette,
              t: "Distinction",
              d: "Your brand should not look like anyone else's. We design accordingly.",
            },
            {
              i: Rocket,
              t: "Shipping",
              d: "Done beats perfect. We move fast and iterate in public.",
            },
          ].map((p) => (
            <div key={p.t} className="p-8 rounded-xl border border-border/60 bg-card/40">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary grid place-items-center mb-5">
                <p.i className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl mb-2">{p.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-luxe pb-24">
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-background p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Got an idea worth building?</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Tell us about it. We respond personally within 24 hours.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex px-8 h-12 items-center rounded-full bg-primary text-primary-foreground hover:opacity-90 glow-gold"
          >
            Start a project
          </Link>
        </div>
      </section>
    </div>
  );
}
