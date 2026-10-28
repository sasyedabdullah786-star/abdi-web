import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/site/ProductCard";
import { ShieldCheck, Globe, Truck, FileCheck, MessageCircle, Heart, Share2, FileText } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/locale";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${params.slug.replace(/-/g, " ")} — ABDI X CODE Studio` }],
    links: [{ rel: "canonical", href: `/products/${params.slug}` }],
  }),
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Stone not found</h1>
      <Link to="/portfolio" className="mt-6 inline-block text-primary">← Back to shop</Link>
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
  const cart = (() => { try { return useCart(); } catch { return null; } })();

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*, categories(name)").eq("slug", slug).maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

  const { data: related = [] } = useQuery({
    queryKey: ["related", product?.category_id, slug],
    queryFn: async () => {
      if (!product?.category_id) return [];
      const { data } = await supabase.from("products").select("*, categories(name)").eq("category_id", product.category_id).neq("slug", slug).limit(4);
      return data ?? [];
    },
    enabled: !!product?.category_id,
  });

  const gallery: string[] = Array.isArray(product?.gallery) ? (product?.gallery as string[]) : [];
  const allImages = [product?.image_url, ...gallery].filter(Boolean) as string[];
  const [active, setActive] = useState(0);

  if (isLoading) return <div className="container-luxe py-32 text-center text-muted-foreground">Loading…</div>;
  if (isError || !product) return (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Stone not found</h1>
      <Link to="/portfolio" className="mt-6 inline-block text-primary">← Back to shop</Link>
    </div>
  );

  const p = {
    slug: product.slug, name: product.name,
    category: product.categories?.name ?? "Project",
    price: Number(product.price), carat: Number(product.carat ?? 0),
    currency: (product as any).currency as string | null,
    origin: product.origin ?? "—", color: product.color ?? "—",
    shape: product.shape ?? "—", dimensions: product.dimensions ?? "—",
    certification: product.certification ?? "—", treatment: product.treatment ?? "—",
    availability: product.availability, image: product.image_url ?? "",
    description: product.description ?? "",
    videoUrl: (product as any).video_url as string | null,
    certificateUrl: product.certificate_url as string | null,
  };

  const specs: [string, string][] = [
    ["Origin", p.origin], ["Weight", `${p.carat} ct`], ["Shape", p.shape],
    ["Colour", p.color], ["Dimensions", p.dimensions], ["Treatment", p.treatment],
    ["Certification", p.certification], ["Availability", p.availability],
  ];

  const waMessage = encodeURIComponent(`Hello ABDI X CODE Studio, I'm interested in the ${p.name} (${p.carat} ct, ${p.slug}).`);

  return (
    <div className="container-luxe py-12">
      <nav className="text-xs text-muted-foreground mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-primary">Home</Link><span>/</span>
        <Link to="/portfolio" className="hover:text-primary">Shop</Link><span>/</span>
        <span className="text-foreground">{p.name}</span>
      </nav>

      <div className="grid lg:grid-cols-[88px_minmax(0,1fr)_340px] gap-5 lg:gap-8 items-start">
        <div className="order-2 lg:order-1 grid grid-cols-5 lg:grid-cols-1 gap-2">
          {allImages.map((src, i) => (
            <button key={src + i} onClick={() => setActive(i)}
              className={`aspect-square rounded-md overflow-hidden border bg-card ${i === active ? "border-primary ring-1 ring-primary" : "border-border/40"}`}>
              <img src={src} alt={`${p.name} view ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
          {p.videoUrl && <a href="#product-video" className="aspect-square rounded-md border border-border/40 bg-card grid place-items-center text-[10px] uppercase tracking-wider text-primary">Video</a>}
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-card border border-border/60 glow-card">
            {allImages[active] && <img src={allImages[active]} alt={p.name} className="w-full h-full object-cover" />}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur text-xs uppercase tracking-wider text-primary border border-primary/30">
              <ShieldCheck className="w-3.5 h-3.5" /> {p.certification}
            </div>
          </div>
          {p.videoUrl && (
            <div id="product-video" className="mt-4 rounded-lg overflow-hidden border border-border/60 bg-card">
              <video controls src={p.videoUrl} className="w-full" />
            </div>
          )}
        </div>

        <div className="order-3 lg:sticky lg:top-28">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">{p.category}</div>
          <h1 className="font-display text-3xl md:text-4xl leading-tight">{p.name}</h1>
          <div className="mt-3 text-muted-foreground">{p.origin} · {p.carat} ct · {p.shape}</div>
          <div className="mt-4 flex items-center gap-2 text-xs text-primary">
            <span>★★★★★</span><span className="text-muted-foreground">Verified certified gemstone</span>
          </div>

          <div className="mt-6 rounded-lg border border-border/60 bg-card/50 p-5">
            <div className="flex items-baseline gap-4">
              <div className="font-display text-4xl text-gradient-gold">{formatPrice(p.price, p.currency)}</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">ex. shipping</div>
            </div>
            <div className={`mt-3 text-sm font-medium ${p.availability === "In Stock" ? "text-primary" : "text-accent"}`}>{p.availability}</div>
            <div className="mt-4 grid gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><Globe className="w-4 h-4 text-primary" /> Ships worldwide from Bangkok</div>
              <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-primary" /> Tracked insured delivery</div>
              <div className="flex items-center gap-2"><FileCheck className="w-4 h-4 text-primary" /> Certificate included</div>
            </div>
          </div>

          <p className="mt-6 text-foreground/85 leading-relaxed">{p.description}</p>

          <div className="mt-6 grid gap-3">
            <a href={`https://wa.me/919945485104?text=${waMessage}`} target="_blank" rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium glow-gold hover:opacity-90">
              <MessageCircle className="w-4 h-4" /> Inquire on WhatsApp
            </a>
            {cart && (
              <button onClick={() => cart.add({ slug: p.slug, name: p.name, price: p.price, image: p.image })}
                className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition">
                Add to Inquiry
              </button>
            )}
            <div className="flex gap-3">
            {p.certificateUrl && (
              <a href={p.certificateUrl} target="_blank" rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 h-12 rounded-full border border-border hover:border-primary hover:text-primary">
                <FileText className="w-4 h-4" /> Certificate
              </a>
            )}
            <button className="w-12 h-12 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition" aria-label="Wishlist"><Heart className="w-4 h-4" /></button>
            <button className="w-12 h-12 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition" aria-label="Share"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-border/60 overflow-hidden">
            <div className="px-5 py-3 bg-card/60 text-xs uppercase tracking-[0.2em] text-primary">Specifications</div>
            <dl className="divide-y divide-border/40">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[1fr_1.5fr] px-5 py-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt><dd className="text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl mb-8">You may also love</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((r) => (
              <ProductCard key={r.slug} product={{
                slug: r.slug, name: r.name, category: r.categories?.name ?? "",
                price: Number(r.price), carat: Number(r.carat ?? 0), origin: r.origin ?? "",
                color: r.color ?? "", shape: r.shape ?? "", dimensions: r.dimensions ?? "",
                certification: r.certification ?? "", treatment: r.treatment ?? "",
                availability: r.availability as "In Stock" | "Reserved" | "Sold",
                image: r.image_url ?? "", description: r.description ?? "",
              }} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
