import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import dmjShot from "@/assets/project-dmj.jpg";
import azeezShot from "@/assets/project-azeez.jpg";
import "./forms-hero.css";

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
        <span className="browser-pill">{label}</span>
      </div>
      <div className="browser-view">
        <img src={img} alt={alt} width={1280} height={800} loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
    </div>
  );
}

const FORMS = [
  {
    name: "Daily Money Journal",
    text: "Spent money and forgot where? A simple digital hisab diary.",
    href: "https://dailymoneyjournal-abdi.lovable.app/",
    action: "Open DMJ",
  },
  {
    name: "Alipur AI",
    text: "Local knowledge and AI conversation, built around the Alipur community.",
    href: "https://alipur.ai.studio",
    action: "Open Alipur AI",
  },
  {
    name: "Websites and stores",
    text: "We also design and build for businesses.",
    href: "/contact",
    action: "Start a project",
  },
];

export function Hero3D({ hero }: { hero: Record<string, any> }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.form));
        }
      },
      { rootMargin: "-70% 0px -29% 0px" },
    );
    ref.current?.querySelectorAll("[data-form]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="forms-hero container-luxe" aria-label="Intro">
      <header className="forms-intro" data-form="0">
        <h1>{hero.forms_title ?? "One studio, many forms."}</h1>
        <p>
          {hero.forms_subtitle ??
            "ABDI X CODE is a creative technology studio. We build our own products, and websites for others."}
        </p>
        <div className="forms-actions">
          <Link to="/portfolio" className="forms-btn forms-btn-main">See our work</Link>
          <Link to="/contact" className="forms-btn">Start a project</Link>
        </div>
      </header>

      <div className="forms-stage" data-active={active} aria-hidden="true">
        <div className="forms-object">
          <div className="forms-face" data-on={active === 0}>
            <img src={dmjShot} alt="" />
          </div>
          <div className="forms-face forms-chat" data-on={active === 1}>
            <span className="forms-bubble">Tell me about Alipur</span>
            <i /><i /><i />
            <small>Illustration</small>
          </div>
          <div className="forms-face" data-on={active === 2}>
            <img src={azeezShot} alt="" loading="lazy" />
          </div>
        </div>
      </div>

      {FORMS.map((f, i) => (
        <article key={f.name} className="forms-step" data-form={i}>
          <h2>{f.name}</h2>
          <p>{f.text}</p>
          <a href={f.href}>{f.action}</a>
        </article>
      ))}
    </section>
  );
}
