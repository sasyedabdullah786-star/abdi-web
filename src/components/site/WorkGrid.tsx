import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { WorkCard, type WorkItem } from "./WorkCard";

type Kind = "service" | "portfolio" | "project";
const ITEM_TYPE_MAP: Record<Kind, string> = {
  service: "service",
  portfolio: "portfolio",
  project: "project",
};

export function WorkGrid({
  kind,
  title,
  eyebrow,
  intro,
}: {
  kind: Kind;
  title: string;
  eyebrow: string;
  intro?: string;
}) {
  const itemType = ITEM_TYPE_MAP[kind];
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["work", itemType],
    queryFn: async () => {
      // Tolerant query: not all rows may have item_type set yet
      const { data } = await supabase
        .from("products")
        .select(
          "id, slug, name, description, image_url, price, currency, item_type, categories(name)",
        )
        .or(`item_type.eq.${itemType},item_type.is.null`)
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });
      const filtered = (data ?? []).filter((r: any) => !r.item_type || r.item_type === itemType);
      return filtered.map((r: any): WorkItem => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        category: r.categories?.name ?? null,
        description: r.description,
        image: r.image_url,
        price: r.price ? Number(r.price) : null,
        currency: r.currency,
      }));
    },
  });

  return (
    <div className="container-luxe py-20 lg:py-28">
      <div className="max-w-3xl mb-14">
        <div className="mono-label text-primary mb-3 eyebrow-rule">// {eyebrow}</div>
        <h1 className="font-display font-bold uppercase text-5xl md:text-7xl leading-[1.0] tracking-tight">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl">{intro}</p>
        )}
      </div>
      {isLoading ? (
        <div className="mono-label text-muted-foreground">Loading…</div>
      ) : items.length === 0 ? (
        <div className="edge-cut border border-dashed border-border/60 p-16 text-center text-muted-foreground">
          Nothing here yet — add{" "}
          {kind === "service" ? "services" : kind === "portfolio" ? "portfolio pieces" : "projects"}{" "}
          from the admin panel.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {items.map((it) => (
            <WorkCard key={it.id} item={it} kind={kind} />
          ))}
        </div>
      )}
    </div>
  );
}
