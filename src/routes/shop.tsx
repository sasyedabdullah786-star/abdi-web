import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/site/ProductCard";

const searchSchema = z.object({
  category: z.string().optional(),
  sort: z.enum(["featured", "price-asc", "price-desc", "carat"]).optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop Certified Gemstones — Azeez Gems BB015" },
      { name: "description", content: "Browse certified Ruby, Blue Sapphire, and rare precious gemstones from Azeez Gems." },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

type Row = {
  id: string; slug: string; name: string; price: number; carat: number | null;
  currency?: string | null;
  origin: string | null; certification: string | null; treatment: string | null;
  shape: string | null; color: string | null; dimensions: string | null;
  image_url: string | null; availability: string; featured: boolean;
  description: string | null; category_id: string | null;
  categories?: { name: string } | null;
};

function Shop() {
  const { category, sort = "featured" } = Route.useSearch();

  const { data: cats = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await supabase.from("categories").select("id,name,slug").order("sort_order");
      return data ?? [];
    },
  });

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["products", category, sort],
    queryFn: async () => {
      let q = supabase.from("products").select("*, categories(name)");
      if (category) {
        const cat = cats.find((c) => c.slug === category || c.name === category);
        if (cat) q = q.eq("category_id", cat.id);
      }
      if (sort === "price-asc") q = q.order("price", { ascending: true });
      else if (sort === "price-desc") q = q.order("price", { ascending: false });
      else if (sort === "carat") q = q.order("carat", { ascending: false });
      else q = q.order("featured", { ascending: false }).order("created_at", { ascending: false });
      const { data } = await q;
      return (data ?? []) as Row[];
    },
    enabled: !category || cats.length > 0,
  });

  const list = rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    category: r.categories?.name ?? "Gemstone",
    price: Number(r.price),
    currency: r.currency ?? "USD",
    carat: Number(r.carat ?? 0),
    origin: r.origin ?? "",
    color: r.color ?? "",
    shape: r.shape ?? "",
    dimensions: r.dimensions ?? "",
    certification: r.certification ?? "",
    treatment: r.treatment ?? "",
    availability: (r.availability as "In Stock" | "Reserved" | "Sold") ?? "In Stock",
    image: r.image_url ?? "",
    description: r.description ?? "",
    featured: r.featured,
  }));

  return (
    <div className="container-luxe py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">The Collection</div>
        <h1 className="font-display text-5xl md:text-6xl">Certified Gemstones</h1>
        <p className="mt-5 text-muted-foreground">
          Every stone in our vault arrives with full laboratory certification and verified provenance.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-10 border-y border-border/60 py-4">
        <Link to="/shop" search={{}} className={`px-4 py-1.5 rounded-full text-sm border transition ${!category ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>
          All
        </Link>
        {cats.map((c) => (
          <Link key={c.id} to="/shop" search={{ category: c.slug }} className={`px-4 py-1.5 rounded-full text-sm border transition ${category === c.slug ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>
            {c.name}
          </Link>
        ))}
        <div className="ml-auto flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">Sort:</span>
          <div className="flex gap-1">
            {([
              ["featured", "Featured"],
              ["price-asc", "Price ↑"],
              ["price-desc", "Price ↓"],
              ["carat", "Carat"],
            ] as const).map(([k, l]) => (
              <Link key={k} to="/shop" search={{ category, sort: k }} className={`px-3 py-1 rounded-full text-xs border transition ${sort === k ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="py-32 text-center text-muted-foreground">Loading collection…</div>
      ) : list.length === 0 ? (
        <div className="py-32 text-center text-muted-foreground">No gemstones match this filter yet.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
