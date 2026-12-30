import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { rows, useStudio } from "@/lib/studio";
import "./studio.css";

export function Hero() {
  const s = useStudio();
  return (
    <section className="st-hero container-luxe" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); }}>
      <h1>{s.headline}</h1>
      <p>{s.intro}</p>
      <Link to="/contact" className="home-btn">Start a project</Link>
    </section>
  );
}

export function Words() {
  return (
    <section className="container-luxe st-sec">
      <p className="st-words">{useStudio().words.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
    </section>
  );
}

export function Switches() {
  const list = rows(useStudio().services);
  const [open, setOpen] = useState(0);
  return (
    <section className="container-luxe st-sec">
      <h2>Flip a switch.</h2>
      {list.map((r, i) => (
        <button type="button" key={r.name} className="st-row" aria-pressed={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
          <span><b>{r.name}</b>{open === i && <small>{r.text}</small>}</span>
          <i />
        </button>
      ))}
    </section>
  );
}

export function Bars() {
  const list = rows(useStudio().steps);
  const [on, setOn] = useState(0);
  return (
    <section className="st-dark">
      <div className="container-luxe">
        <h2>Play the process.</h2>
        <div className="st-bars">
          {list.map((r, i) => (
            <button type="button" key={r.name} aria-pressed={on === i} style={{ height: `${50 + (50 * (i + 1)) / list.length}%` }} onClick={() => setOn(i)}>{r.name}</button>
          ))}
        </div>
        <p role="status">{list[on]?.text}</p>
      </div>
    </section>
  );
}

export function Globe() {
  const s = useStudio();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let a = -(Number(s.lon) || 0) * 0.01745, frame = 0;
    const draw = () => {
      const ink = getComputedStyle(c).color;
      const dot = (la: number, lo: number) => {
        const A = la * 0.01745, B = lo * 0.01745 + a;
        return [220 + 180 * Math.cos(A) * Math.sin(B), 220 - 180 * Math.sin(A), Math.cos(A) * Math.cos(B)];
      };
      g.clearRect(0, 0, 440, 440);
      g.fillStyle = ink;
      for (let la = -80; la <= 80; la += 10) for (let lo = 0; lo < 360; lo += 10) {
        const [x, y, z] = dot(la, lo);
        g.globalAlpha = z > 0 ? 0.2 + z * 0.6 : 0.06;
        g.fillRect(x, y, 3, 3);
      }
      const [x, y, z] = dot(Number(s.lat) || 0, Number(s.lon) || 0);
      g.globalAlpha = 1;
      if (z > 0) {
        g.fillStyle = "#ff5a1f";
        g.beginPath();
        g.arc(x, y, 9, 0, 7);
        g.fill();
        g.fillStyle = ink;
        g.font = "700 20px sans-serif";
        g.fillText(s.city, x + 14, y - 10);
      }
    };
    const loop = () => { a += 0.005; draw(); frame = requestAnimationFrame(loop); };
    draw();
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) loop();
    });
    io.observe(c);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [s.city, s.lat, s.lon]);
  return (
    <section className="container-luxe st-sec" style={{ textAlign: "center" }}>
      <h2>{s.globeLine}</h2>
      <canvas ref={ref} width={440} height={440} role="img" aria-label={`Globe marking ${s.city}`} />
    </section>
  );
}
