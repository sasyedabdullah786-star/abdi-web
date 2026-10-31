import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import dmjShot from "@/assets/project-dmj.jpg";
import azeezShot from "@/assets/project-azeez.jpg";
import bannerShot from "@/assets/abdi-xcode-banner.png.asset.json";

const DEFAULT_SERVICES = [
  {
    title: "Website Design & Development",
    body: "Hand-built marketing sites with editorial typography, real motion and clean code underneath.",
  },
  {
    title: "E-commerce Experiences",
    body: "Stores that feel bespoke — fast catalogues, frictionless checkout, admin you can actually run.",
  },
  {
    title: "Landing Pages",
    body: "Single-page experiences engineered around one decision. Launch in days, not months.",
  },
  {
    title: "Web Applications",
    body: "Dashboards, portals and tools — type-safe frontends on a real database, built to scale.",
  },
  {
    title: "UI/UX Design",
    body: "Flows, wireframes and design systems in Figma before a line of code is written.",
  },
  {
    title: "Digital Brand Experiences",
    body: "Identity, art direction and motion design that make a brand impossible to confuse.",
  },
];

const PREVIEWS = [dmjShot, azeezShot, bannerShot.url];

export function ServicesIndex({ services }: { services?: any[] }) {
  const rows = (Array.isArray(services) && services.length ? services : DEFAULT_SERVICES).map(
    (s: any, i: number) => ({
      n: String(i + 1).padStart(2, "0"),
      title: s.title,
      body: s.body,
      preview: PREVIEWS[i % PREVIEWS.length],
    }),
  );

  return (
    <section className="container-luxe py-24 lg:py-32">
      <div className="flex items-end justify-between mb-4 flex-wrap gap-4">
        <div>
          <div className="mono-label text-primary mb-3 eyebrow-rule">// Capabilities</div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-6xl leading-[1.02]">
            What we build
          </h2>
        </div>
        <Link to="/services" className="mono-label text-muted-foreground hover:text-primary">
          All services →
        </Link>
      </div>

      <div className="mt-10 border-t border-border/60">
        {rows.map((s, i) => (
          <Link
            key={s.n}
            to="/services"
            className="group relative block border-b border-border/60 overflow-hidden"
            style={{ transitionDelay: `${i * 30}ms` }}
          >
            {/* hover wash */}
            <span
              className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-[auto_1fr_auto] md:grid-cols-[5rem_1fr_auto_2.5rem] items-center gap-4 md:gap-8 px-1 py-7 md:py-9">
              <span className="mono-label text-muted-foreground group-hover:text-primary transition-colors tabular">
                {s.n}
              </span>
              <h3 className="min-w-0 font-display font-semibold uppercase tracking-tight text-xl sm:text-2xl md:text-4xl leading-tight group-hover:text-primary group-hover:translate-x-2 transition-all duration-500">
                {s.title}
              </h3>
              <p className="hidden md:block max-w-sm text-sm text-muted-foreground leading-relaxed">
                {s.body}
              </p>
              <span className="justify-self-end w-9 h-9 md:w-11 md:h-11 edge-cut border border-border grid place-items-center group-hover:border-primary group-hover:text-primary group-hover:rotate-45 transition-all duration-500">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <p className="md:hidden relative px-1 pb-6 -mt-1 text-sm text-muted-foreground leading-relaxed max-w-xl">
              {s.body}
            </p>
            {/* animated preview strip */}
            <span
              className="hidden md:block absolute right-[18%] top-1/2 -translate-y-1/2 w-40 opacity-0 scale-90 translate-x-6 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 transition-all duration-500 pointer-events-none"
              aria-hidden="true"
            >
              <img
                src={s.preview}
                alt=""
                loading="lazy"
                className="w-full aspect-[16/10] object-cover edge-cut border border-primary/40"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
