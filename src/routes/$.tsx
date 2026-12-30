import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useStudio } from "@/lib/studio";

export const Route = createFileRoute("/$")({
  head: () => ({ meta: [{ title: "Page not found — ABDI X CODE" }, { name: "robots", content: "noindex" }] }),
  component: Lost,
});

function Lost() {
  const s = useStudio();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = (c.width = c.clientWidth), H = (c.height = c.clientHeight);
    const size = Math.min(W * 0.32, 180), base = H * 0.65;
    const nums = ["4", "0", "4"].map((t, i) => ({ t, x: W * (0.22 + i * 0.28), y: base, vx: 0, vy: 0, a: 0, home: W * (0.22 + i * 0.28) }));
    let held: (typeof nums)[number] | undefined, last = { x: 0, y: 0 }, frame = 0, time = 0;
    const level = (x: number) => base + Math.sin(x / 60 + time) * 8;
    const draw = () => {
      time += 0.03;
      g.clearRect(0, 0, W, H);
      g.fillStyle = getComputedStyle(c).color;
      g.font = `700 ${size}px sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      for (const n of nums) {
        if (n !== held && !still) {
          const under = n.y > level(n.x);
          n.vy += under ? -0.5 : 0.45;
          if (under) { n.vy *= 0.94; n.vx = n.vx * 0.97 + (n.home - n.x) * 0.0005; n.a *= 0.96; } else n.a += n.vx * 0.006;
          n.x += n.vx;
          n.y = Math.min(H - size / 3, n.y + n.vy);
          if (n.x < size / 3 || n.x > W - size / 3) { n.vx *= -0.7; n.x = Math.max(size / 3, Math.min(W - size / 3, n.x)); }
        }
        g.save();
        g.translate(n.x, n.y);
        g.rotate(n.a);
        g.fillText(n.t, 0, 0);
        g.restore();
      }
      g.fillStyle = "rgba(255,90,31,0.55)";
      g.beginPath();
      g.moveTo(0, H);
      for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, level(x));
      g.lineTo(W, H);
      g.fill();
      if (!still) frame = requestAnimationFrame(draw);
    };
    const point = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    c.onpointerdown = (e) => { last = point(e); held = nums.find((n) => Math.hypot(n.x - last.x, n.y - last.y) < size / 2); c.setPointerCapture(e.pointerId); };
    c.onpointermove = (e) => { if (!held) return; const p = point(e); held.vx = (p.x - last.x) * 0.7; held.vy = (p.y - last.y) * 0.7; held.x = p.x; held.y = p.y; last = p; if (still) draw(); };
    c.onpointerup = c.onpointercancel = () => (held = undefined);
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem 0" }}>
      <h1 className="text-4xl font-semibold">{s.lostTitle}</h1>
      <p>{s.lostText}</p>
      <Link to="/" className="inline-block underline py-3">Take me home</Link>
      <canvas ref={ref} style={{ width: "100%", height: "60vh", touchAction: "none" }} />
    </div>
  );
}
