import { useEffect, useRef, useState } from "react";

const STAGES = [
  {
    n: "01",
    t: "Discover",
    d: "We dig into your business, audience and competitors, then define what the website actually has to do.",
  },
  {
    n: "02",
    t: "Design",
    d: "Typography, layout, motion and art direction — explored in the open, reviewed with you, refined until it sings.",
  },
  {
    n: "03",
    t: "Develop",
    d: "Hand-written, type-safe code. Fast loads, real CMS control, accessibility and SEO built in from the start.",
  },
  {
    n: "04",
    t: "Launch",
    d: "We ship, measure and tune — then stay close for iterations, content updates and growth.",
  },
];

export function ProcessJourney() {
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fillRef.current?.style.setProperty("transform", "scaleY(1)");
      setActiveCount(STAGES.length);
      return;
    }

    let raf = 0;
    function update() {
      const rail = railRef.current;
      if (!rail) return;
      const r = rail.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress 0 → 1 as the rail travels through the viewport
      const raw = (vh * 0.75 - r.top) / (r.height + vh * 0.35);
      const p = Math.max(0, Math.min(1, raw));
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${p})`;
      }
      setActiveCount(Math.floor(p * STAGES.length + 0.25));
    }
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="container-luxe py-24 lg:py-32">
      <div className="mb-14 max-w-2xl">
        <div className="mono-label text-primary mb-3 eyebrow-rule">// The process</div>
        <h2 className="font-display font-bold uppercase text-4xl md:text-6xl leading-[1.02]">
          How a project moves
        </h2>
      </div>

      <div ref={railRef} className="relative max-w-3xl mx-auto">
        {/* rail line */}
        <div className="process-rail absolute left-[1.4rem] md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2">
          <div className="process-line-bg" />
          <div ref={fillRef} className="process-line-fill" style={{ transform: "scaleY(0)" }} />
        </div>

        <div className="space-y-12 md:space-y-20">
          {STAGES.map((s, i) => {
            const active = i < activeCount;
            const left = i % 2 === 0;
            return (
              <div
                key={s.n}
                className={`relative grid md:grid-cols-2 gap-6 md:gap-16 pl-14 md:pl-0 ${
                  left ? "" : ""
                }`}
              >
                {/* node */}
                <div
                  ref={(el) => {
                    nodesRef.current[i] = el;
                  }}
                  className={`process-node absolute left-0 md:left-1/2 top-1 -translate-x-0 md:-translate-x-1/2 w-11 h-11 edge-cut border bg-background grid place-items-center ${
                    active ? "is-active" : ""
                  }`}
                >
                  <span className="mono-label text-primary tabular">{s.n}</span>
                </div>
                <div className={left ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}>
                  <h3 className="font-display font-bold uppercase text-2xl md:text-4xl tracking-tight">
                    {s.t}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed max-w-md md:max-w-none">
                    {s.d}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
