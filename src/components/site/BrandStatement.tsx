import { useEffect, useRef, useState } from "react";

/**
 * Oversized editorial statement; words illuminate one-by-one as the section
 * scrolls into view.
 */
export function BrandStatement({
  headline = "Your business deserves more than just a website.",
  body = "It deserves a digital experience that communicates its value before you even say a word.",
}: {
  headline?: string;
  body?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = headline.split(" ");

  return (
    <section className="relative py-28 lg:py-40 overflow-hidden border-y border-border/40">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="absolute inset-0 scanlines opacity-20" aria-hidden="true" />
      <div ref={ref} className="container-luxe relative text-center">
        <h2 className="font-display font-bold uppercase leading-[1.04] tracking-tight text-[clamp(1.9rem,5.5vw,4.5rem)] max-w-5xl mx-auto">
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              className="inline-block transition-all duration-700"
              style={{
                transitionDelay: `${i * 70}ms`,
                opacity: on ? 1 : 0.08,
                transform: on ? "translateY(0)" : "translateY(0.4em)",
                filter: on ? "blur(0)" : "blur(4px)",
              }}
            >
              {i < words.length - 4 ? w : <span className="text-gradient-gold">{w}</span>}{" "}
            </span>
          ))}
        </h2>
        <p
          className="mt-8 text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed transition-opacity duration-1000"
          style={{ transitionDelay: "0.6s", opacity: on ? 1 : 0 }}
        >
          {body}
        </p>
      </div>
    </section>
  );
}
