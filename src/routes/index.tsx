import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Hero3D } from "@/components/site/Hero3D";
import { ServicesIndex } from "@/components/site/ServicesIndex";
import { Showcase } from "@/components/site/Showcase";
import { ProcessJourney } from "@/components/site/ProcessJourney";
import { BrandStatement } from "@/components/site/BrandStatement";
import { CountUpStats } from "@/components/site/CountUpStats";
import { Magnetic } from "@/components/site/Magnetic";
import { BannerCarousel } from "@/components/site/BannerCarousel";
import { useSiteContent } from "@/lib/site-content";
import promoVideo from "@/assets/abdi-xcode-promo.mp4.asset.json";
import showreelPoster from "@/assets/abdi-xcode-banner.png.asset.json";
import type { WorkItem } from "@/components/site/WorkCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABDI X CODE — Creative Technology Studio" },
      {
        name: "description",
        content:
          "Websites that earn attention and keep it. ABDI X CODE builds distinctive websites, e-commerce and digital experiences for businesses that refuse to blend in.",
      },
      { property: "og:title", content: "ABDI X CODE — Creative Technology Studio" },
      {
        property: "og:description",
        content: "Websites that earn attention. And keep it.",
      },
      { property: "og:type", content: "website" },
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
  const testimonials = content.testimonials ?? [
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
  ];

  const { data: portfolio = [] } = useQuery({
    queryKey: ["home-portfolio"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id, slug, name, description, image_url, item_type, categories(name)")
        .eq("featured", true)
        .neq("item_type", "service")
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

  return (
    <>
      <Hero3D hero={hero} />
      <BannerCarousel />

      {/* SHOWREEL */}
      <section className="container-luxe py-24">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="mono-label text-primary mb-3 eyebrow-rule">// Showreel</div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-6xl leading-[1.02]">
              Watch the work
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            A short cut of recent builds — sites, stores and brand systems shipped end to end.
          </p>
        </div>
        <div className="group relative edge-cut overflow-hidden border border-primary/40 bg-card glow-card">
          <video
            src={promoVideo.url}
            poster={showreelPoster.url}
            controls
            preload="none"
            playsInline
            className="relative w-full aspect-video object-cover"
          />
          <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </section>

      {/* SERVICES */}
      <ServicesIndex services={content.services} />

      {/* SELECTED WORK */}
      <Showcase items={portfolio} />

      {/* PROCESS */}
      <ProcessJourney />

      {/* BRAND STATEMENT */}
      <BrandStatement
        headline={content.brand_statement?.headline}
        body={content.brand_statement?.body}
      />

      {/* STATS */}
      <CountUpStats stats={stats} />

      {/* TESTIMONIALS */}
      <section className="container-luxe py-24">
        <div className="text-center mb-12">
          <div className="mono-label text-primary mb-3 justify-center eyebrow-rule justify-center after:hidden">// Signal from clients</div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-6xl leading-[1.02]">
            From the founders we've built for
          </h2>
        </div>
        <div className="quote-marquee quote-fade overflow-hidden">
          <div className="quote-track py-2">
            {[...testimonials, ...testimonials].map((t: any, i: number) => (
              <figure
                key={`${t.a}-${i}`}
                className="w-[20rem] sm:w-[24rem] shrink-0 edge-cut border border-border/60 bg-card/60 p-7"
              >
                <blockquote className="text-foreground/90 leading-relaxed">
                  "{t.q}"
                </blockquote>
                <figcaption className="mt-5">
                  <div className="font-display uppercase tracking-wide text-primary text-sm">
                    {t.a}
                  </div>
                  <div className="mono-label text-muted-foreground">{t.l}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container-luxe pb-28 pt-4">
        <div className="relative overflow-hidden edge-cut border border-primary/40 bg-gradient-to-br from-card to-background p-10 md:p-20 text-center">
          <div className="absolute inset-0 circuit-grid" aria-hidden="true" />
          <div className="absolute inset-0 scanlines opacity-40" aria-hidden="true" />
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[440px] h-[440px] bg-primary/12 blur-3xl rounded-full pulse-eye"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="mono-label text-primary mb-4">
              // {cta.eyebrow ?? "Start a project"}
            </div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-7xl leading-[1.02] tracking-tight">
              <span className="block">{cta.title ?? "Have an idea?"}</span>
              <span className="block text-gradient-gold">
                {cta.title_accent ?? "Let's build it."}
              </span>
            </h2>
            <p className="mt-7 text-muted-foreground max-w-xl mx-auto leading-relaxed">
              {cta.body ??
                "Tell us what you're imagining. Let's turn it into something people remember."}
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Magnetic>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-9 h-13 h-12 edge-cut bg-primary text-primary-foreground font-medium uppercase text-sm tracking-[0.08em] glow-gold"
                >
                  {cta.primary ?? "Start your project"} <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://wa.me/919945485104"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 h-12 edge-cut border border-border hover:border-primary hover:text-primary transition uppercase text-sm tracking-[0.08em]"
                >
                  {cta.secondary ?? "WhatsApp us"} <ArrowUpRight className="w-4 h-4" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
