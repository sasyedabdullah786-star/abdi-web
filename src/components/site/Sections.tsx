import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { rows, useStudio } from "@/lib/studio";
import { Globe } from "./Studio";

export function LitHero() {
  const s = useStudio();
  const words = s.headline.split(" ");
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <section className="lit container-luxe" onPointerMove={spot} onPointerDown={spot}>
      <div className="lit-mark" aria-hidden="true">&lt;<b>/</b>&gt;</div>
      <h1>
        {words.map((w, i) => (
          <span key={i}>
            <b style={{ animationDelay: `${i * 140}ms` }}>
              {i === words.length - 2 ? (
                <em className="ink-line">
                  {w}
                  <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 18C70 7 165 5 296 15M46 27C112 20 188 18 244 23" /></svg>
                </em>
              ) : w}
            </b>{" "}
          </span>
        ))}
      </h1>
      <p>{s.intro}</p>
      <Link to="/contact" className="home-btn">Start a project</Link>
    </section>
  );
}

// Words light up one by one as you scroll
export function Words() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { words } = useStudio();
  useEffect(() => {
    const scroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const n = ((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.25)) * el.children.length;
      Array.from(el.children).forEach((c, i) => c.classList.toggle("on", i < n));
    };
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, [words]);
  return (
    <section className="container-luxe st-sec">
      <p ref={ref} className="st-words">{words.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
    </section>
  );
}

export function Switches() {
  const list = rows(useStudio().services);
  const [open, setOpen] = useState(0);
  return (
    <section className="container-luxe st-sec">
      <h2>Flip a <em>switch.</em></h2>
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
        <h2>Play the <em>process.</em></h2>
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

export function Identity() {
  return (
    <>
      <section className="container-luxe st-sec">
        <h2>&lt; ABD"I <em>&gt;</em></h2>
        <p>A venture by ABD"I, built in Bengaluru for people anywhere.</p>
      </section>
      <Globe />
    </>
  );
}
