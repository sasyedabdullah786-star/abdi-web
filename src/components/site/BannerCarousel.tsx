import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Banner = {
  id: string;
  image_url: string;
  title: string | null;
  subtitle: string | null;
  link_url: string | null;
  duration_s: number;
};

export function BannerCarousel() {
  const { data: banners = [] } = useQuery({
    queryKey: ["active-banners"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("banners")
        .select("id,image_url,title,subtitle,link_url,duration_s")
        .eq("active", true)
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as Banner[];
    },
    staleTime: 30_000,
  });

  const [idx, setIdx] = useState(0);
  const count = banners.length;
  const go = useCallback(
    (d: number) => setIdx((i) => (count ? (i + d + count) % count : 0)),
    [count],
  );

  useEffect(() => {
    if (idx >= count && count > 0) setIdx(0);
  }, [count, idx]);

  useEffect(() => {
    if (count < 2) return;
    const seconds = Math.min(Math.max(banners[idx]?.duration_s ?? 4, 1), 10);
    const t = setTimeout(() => go(1), seconds * 1000);
    return () => clearTimeout(t);
  }, [idx, count, banners, go]);

  if (count === 0) return null;

  return (
    <section
      aria-label="Announcements"
      className="relative w-full overflow-hidden border-b border-border/40 bg-card/30"
    >
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {banners.map((b) => {
          const inner = (
            <>
              <img
                src={b.image_url}
                alt={b.title ?? "Banner"}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes("/assets/brand/abdi-xcode-banner.png")) {
                    target.src = "/assets/brand/abdi-xcode-banner.png";
                  }
                }}
              />
              {(b.title || b.subtitle) && (
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent flex flex-col justify-end p-6 md:p-10">
                  {b.title && (
                    <div className="font-display text-2xl md:text-4xl text-gradient-gold">
                      {b.title}
                    </div>
                  )}
                  {b.subtitle && (
                    <div className="text-sm md:text-base text-muted-foreground mt-1 max-w-2xl">
                      {b.subtitle}
                    </div>
                  )}
                </div>
              )}
            </>
          );
          const cls = "relative w-full shrink-0 aspect-[16/9] sm:aspect-[16/6] block";
          return b.link_url ? (
            <a key={b.id} href={b.link_url} className={cls}>
              {inner}
            </a>
          ) : (
            <div key={b.id} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous banner"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 backdrop-blur border border-border/60 grid place-items-center hover:border-primary hover:text-primary transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 backdrop-blur border border-border/60 grid place-items-center hover:border-primary hover:text-primary transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                aria-label={`Go to banner ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-primary" : "w-2.5 bg-foreground/30 hover:bg-foreground/60"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
