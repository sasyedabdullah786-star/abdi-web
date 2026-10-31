import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/site/ProductCard";
import {
  Code2,
  CheckCircle2,
  Cpu,
  Layers,
  MessageCircle,
  Share2,
  Sparkles,
  ArrowRight,
  Terminal,
} from "lucide-react";
import { useLocale } from "@/lib/locale";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug.replace(/-/g, " ")} — Service & Project Details | ABDI X CODE` },
    ],
    links: [{ rel: "canonical", href: `/products/${params.slug}` }],
  }),
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Service Not Found</h1>
      <p className="text-muted-foreground mt-2">
        The requested service or project engagement could not be found.
      </p>
      <Link to="/services" className="mt-6 inline-block text-primary">
        ← Back to Services
      </Link>
    </div>
  ),
  errorComponent: ({ error }: { error: unknown }) => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-3xl">Something went wrong</h1>
      <p className="text-muted-foreground mt-2">{String((error as Error)?.message ?? error)}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { formatPrice } = useLocale();

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*, categories(name)")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

  const { data: related = [] } = useQuery({
    queryKey: ["related", product?.category_id, slug],
    queryFn: async () => {
      if (!product?.category_id) return [];
      const { data } = await supabase
        .from("products")
        .select("*, categories(name)")
        .eq("category_id", product.category_id)
        .neq("slug", slug)
        .limit(4);
      return data ?? [];
    },
    enabled: !!product?.category_id,
  });

  const gallery: string[] = Array.isArray(product?.gallery) ? (product?.gallery as string[]) : [];
  const allImages = [product?.image_url, ...gallery].filter(Boolean) as string[];
  const [active, setActive] = useState(0);

  if (isLoading)
    return (
      <div className="container-luxe py-32 text-center text-muted-foreground">
        Loading service details…
      </div>
    );
  if (isError || !product)
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-4xl">Service Not Found</h1>
        <Link to="/services" className="mt-6 inline-block text-primary">
          ← Back to Services
        </Link>
      </div>
    );

  const p = {
    slug: product.slug,
    name: product.name,
    category: product.categories?.name ?? "Custom Web Engineering",
    price: Number(product.price),
    currency: (product as Record<string, unknown>).currency as string | null,
    origin: product.origin ?? "Bangalore / Remote Global",
    stack: product.dimensions ?? "TypeScript, React, Next.js / TanStack, Tailwind",
    deliverables: product.shape ?? "Full Source Code, Production CI/CD, Documentation",
    sla: product.treatment ?? "30-Day Post-Launch Warranty & Maintenance Included",
    ownership: "100% Full Intellectual Property Assignment Upon Delivery",
    availability: product.availability || "Available for Booking",
    image: product.image_url ?? "",
    description:
      product.description ||
      "Comprehensive website and software development tailored to your exact business specifications, engineered for performance, security, and scalability.",
    videoUrl: (product as Record<string, unknown>).video_url as string | null,
  };

  const specs: [string, string][] = [
    ["Service Category", p.category],
    ["Deliverables", p.deliverables],
    ["Tech Stack", p.stack],
    ["Code Ownership", p.ownership],
    ["Service Level (SLA)", p.sla],
    ["Location / Mode", p.origin],
    ["Capacity Status", p.availability],
  ];

  const waMessage = encodeURIComponent(
    `Hello ABDI X CODE Studio, I would like to inquire about booking the "${p.name}" service (${p.slug}).`,
  );

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${p.name} — ABDI X CODE`,
          url: window.location.href,
        });
      } catch {
        // Ignored: User cancelled native share sheet
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    }
  };

  return (
    <div className="container-luxe py-12">
      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-muted-foreground mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link to="/services" className="hover:text-primary">
          Services
        </Link>
        <span>/</span>
        <span className="text-foreground">{p.name}</span>
      </nav>

      <div className="grid lg:grid-cols-[88px_minmax(0,1fr)_380px] gap-6 lg:gap-8 items-start">
        {/* Gallery Thumbnails */}
        <div className="order-2 lg:order-1 grid grid-cols-5 lg:grid-cols-1 gap-2">
          {allImages.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={`aspect-square rounded-md overflow-hidden border bg-card ${
                i === active ? "border-primary ring-1 ring-primary" : "border-border/40"
              }`}
            >
              <img
                src={src}
                alt={`${p.name} view ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
          {p.videoUrl && (
            <a
              href="#project-demo"
              className="aspect-square rounded-md border border-border/40 bg-card grid place-items-center text-[10px] uppercase tracking-wider text-primary"
            >
              Demo Clip
            </a>
          )}
        </div>

        {/* Main Media Showcase */}
        <div className="order-1 lg:order-2">
          <div className="relative aspect-video lg:aspect-[4/3] rounded-lg overflow-hidden bg-card border border-border/60 glow-card">
            {allImages[active] ? (
              <img
                src={allImages[active]}
                alt={p.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes("/assets/brand/abdi-xcode-banner.png")) {
                    target.src = "/assets/brand/abdi-xcode-banner.png";
                  }
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <Code2 className="w-16 h-16 text-primary/40" />
              </div>
            )}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur text-xs uppercase tracking-wider text-primary border border-primary/30">
              <Sparkles className="w-3.5 h-3.5" /> Service / Project Details
            </div>
          </div>

          {p.videoUrl && (
            <div
              id="project-demo"
              className="mt-4 rounded-lg overflow-hidden border border-border/60 bg-card"
            >
              <div className="p-3 bg-secondary/50 text-xs text-muted-foreground font-mono flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-primary" /> Architecture &amp; Demo Video
              </div>
              <video
                controls
                src={p.videoUrl}
                poster="/assets/brand/abdi-xcode-banner.png"
                className="w-full"
              />
            </div>
          )}
        </div>

        {/* Pricing & Project Inquiries Box */}
        <div className="order-3 lg:sticky lg:top-28">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">{p.category}</div>
          <h1 className="font-display text-3xl md:text-4xl leading-tight">{p.name}</h1>
          <div className="mt-3 text-muted-foreground text-sm flex items-center gap-2">
            <span>{p.origin}</span>
            <span>•</span>
            <span className="text-primary font-mono text-xs">{p.availability}</span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-primary">
            <span className="text-amber-400">★★★★★</span>
            <span className="text-muted-foreground">Verified ABDI X CODE Engineering Standard</span>
          </div>

          {/* Pricing & Scope Card */}
          <div className="mt-6 rounded-lg border border-border/60 bg-card/60 p-5 shadow-lg">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  Starting From
                </div>
                <div className="font-display text-4xl text-gradient-gold">
                  {formatPrice(p.price, p.currency)}
                </div>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                Fixed or Sprint
              </span>
            </div>

            <div className="mt-5 grid gap-2.5 text-xs text-muted-foreground border-t border-border/50 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Full source code repository handover &amp; deployment</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-primary flex-shrink-0" />
                <span>Engineered with modern TypeScript, React &amp; Cloud stack</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-primary flex-shrink-0" />
                <span>30-day post-launch warranty and bug-fix support</span>
              </div>
            </div>
          </div>

          {/* Service Description */}
          <div className="mt-6 text-foreground/85 leading-relaxed text-sm">
            <p>{p.description}</p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 grid gap-3">
            <a
              href={`https://wa.me/919945485104?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-semibold glow-gold hover:opacity-90 transition text-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" /> Inquire on WhatsApp
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition text-sm font-medium"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-5 h-10 rounded-full border border-border hover:border-primary hover:text-primary transition text-xs text-muted-foreground"
            >
              <Share2 className="w-3.5 h-3.5" /> Share Service Link
            </button>
          </div>

          {/* Specifications Table */}
          <div className="mt-8 rounded-xl border border-border/60 overflow-hidden bg-card/40">
            <div className="px-5 py-3 bg-secondary/40 text-xs uppercase tracking-[0.2em] text-primary font-semibold flex items-center gap-2">
              <Layers className="w-3.5 h-3.5" /> Service / Project Details
            </div>
            <dl className="divide-y divide-border/40">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] px-5 py-3 text-xs">
                  <dt className="text-muted-foreground font-medium">{k}</dt>
                  <dd className="text-foreground leading-normal">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="mt-24 border-t border-border/40 pt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="mono-label text-primary mb-1">Portfolio &amp; Solutions</div>
              <h2 className="font-display text-3xl">Related Services &amp; Projects</h2>
            </div>
            <Link
              to="/services"
              className="text-xs uppercase tracking-wider text-primary hover:underline"
            >
              View All Services →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((r) => (
              <ProductCard
                key={r.slug}
                product={{
                  slug: r.slug,
                  name: r.name,
                  category: r.categories?.name ?? "Service",
                  price: Number(r.price),
                  carat: Number(r.carat ?? 0),
                  origin: r.origin ?? "Studio",
                  color: r.color ?? "",
                  shape: r.shape ?? "",
                  dimensions: r.dimensions ?? "Bespoke",
                  certification: r.certification ?? "",
                  treatment: r.treatment ?? "",
                  availability: r.availability as "In Stock" | "Reserved" | "Sold",
                  image: r.image_url ?? "",
                  description: r.description ?? "",
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
