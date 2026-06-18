import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export type WorkItem = {
  id: string;
  slug: string;
  name: string;
  category?: string | null;
  description?: string | null;
  image?: string | null;
  tags?: string[];
  price?: number | null;
  currency?: string | null;
  href?: string;
};

export function WorkCard({ item, kind }: { item: WorkItem; kind: "service" | "portfolio" | "project" }) {
  const showPrice = kind === "service" && item.price ? `From ${item.currency ?? "₹"}${item.price.toLocaleString()}` : null;
  return (
    <Link to="/products/$slug" params={{ slug: item.slug }} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card border border-border/50">
        {item.image ? (
          <img src={item.image} alt={item.name} loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-card grid place-items-center">
            <span className="font-display text-3xl text-muted-foreground/30">{item.name.slice(0, 2).toUpperCase()}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-90" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
          {item.category && (
            <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider bg-background/70 backdrop-blur border border-primary/30 text-primary">
              {item.category}
            </span>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-xl text-foreground group-hover:text-primary transition-colors truncate">{item.name}</h3>
              {item.description && (
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{item.description}</p>
              )}
              {showPrice && <div className="text-xs text-primary mt-2">{showPrice}</div>}
            </div>
            <span className="shrink-0 w-9 h-9 rounded-full border border-border grid place-items-center group-hover:border-primary group-hover:text-primary transition">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
