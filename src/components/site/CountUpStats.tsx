import { useEffect, useRef, useState } from "react";

/** Splits "50+" into "" / 50 / "+" and animates the number on first view. */
function parseStat(raw: string) {
  const m = raw.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!m) return { pre: "", num: null as number | null, post: raw };
  return { pre: m[1], num: Number(m[2].replace(/,/g, "")), post: m[3] };
}

function CountUp({ value }: { value: string }) {
  const { pre, num, post } = parseStat(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(num === null ? value : "0");

  useEffect(() => {
    const el = ref.current;
    if (num === null || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value.replace(pre, "").replace(post, ""));
      return;
    }

    let raf = 0;
    let started = false;
    const DUR = 1600;

    function run() {
      const t0 = performance.now();
      function step(t: number) {
        const p = Math.min(1, (t - t0) / DUR);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(String(Math.round(num! * eased)));
        if (p < 1) raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [num, pre, post, value]);

  return (
    <span ref={ref} className="tabular">
      {pre}
      {num === null ? display : display}
      {post}
    </span>
  );
}

export function CountUpStats({ stats }: { stats: any[] }) {
  if (!stats.length) return null;
  return (
    <section className="relative py-24 border-y border-border/40 bg-card/30 overflow-hidden">
      <div className="absolute inset-0 circuit-grid opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 sweep-light opacity-60" aria-hidden="true" />
      <div className="container-luxe relative grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s: any) => (
          <div key={s.l} className="reveal-on-scroll">
            <div className="font-display font-bold text-4xl md:text-6xl text-gradient-gold">
              <CountUp value={String(s.n)} />
            </div>
            <div className="mono-label text-muted-foreground mt-2">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
