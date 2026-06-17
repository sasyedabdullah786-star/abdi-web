import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import heroRuby from "@/assets/hero-ruby.jpg";
import sapphire from "@/assets/sapphire.jpg";
import { productFromRow, type ProductRow } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { BannerCarousel } from "@/components/site/BannerCarousel";
import { ShieldCheck, Globe, Award, Sparkles, Star } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Azeez Gems BB015 — Premium Certified Ruby & Blue Sapphire" },
      { name: "description", content: "Collector-grade Ruby, Blue Sapphire and rare precious gemstones. Certified, ethically sourced, shipped worldwide from JTC Bangkok." },
      { property: "og:title", content: "Azeez Gems BB015 — Premium Certified Gemstones" },
      { property: "og:description", content: "The King of Gems. Sourced. Certified. Delivered worldwide." },
      { property: "og:image", content: heroRuby },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Store",
        name: "Azeez Gems BB015",
        description: "Premium certified gemstones",
        address: { "@type": "PostalAddress", streetAddress: "JTC, Booth B1, Floor BB015", addressLocality: "Bangkok", addressCountry: "TH" },
        telephone: "+66956622942",
        email: "azeezgems1@gmail.com",
      }),
    }],
  }),
  component: Home,
});

function Home() {
  const content = useSiteContent();
  const { data: featured = [] } = useQuery({
    queryKey: ["home-featured-products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*, categories(name)").eq("featured", true).order("updated_at", { ascending: false }).limit(6);
      if (error) throw error;
      return ((data ?? []) as ProductRow[]).map(productFromRow);
    },
  });
  const { data: categories = [] } = useQuery({
    queryKey: ["home-categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("id,name,slug,image_url").order("sort_order");
      if (error) throw error;
      return data ?? [];
    },
  });
  const hero = content.hero ?? {};
  const stats = content.stats ?? [
    { n: "20+", l: "Years of expertise" },
    { n: "50+", l: "Countries shipped" },
    { n: "100%", l: "Certified gemstones" },
    { n: "24/7", l: "Worldwide support" },
  ];
  const cta = content.cta_section ?? {};
  const badges = content.trust_badges ?? [
    { label: "GRS · GIA · AIGS" }, { label: "Ships Worldwide" }, { label: "Ethically Sourced" },
  ];
  const badgeIcons = [ShieldCheck, Globe, Award];

  return (
    <>
      {/* BANNERS */}
      <BannerCarousel />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-luxe" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[var(--ruby)]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[var(--gold)]/10 blur-3xl" />
        <div className="container-luxe relative grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-32">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 text-xs uppercase tracking-[0.25em] text-primary mb-8">
              <Sparkles className="w-3 h-3" /> {hero.eyebrow ?? "The King of Gems"}
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] tracking-tight">
              {hero.title_line1 ?? "Rare gemstones,"}<br />
              <span className="text-gradient-gold italic">{hero.title_line2 ?? "crafted by Earth."}</span><br />
              <span className="text-gradient-ruby">{hero.title_line3 ?? "Certified by science."}</span>
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
              {hero.subtitle ?? "From the legendary mines of Mogok to the gem fields of Ceylon — Azeez Gems curates the world's finest Ruby, Blue Sapphire, and precious stones for collectors who refuse compromise."}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/shop" className="inline-flex items-center px-8 h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium tracking-wide hover:opacity-90 glow-gold transition">
                {hero.cta_primary ?? "Shop the Collection"}
              </Link>
              <Link to="/certification" className="inline-flex items-center px-8 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition">
                {hero.cta_secondary ?? "View Certificates"}
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 text-sm text-muted-foreground">
              {badges.map((b: any, i: number) => {
                const Icon = badgeIcons[i] ?? ShieldCheck;
                return <div key={b.label} className="flex items-center gap-2"><Icon className="w-4 h-4 text-primary" />{b.label}</div>;
              })}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-[var(--ruby)]/20 blur-[120px] rounded-full" />
            <img src={heroRuby} alt="Burmese pigeon-blood ruby" width={1920} height={1080} className="relative w-full h-auto float rounded-lg" />
            <div className="absolute -bottom-6 -left-6 bg-card/90 backdrop-blur border border-border/60 rounded-lg px-5 py-4 glow-card">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Featured Stone</div>
              <div className="font-display text-lg mt-1">{hero.featured_caption ?? "3.12 ct Burmese Ruby"}</div>
              <div className="text-xs text-primary mt-0.5">{hero.featured_sub ?? "Unheated · GRS Certified"}</div>
            </div>
          </div>
        </div>
      </section>


      {/* CATEGORIES */}
      <section className="container-luxe py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Categories</div>
            <h2 className="font-display text-4xl md:text-5xl">Explore the Vault</h2>
          </div>
          <Link to="/shop" className="hidden md:inline text-sm text-muted-foreground hover:text-primary">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => {
            const sampleImage = cat.image_url || featured.find((p) => p.category === cat.name)?.image || heroRuby;
            return (
              <Link key={cat.id} to="/shop" search={{ category: cat.slug }} className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-border/60">
                <img src={sampleImage} alt={cat.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-display text-2xl group-hover:text-primary transition">{cat.name}</h3>
                  <div className="text-xs text-muted-foreground mt-1">Explore →</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* RUBY × SAPPHIRE FEATURE */}
      <section className="container-luxe py-24 grid md:grid-cols-2 gap-6">
        <FeatureBlock
          eyebrow="Featured · Ruby"
          title="The Pigeon-Blood Standard"
          body="Unheated Burmese rubies from the storied Mogok valley — the highest grade of red known to gemology."
          image={heroRuby}
          tone="ruby"
          href="/shop"
        />
        <FeatureBlock
          eyebrow="Featured · Blue Sapphire"
          title="Royal Blue, Velvet Soul"
          body="Ceylon and Madagascar sapphires with the deep, electric blue saturation that defines the species."
          image={sapphire}
          tone="sapphire"
          href="/shop"
        />
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-luxe py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Latest Acquisitions</div>
            <h2 className="font-display text-4xl md:text-5xl">Featured Gemstones</h2>
          </div>
          <Link to="/shop" className="hidden md:inline text-sm text-muted-foreground hover:text-primary">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* TRUST */}
      <section className="relative py-24 border-y border-border/40 bg-card/30">
        <div className="container-luxe grid md:grid-cols-4 gap-8 text-center">
          {stats.map((s: any) => (
            <div key={s.l}>
              <div className="font-display text-5xl text-gradient-gold">{s.n}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-luxe py-24">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Testimonials</div>
          <h2 className="font-display text-4xl md:text-5xl">Words from Collectors</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { q: "The unheated ruby from Azeez is the finest stone in my collection. The colour saturation is otherworldly.", a: "Dr. Henrik Vogel", l: "Zurich" },
            { q: "A genuinely trusted partner for sapphires. Always certified, always delivered with care to my atelier.", a: "Aurélie Marchand", l: "Paris" },
            { q: "Discreet, professional, and deeply knowledgeable. Azeez Gems is my first call for serious acquisitions.", a: "Rajiv Kapoor", l: "Mumbai" },
          ].map((t) => (
            <div key={t.a} className="rounded-lg border border-border/60 bg-card/60 p-8">
              <div className="flex gap-1 text-primary mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
              <p className="text-foreground/90 leading-relaxed italic font-display text-lg">"{t.q}"</p>
              <div className="mt-6 text-sm">
                <div className="text-primary">{t.a}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-luxe pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-background p-12 md:p-20 text-center">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[var(--gold)]/10 blur-3xl rounded-full" />
          <div className="relative">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">{cta.eyebrow ?? "Bespoke Sourcing"}</div>
            <h2 className="font-display text-4xl md:text-6xl max-w-3xl mx-auto leading-tight">
              {cta.title ?? "Looking for a specific stone?"} <span className="text-gradient-gold italic">{cta.title_accent ?? "Let us find it."}</span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
              {cta.body ?? "Our director Syed Maseer Ahmed personally sources rare, certified gemstones for collectors and jewellers across the globe."}
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center px-8 h-12 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 glow-gold">{cta.primary ?? "Start an Inquiry"}</Link>
              <a href="https://wa.me/66956622942" className="inline-flex items-center px-8 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition">{cta.secondary ?? "WhatsApp Us"}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureBlock({ eyebrow, title, body, image, tone, href }: { eyebrow: string; title: string; body: string; image: string; tone: "ruby" | "sapphire"; href: string }) {
  return (
    <Link to={href} className="group relative aspect-[5/6] md:aspect-[4/5] rounded-2xl overflow-hidden border border-border/60">
      <img src={image} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
      <div className={`absolute inset-0 ${tone === "ruby" ? "bg-gradient-to-t from-background via-background/70 to-transparent" : "bg-gradient-to-t from-background via-background/70 to-transparent"}`} />
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
        <div className="text-xs uppercase tracking-[0.25em] text-primary mb-3">{eyebrow}</div>
        <h3 className="font-display text-3xl md:text-5xl leading-tight">{title}</h3>
        <p className="mt-4 text-muted-foreground max-w-sm">{body}</p>
        <div className="mt-6 text-sm text-primary group-hover:translate-x-1 transition-transform inline-block">Explore →</div>
      </div>
    </Link>
  );
}
