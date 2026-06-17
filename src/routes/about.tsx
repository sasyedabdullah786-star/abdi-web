import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Globe, Gem, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Azeez Gems BB015 — International Gemstone Specialists" },
      { name: "description", content: "Azeez Gems BB015, led by Syed Maseer Ahmed, is an international gemstone house specialising in certified Ruby, Blue Sapphire and precious stones from JTC Bangkok." },
      { property: "og:title", content: "About Azeez Gems BB015" },
      { property: "og:description", content: "International gemstone specialists based at JTC Bangkok, Booth BB015." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="container-luxe py-24 max-w-4xl">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">About Azeez Gems</div>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">
          A house built on <span className="text-gradient-gold italic">trust,</span> rarity, and <span className="text-gradient-ruby">fire.</span>
        </h1>
        <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
          Azeez Gems BB015 is an international gemstone trading house based at the heart of the Jewelry
          Trade Center, Bangkok. We specialise in collector-grade Ruby, Blue Sapphire and rare precious
          stones — every piece accompanied by certification from the world's most respected gemological
          laboratories.
        </p>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          For two decades, our network of trusted miners and cutters has spanned Mogok, Ratnapura,
          Montepuez, Muzo and beyond — bringing the world's most coveted gemstones directly to
          collectors, jewellers, and connoisseurs across more than fifty countries.
        </p>
      </section>

      {/* Director */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="container-luxe py-20 grid md:grid-cols-[1fr_2fr] gap-12 items-center">
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--ruby)]/20 to-[var(--gold)]/20 border border-border/60 grid place-items-center">
            <div className="font-display text-9xl text-gradient-gold">SM</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Managing Director</div>
            <h2 className="font-display text-4xl">Syed Maseer Ahmed</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              "A ruby is not merely a stone — it is the King of Gems, formed over a billion years
              beneath the earth. My life's work has been to find the finest of these, to verify them
              beyond doubt, and to place them in the hands of those who appreciate their soul."
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Under Syed Maseer Ahmed's leadership, Azeez Gems has become a trusted name among
              private collectors and international jewellery houses seeking exceptional, certified material.
            </p>
            <div className="mt-6 inline-flex items-center px-4 py-2 rounded-full border border-border text-sm text-muted-foreground">
              JTC Bangkok · Booth B1 · Floor BB015
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="container-luxe py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Our Pillars</div>
          <h2 className="font-display text-4xl md:text-5xl">What we stand for</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { i: Gem, t: "Rarity", d: "Stones sourced from legendary mines — Mogok, Ceylon, Colombia, Mozambique." },
            { i: ShieldCheck, t: "Certification", d: "GRS, GIA, AIGS, SSEF and GIT laboratory reports on every piece." },
            { i: Award, t: "Provenance", d: "Full origin transparency and ethically sourced material." },
            { i: Globe, t: "Worldwide", d: "Tracked, insured delivery to over fifty countries." },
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
          <h2 className="font-display text-3xl md:text-4xl">Begin a conversation</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Whether you're sourcing a specific stone or beginning a collection, our team is ready.</p>
          <Link to="/contact" className="mt-8 inline-flex px-8 h-12 items-center rounded-full bg-primary text-primary-foreground hover:opacity-90 glow-gold">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}
