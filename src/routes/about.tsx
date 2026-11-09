import { createFileRoute, Link } from "@tanstack/react-router";
import { Code2, Palette, Rocket, Heart } from "lucide-react";
import { useSiteContentValue } from "@/lib/site-content";
import { ABOUT_DEFAULT, ABOUT_KEY } from "@/lib/page-copy";
const ICONS = [Heart, Code2, Palette, Rocket];
import badgeAsset from "@/assets/abdi-xcode-badge.png.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ABDI X CODE Studio" },
      {
        name: "description",
        content:
          "ABDI X CODE is an independent creative technology studio led by Syed Abdulla, building agency-scale digital work for founders worldwide.",
      },
      { property: "og:title", content: "About ABDI X CODE" },
      {
        property: "og:description",
        content: "An independent creative technology studio — agency-scale work, by hand.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const c = { ...ABOUT_DEFAULT, ...useSiteContentValue<any>(ABOUT_KEY, {}) };
  return (
    <div>
      <section className="container-luxe py-24 lg:py-32 max-w-4xl">
        <div className="mono-label text-primary mb-4 eyebrow-rule">{c.eyebrow}</div>
        <h1 className="reveal-in font-display font-bold uppercase leading-[1.0] tracking-tight text-5xl md:text-7xl">
          <span className="reveal-mask">
            <span className="reveal-line">{c.title1}</span>
          </span>
          <span className="reveal-mask">
            <span className="reveal-line text-gradient-gold">{c.title2}</span>
          </span>
        </h1>
        <p className="mt-9 text-lg text-muted-foreground leading-relaxed">{c.intro1}</p>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{c.intro2}</p>
      </section>

      <section className="border-y border-border/40 bg-card/30 relative overflow-hidden">
        <div className="absolute inset-0 circuit-grid opacity-50" aria-hidden="true" />
        <div className="container-luxe py-20 grid md:grid-cols-[1fr_2fr] gap-12 items-center relative">
          <div className="relative mx-auto w-56 h-56 md:w-64 md:h-64 edge-cut border border-primary/40 bg-card overflow-hidden glow-card">
            <img
              src={c.photo || badgeAsset?.url || "/assets/brand/abdi-xcode-badge.png"}
              alt="ABDI X CODE brand badge"
              className="w-full h-full object-cover"
              width={256}
              height={256}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes("/assets/brand/abdi-xcode-badge.png")) {
                  target.src = "/assets/brand/abdi-xcode-badge.png";
                }
              }}
            />
            <span className="absolute inset-0 scanlines opacity-50" aria-hidden="true" />
          </div>
          <div>
            <div className="mono-label text-primary mb-3">{c.founder_role}</div>
            <h2 className="font-display font-bold uppercase text-3xl md:text-5xl tracking-tight">
              {c.founder_name}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{c.founder_quote}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{c.founder_bio}</p>
            <div className="mt-6 inline-flex items-center px-4 py-2 edge-cut border border-border mono-label text-muted-foreground">
              {c.location}
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-24">
        <div className="mb-14 max-w-2xl">
          <div className="mono-label text-primary mb-3 eyebrow-rule">// How we work</div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-6xl leading-[1.02]">
            Principles
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {c.principles.map((p: any, idx: number) => ({ ...p, i: ICONS[idx % 4] })).map((p: any) => (
            <div
              key={p.t}
              className="group lift-hover p-8 edge-cut border border-border/60 bg-card/50 overflow-hidden"
            >
              <span
                className="absolute inset-0 circuit-grid opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
              <div className="relative w-12 h-12 edge-cut border border-primary/30 bg-primary/10 text-primary grid place-items-center mb-5 group-hover:border-primary transition">
                <p.i className="w-5 h-5" />
              </div>
              <h3 className="relative font-display font-semibold uppercase tracking-wide text-xl mb-2">
                {p.t}
              </h3>
              <p className="relative text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-luxe pb-24">
        <div className="relative overflow-hidden edge-cut border border-primary/30 bg-gradient-to-br from-card to-background p-12 md:p-16 text-center">
          <div className="absolute inset-0 circuit-grid opacity-70" aria-hidden="true" />
          <div className="relative">
            <h2 className="font-display font-bold uppercase text-3xl md:text-5xl leading-tight tracking-tight">
              {c.cta_title}
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              {c.cta_text}
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex px-9 h-12 items-center gap-2 edge-cut bg-primary text-primary-foreground font-medium uppercase text-sm tracking-[0.08em] glow-gold"
            >
              {c.cta_button}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
