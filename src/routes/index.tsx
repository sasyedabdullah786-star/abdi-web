import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Code2, ShoppingBag, Palette, Sparkles, Layers, Zap, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { WorkCard, type WorkItem } from "@/components/site/WorkCard";
import { BannerCarousel } from "@/components/site/BannerCarousel";
import { useSiteContent } from "@/lib/site-content";
import heroBg from "@/assets/hero-bg.jpg.asset.json";
import promoVideo from "@/assets/abdi-xcode-promo.mp4.asset.json";
import showreelPoster from "@/assets/abdi-xcode-banner.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABDI X CODE — Website Development Agency" },
      {
        name: "description",
        content:
          "Custom web development, e-commerce, and brand design. Agency-scale digital craft, built by one founder.",
      },
      { property: "og:title", content: "ABDI X CODE — Website Development Agency" },
      {
        property: "og:description",
        content: "Custom websites, e-commerce, and identity work by Syed Abdulla.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const content = useSiteContent();
  const hero = content.hero ?? {};
  const stats = content.stats ?? [
    { n: "50+", l: "Projects shipped" },
    { n: "12+", l: "Countries served" },
    { n: "100%", l: "Hand-coded" },
    { n: "24h", l: "Avg. reply time" },
  ];
  const cta = content.cta_section ?? {};

  const { data: portfolio = [] } = useQuery({
    queryKey: ["home-portfolio"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id, slug, name, description, image_url, item_type, categories(name)")
        .eq("featured", true)
        .limit(6);
      return (data ?? []).map((r: any): WorkItem => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        category: r.categories?.name ?? null,
        description: r.description,
        image: r.image_url,
      }));
    },
  });

  const services = content.services ?? [
    {
      icon: "code",
      title: "Web Development",
      body: "React, Next, TanStack. Fast, accessible, type-safe codebases that scale.",
    },
    {
      icon: "shop",
      title: "E-commerce",
      body: "Shopify, Stripe, custom carts. Stores that convert and don't break on Black Friday.",
    },
    {
      icon: "palette",
      title: "Brand & Identity",
      body: "Logos, wordmarks, design systems. The visual language that makes you recognisable.",
    },
    {
      icon: "layers",
      title: "UI / UX Design",
      body: "Product flows, dashboards, mobile. Pixel-tight Figma to production.",
    },
    {
      icon: "zap",
      title: "Motion & Interaction",
      body: "Framer Motion, GSAP. Micro-interactions that make a site feel alive.",
    },
    {
      icon: "sparkles",
      title: "Strategy & Advisory",
      body: "Stack choices, growth audits, technical due diligence.",
    },
  ];
  const iconMap: any = {
    code: Code2,
    shop: ShoppingBag,
    palette: Palette,
    layers: Layers,
    zap: Zap,
    sparkles: Sparkles,
  };

  return (
    <>
      <BannerCarousel />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/40">
        <img
          src={heroBg.url}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          className="absolute inset-0 w-full h-full object-cover ken-burns opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="absolute inset-0 sweep-light" />
        <div className="absolute inset-0 circuit-grid" />
        <div className="absolute inset-0 scanlines opacity-40" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/12 blur-3xl drift-glow" />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl drift-glow"
          style={{ animationDelay: "-7s" }}
        />
        <div className="container-luxe relative py-24 lg:py-36">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 edge-cut border border-primary/40 bg-card/60 mono-label text-primary mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-eye" />{" "}
              {hero.eyebrow ?? "Independent · Bengaluru"}
            </div>
            <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight uppercase">
              {hero.title_line1 ?? "Websites that"}
              <br />
              <span
                className="glitch text-gradient-gold"
                data-text={hero.title_line2 ?? "earn attention,"}
              >
                {hero.title_line2 ?? "earn attention,"}
              </span>
              <br />
              <span className="text-foreground/70">{hero.title_line3 ?? "and keep it."}</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {hero.subtitle ??
                "ABDI X CODE is a one-craftsman studio building websites, stores, and brands for founders who refuse cookie-cutter. Every pixel hand-placed, every line of code hand-written."}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 h-12 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium tracking-wide uppercase text-sm hover:opacity-90 glow-gold transition"
              >
                {hero.cta_primary ?? "See Services"} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center px-8 h-12 edge-cut border border-border hover:border-primary hover:text-primary transition uppercase text-sm tracking-wide"
              >
                {hero.cta_secondary ?? "View Portfolio"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWREEL */}
      <section className="container-luxe py-24">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="mono-label text-primary mb-3">// Showreel</div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-5xl">
              Watch the work
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            A 30-second cut of recent builds — sites, stores and brand systems shipped end to end.
          </p>
        </div>
        <div className="group relative edge-cut overflow-hidden border border-primary/40 bg-card glow-card reveal-on-scroll">
          <div className="absolute inset-0 circuit-grid opacity-40" />
          <video
            src={promoVideo.url}
            poster={showreelPoster.url}
            controls
            preload="none"
            playsInline
            className="relative w-full aspect-video object-cover"
          />
          <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-luxe py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="mono-label text-primary mb-3">// Capabilities</div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-5xl">What we craft</h2>
          </div>
          <Link to="/services" className="mono-label text-muted-foreground hover:text-primary">
            All services →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s: any, i: number) => {
            const Icon = iconMap[s.icon] ?? Sparkles;
            return (
              <div
                key={i}
                className="group lift-hover relative edge-cut border border-border/60 bg-card/50 p-7 hover:border-primary/60 transition overflow-hidden"
              >
                <span className="absolute inset-0 circuit-grid opacity-0 group-hover:opacity-100 transition" />
                <div className="relative w-12 h-12 edge-cut border border-primary/30 bg-primary/10 text-primary grid place-items-center mb-5 group-hover:border-primary transition">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="relative font-display font-semibold uppercase tracking-wide text-lg">
                  {s.title}
                </h3>
                <p className="relative text-sm text-muted-foreground mt-2 leading-relaxed">
                  {s.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PORTFOLIO */}
      {portfolio.length > 0 && (
        <section className="container-luxe py-24">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="mono-label text-primary mb-3">// Selected work</div>
              <h2 className="font-display font-bold uppercase text-4xl md:text-5xl">
                Recent builds
              </h2>
            </div>
            <Link to="/portfolio" className="mono-label text-muted-foreground hover:text-primary">
              All work →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((it) => (
              <WorkCard key={it.id} item={it} kind="portfolio" />
            ))}
          </div>
        </section>
      )}

      {/* STATS */}
      <section className="relative py-24 border-y border-border/40 bg-card/30 overflow-hidden">
        <div className="absolute inset-0 circuit-grid opacity-60" />
        <div className="container-luxe relative grid md:grid-cols-4 gap-8 text-center">
          {stats.map((s: any) => (
            <div key={s.l}>
              <div className="font-display font-bold text-5xl text-gradient-gold">{s.n}</div>
              <div className="mono-label text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-luxe py-24">
        <div className="text-center mb-14">
          <div className="mono-label text-primary mb-3">// Signal from clients</div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-5xl">
            From the founders we've built for
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {(
            content.testimonials ?? [
              {
                q: "ABDI X CODE shipped our entire storefront in three weeks. The codebase is the cleanest I've ever inherited.",
                a: "Aman Khurana",
                l: "Founder, Lumière",
              },
              {
                q: "Felt like working with a full agency — but with one person who actually cared about the details.",
                a: "Rhea Iyer",
                l: "CEO, Maker.io",
              },
              {
                q: "Design, motion, and engineering in one head. Rare combination, delivered on time.",
                a: "Daniel Park",
                l: "CTO, Northkit",
              },
            ]
          ).map((t: any) => (
            <div
              key={t.a}
              className="edge-cut border border-border/60 bg-card/60 p-8 hover:border-primary/50 transition"
            >
              <div className="flex gap-1 text-primary mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed text-lg">"{t.q}"</p>
              <div className="mt-6">
                <div className="font-display uppercase tracking-wide text-primary text-sm">
                  {t.a}
                </div>
                <div className="mono-label text-muted-foreground">{t.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-luxe pb-24">
        <div className="relative overflow-hidden edge-cut border border-primary/40 bg-gradient-to-br from-card to-background p-12 md:p-20 text-center">
          <div className="absolute inset-0 circuit-grid" />
          <div className="absolute inset-0 scanlines opacity-40" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/12 blur-3xl rounded-full pulse-eye" />
          <div className="relative">
            <div className="mono-label text-primary mb-4">
              // {cta.eyebrow ?? "Start a project"}
            </div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-6xl max-w-3xl mx-auto leading-tight">
              {cta.title ?? "Have something in mind?"}{" "}
              <span className="text-gradient-gold">{cta.title_accent ?? "Let's build it."}</span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
              {cta.body ??
                "Tell us about your idea, your deadline, and your dream stack. We'll send back a plan within 24 hours."}
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 h-12 edge-cut bg-primary text-primary-foreground font-medium uppercase text-sm tracking-wide hover:opacity-90 glow-gold"
              >
                {cta.primary ?? "Start a Project"} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919945485104"
                className="inline-flex items-center px-8 h-12 edge-cut border border-border hover:border-primary hover:text-primary transition uppercase text-sm tracking-wide"
              >
                {cta.secondary ?? "WhatsApp Us"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
