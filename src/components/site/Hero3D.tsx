import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/site/Magnetic";
import dmjShot from "@/assets/project-dmj.jpg";
import azeezShot from "@/assets/project-azeez.jpg";
import bannerShot from "@/assets/abdi-xcode-banner.png.asset.json";

/* ---------------- Ambient particle field (canvas, lightweight) ---------------- */

function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const count = window.innerWidth < 768 ? 26 : 60;

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number };
    let parts: P[] = [];

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.5 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(0.06 + Math.random() * 0.2),
        a: 0.08 + Math.random() * 0.3,
        tw: Math.random() * Math.PI * 2,
      }));
    }

    function tick(t: number) {
      ctx!.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4) p.y = h + 4;
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        const twinkle = 0.65 + 0.35 * Math.sin(t / 900 + p.tw);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `oklch(0.78 0.12 250 / ${p.a * twinkle})`;
        ctx!.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="particles-canvas" aria-hidden="true" />;
}

/* ---------------- Browser mockup ---------------- */

export function BrowserMock({
  img,
  alt,
  label,
  className = "",
  style,
  eager = false,
}: {
  img: string;
  alt: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  return (
    <div className={`browser-mock ${className}`} style={style}>
      <div className="browser-bar">
        <span className="browser-dot" style={{ background: "oklch(0.65 0.2 25)" }} />
        <span className="browser-dot" style={{ background: "oklch(0.8 0.15 90)" }} />
        <span className="browser-dot" style={{ background: "oklch(0.72 0.17 150)" }} />
        <span className="browser-pill">{label}</span>
      </div>
      <div className="browser-view">
        <img
          src={img}
          alt={alt}
          width={1280}
          height={800}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
        <div className="browser-sheen" />
      </div>
    </div>
  );
}

/* ---------------- Hero ---------------- */

export function Hero3D({ hero }: { hero: Record<string, any> }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };

    function onPointerMove(e: PointerEvent) {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    }

    function loop() {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;

      const stage = stageRef.current;
      if (stage) {
        stage.style.transform = `rotateY(${cur.x * 5}deg) rotateX(${cur.y * -3.5}deg)`;
      }
      const layers = sectionRef.current?.querySelectorAll<HTMLElement>("[data-depth]");
      layers?.forEach((el) => {
        const d = parseFloat(el.dataset.depth || "0");
        el.style.translate = `${cur.x * d * 34}px ${cur.y * d * 26}px`;
      });

      const content = contentRef.current;
      if (content) {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          content.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.85)));
          content.style.transform = `translateY(${y * 0.16}px)`;
        }
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const l1 = hero.title_line1 ?? "Websites that";
  const l2 = hero.title_line2 ?? "earn attention.";
  const l3 = hero.title_line3 ?? "And keep it.";
  const sub =
    hero.subtitle ??
    "We build distinctive digital experiences for businesses that refuse to blend in.";
  const cta1 = hero.cta_primary ?? "Explore our work";
  const cta2 = hero.cta_secondary ?? "Start a project";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden border-b border-border/40"
      aria-label="Intro"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0 bg-luxe" aria-hidden="true" />
      <div
        className="absolute -top-48 left-[8%] w-[720px] h-[720px] rounded-full bg-primary/14 blur-3xl drift-glow"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-10%] right-[-6%] w-[560px] h-[560px] rounded-full bg-accent/10 blur-3xl drift-glow"
        style={{ animationDelay: "-7s" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 circuit-grid opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 scanlines opacity-30" aria-hidden="true" />
      <ParticleField />
      <div className="absolute inset-0 sweep-light" aria-hidden="true" />

      {/* 3D stage — desktop */}
      <div
        className="hidden lg:block absolute inset-0"
        style={{ perspective: "1600px" }}
        aria-hidden="true"
      >
        <div ref={stageRef} className="hero-stage absolute inset-0">
          <div className="mock-glow w-[480px] h-[480px] bg-primary/20 top-[16%] right-[18%]" />
          <div
            className="hero-layer w-[430px] top-[9%] right-[30%] opacity-90"
            data-depth="2.2"
            style={{
              transform: "rotateY(9deg) rotateX(2deg) scale(0.98)",
              filter: "brightness(0.82) saturate(0.9)",
            }}
          >
            <BrowserMock img={azeezShot} alt="" label="azeez-gems — storefront" />
          </div>
          <div
            className="hero-layer w-[360px] bottom-[8%] right-[6%] opacity-80"
            data-depth="2.8"
            style={{
              transform: "rotateY(-12deg) rotateX(3deg) scale(0.94)",
              filter: "brightness(0.72) saturate(0.85)",
            }}
          >
            <BrowserMock img={bannerShot.url} alt="" label="abdi-xcode — showreel" />
          </div>
          <div
            className="hero-layer w-[560px] top-1/2 -translate-y-1/2 right-[7%]"
            data-depth="1"
            style={{ transform: "rotateY(-7deg) rotateX(1deg)" }}
          >
            <BrowserMock
              img={dmjShot}
              alt="Daily Money Journal — website built by ABDI X CODE"
              label="daily money journal — dashboard"
              eager
            />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="container-luxe relative z-10 flex flex-col justify-center min-h-[100svh] pt-28 pb-16 lg:pt-32"
      >
        <div className="max-w-[46rem]">
          <div
            className="hero-rise inline-flex items-center gap-2 px-4 py-1.5 edge-cut border border-primary/40 bg-card/60 mono-label text-primary mb-7"
            style={{ animationDelay: "0.15s" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-eye" />
            {hero.eyebrow ?? "Creative technology studio · Bengaluru"}
          </div>

          <h1 className="reveal-in font-display font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[clamp(2.75rem,8.5vw,7rem)]">
            <span className="reveal-mask">
              <span className="reveal-line" style={{ animationDelay: "0.3s" }}>
                {l1}
              </span>
            </span>
            <span className="reveal-mask">
              <span className="reveal-line text-gradient-gold" style={{ animationDelay: "0.42s" }}>
                {l2}
              </span>
            </span>
            <span className="reveal-mask">
              <span className="reveal-line text-foreground/60" style={{ animationDelay: "0.54s" }}>
                {l3}
              </span>
            </span>
          </h1>

          <p
            className="hero-rise mt-7 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
            style={{ animationDelay: "0.75s" }}
          >
            {sub}
          </p>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.9s" }}>
            <Magnetic>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2.5 px-8 h-12 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium tracking-[0.08em] uppercase text-sm glow-gold"
              >
                {cta1} <ArrowRight className="w-4 h-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 h-12 edge-cut border border-border hover:border-primary hover:text-primary transition uppercase text-sm tracking-[0.08em]"
              >
                {cta2} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* Mobile composition — art-directed device stack */}
        <div className="lg:hidden mt-14 relative max-w-md mx-auto w-full">
          <div
            className="hero-rise absolute -top-6 -right-4 w-[62%] opacity-70"
            style={{ animationDelay: "1.05s", rotate: "5deg" }}
            aria-hidden="true"
          >
            <BrowserMock img={azeezShot} alt="" label="azeez-gems" />
          </div>
          <div className="hero-rise relative w-[86%]" style={{ animationDelay: "1s", rotate: "-3deg" }}>
            <BrowserMock img={dmjShot} alt="" label="daily money journal" eager />
          </div>
          <div className="hero-rise mt-8 flex justify-center" style={{ animationDelay: "1.2s" }}>
            <div className="mono-label text-muted-foreground">Scroll to explore ↓</div>
          </div>
        </div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-6 left-0 right-0 z-10 hidden lg:flex justify-center" aria-hidden="true">
        <div className="mono-label text-muted-foreground/70">Scroll to explore ↓</div>
      </div>
    </section>
  );
}
