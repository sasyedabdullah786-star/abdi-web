import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BrowserMock } from "@/components/site/Hero3D";
import dmjShot from "@/assets/project-dmj.jpg";
import azeezShot from "@/assets/project-azeez.jpg";
import type { WorkItem } from "@/components/site/WorkCard";

export type FeaturedEntry = {
  name: string;
  tag: string;
  img?: string;
  label?: string;
  body?: string;
  slug?: string;
};

type CaseStudy = {
  name: string;
  tag: string;
  img: string;
  label: string;
  body: string;
};

const FEATURED: CaseStudy[] = [
  {
    name: "Daily Money Journal",
    tag: "Web App",
    img: dmjShot,
    label: "daily money journal",
    body: "A calm personal-finance product — designed and built end to end by the studio.",
  },
  {
    name: "Azeez Gems",
    tag: "E-commerce",
    img: azeezShot,
    label: "azeez-gems",
    body: "A luxury gemstone storefront with an editorial dark identity.",
  },
];

const FALLBACK_IMGS = [dmjShot, azeezShot];

function CaseFrame({
  c,
  size,
}: {
  c: CaseStudy & { slug?: string };
  size: "feature" | "half";
}) {
  const frameRef = useRef<HTMLDivElement>(null);

  function onTilt(e: React.PointerEvent<HTMLDivElement>) {
    const el = frameRef.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateX(${-py * 4}deg) rotateY(${px * 5}deg) translateY(-6px)`;
  }
  function reset() {
    if (frameRef.current) frameRef.current.style.transform = "";
  }

  const inner = (
    <div ref={frameRef} className="case-frame" onPointerMove={onTilt} onPointerLeave={reset}>
      <BrowserMock img={c.img} alt={`${c.name} — built by ABDI X CODE`} label={c.label} />
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mono-label text-primary mb-1.5">{c.tag}</div>
          <h3 className="font-display font-semibold uppercase tracking-tight text-xl md:text-2xl truncate">
            {c.name}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed max-w-md">{c.body}</p>
        </div>
        <span className="shrink-0 w-10 h-10 edge-cut border border-border grid place-items-center group-hover:border-primary group-hover:text-primary group-hover:rotate-45 transition-all duration-500">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );

  return c.slug ? (
    <Link to="/products/$slug" params={{ slug: c.slug }} className="group block">
      {inner}
    </Link>
  ) : (
    <div className="group block">{inner}</div>
  );
}

export function Showcase({
  items,
  featured,
}: {
  items: WorkItem[];
  featured?: FeaturedEntry[];
}) {
  const configured = (featured ?? []).filter((f) => f && f.name);

  const cases: (CaseStudy & { slug?: string })[] =
    configured.length > 0
      ? configured.map((f, i) => ({
          name: f.name,
          tag: f.tag || "Project",
          img: f.img || FALLBACK_IMGS[i % FALLBACK_IMGS.length],
          label: f.label || f.name.toLowerCase().replace(/\s+/g, "-"),
          body: f.body || "Designed and built by ABDI X CODE.",
          slug: f.slug || undefined,
        }))
      : [
          ...FEATURED.map((c) => ({ ...c })),
          ...items.slice(0, 2).map((it) => ({
            name: it.name,
            tag: it.category ?? "Project",
            img: it.image ?? "",
            label: it.slug,
            body: it.description ?? "Designed and built by ABDI X CODE.",
            slug: it.slug,
          })),
        ];

  return (
    <section className="container-luxe py-24 lg:py-32">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <div>
          <div className="mono-label text-primary mb-3 eyebrow-rule">// Selected work</div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-6xl leading-[1.02]">
            Built in the studio
          </h2>
        </div>
        <Link to="/portfolio" className="mono-label text-muted-foreground hover:text-primary">
          All work →
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        {cases.map((c, i) => (
          <CaseFrame key={`${c.name}-${i}`} c={c} size="half" />
        ))}
      </div>

      {cases.length === 0 && (
        <p className="mono-label text-muted-foreground mt-10">
          More builds are added from the studio admin as they ship.
        </p>
      )}
    </section>
  );
}
