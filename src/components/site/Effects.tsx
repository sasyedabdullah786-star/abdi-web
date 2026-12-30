import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useStudio } from "@/lib/studio";
import { useProjects } from "@/lib/projects";
import { sendMessage } from "@/lib/send-message";
import { Cord, note } from "./Cord";
import azeezShot from "@/assets/project-azeez.jpg";
import "./effects.css";

export function LitHero() {
  const s = useStudio();
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <section className="lit container-luxe" onPointerMove={spot} onPointerDown={spot}>
      <div className="lit-mark" aria-hidden="true">&lt;<b>/</b>&gt;</div>
      <h1>
        {s.headline.split(" ").map((w, i) => (
          <span key={i}><b style={{ animationDelay: `${i * 140}ms` }}>{w}</b>{" "}</span>
        ))}
      </h1>
      <p>{s.intro}</p>
      <Link to="/contact" className="home-btn">Start a project</Link>
    </section>
  );
}

// A window of light opens over your first project as you scroll
export function WorkWindow() {
  const p: any = useProjects()[0];
  const image: string = p?.desktop?.[0] ?? p?.screens?.[0] ?? azeezShot;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const scroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      el.style.setProperty("--r", `${8 + v * 130}vmax`);
    };
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, []);
  return (
    <section ref={ref} className="window" aria-label="Featured project">
      <div className="window-pin">
        <h2>See it<br />switched on.</h2>
        <div className="window-light"><img src={image} alt={p?.name ?? "Featured project"} /></div>
      </div>
    </section>
  );
}

export function LampContact() {
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState("");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const problem = await sendMessage({ name: String(f.get("name")), email: String(f.get("email")), notes: String(f.get("idea")) });
    setMsg(problem ?? "Thank you. We have your message.");
  };
  return (
    <section className={on ? "desk on" : "desk"}>
      <div className="lamp">
        <div className="shade" />
        <div className="lamp-cord"><Cord height={60} onPull={() => { setOn(!on); note(on ? 330 : 659); }} /></div>
        <div className="pole" />
        <div className="base" />
      </div>
      {on ? (
        <form onSubmit={submit}>
          <h2>Tell us your idea.</h2>
          <input name="name" placeholder="Your name" aria-label="Your name" required />
          <input name="email" type="email" placeholder="Email" aria-label="Email" required />
          <input name="idea" placeholder="What should we build?" aria-label="Your idea" required />
          <button type="submit">Send</button>
          <p role="status">{msg}</p>
        </form>
      ) : (
        <p>Pull the cord to start.</p>
      )}
    </section>
  );
}
