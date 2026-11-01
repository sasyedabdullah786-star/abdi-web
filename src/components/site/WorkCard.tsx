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

export function WorkCard({
  item,
  kind,
}: {
  item: WorkItem;
  kind: "service" | "portfolio" | "project";
}) {
  const showPrice =
    kind === "service" && item.price
      ? `From ${item.currency ?? "₹"}${Number(item.price).toLocaleString("en-US")}`
      : null;
  const label =
    kind === "service"
      ? `${item.slug} — service`
      : kind === "portfolio"
        ? `${item.slug} — case study`
        : `${item.slug} — project`;

  return (
    <Link to="/products/$slug" params={{ slug: item.slug }} className="group block">
      <div className="case-frame browser-mock-wrap">
        {item.image ? (
          <div className="browser-mock">
            <div className="browser-bar">
              <span className="browser-dot" style={{ background: "oklch(0.65 0.2 25)" }} />
              <span className="browser-dot" style={{ background: "oklch(0.8 0.15 90)" }} />
              <span className="browser-dot" style={{ background: "oklch(0.72 0.17 150)" }} />
              <span className="browser-pill">{label}</span>
            </div>
            <div className="browser-view">
              <img
                src={item.image}
                alt={item.name}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes("/assets/brand/abdi-xcode-banner.png")) {
                    target.src = "/assets/brand/abdi-xcode-banner.png";
                  }
                }}
              />
              <div className="browser-sheen" />
            </div>
          </div>
        ) : (
          <div className="browser-mock">
            <div className="browser-bar">
              <span className="browser-dot" style={{ background: "oklch(0.65 0.2 25)" }} />
              <span className="browser-dot" style={{ background: "oklch(0.8 0.15 90)" }} />
              <span className="browser-dot" style={{ background: "oklch(0.72 0.17 150)" }} />
              <span className="browser-pill">{label}</span>
            </div>
            <div className="browser-view grid place-items-center aspect-[16/10] bg-gradient-to-br from-card via-background to-card">
              <span className="font-display font-bold text-5xl text-muted-foreground/25">
                {item.name.slice(0, 2).toUpperCase()}
              </span>
            </div>
          </div>
        )}

        <div className="mt-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              {item.category && (
                <span className="mono-label px-2 py-0.5 border border-primary/40 text-primary">
                  {item.category}
                </span>
              )}
              {showPrice && <span className="mono-label text-primary">{showPrice}</span>}
            </div>
            <h3 className="font-display font-semibold uppercase tracking-tight text-lg md:text-xl group-hover:text-primary transition-colors truncate">
              {item.name}
            </h3>
            {item.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{item.description}</p>
            )}
          </div>
          <span className="shrink-0 w-10 h-10 edge-cut border border-border grid place-items-center group-hover:border-primary group-hover:text-primary group-hover:rotate-45 transition-all duration-500">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
