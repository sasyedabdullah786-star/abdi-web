import { createFileRoute, Link } from "@tanstack/react-router";
import { useSiteContentValue } from "@/lib/site-content";
import { ABOUT_DEFAULT, ABOUT_KEY } from "@/lib/page-copy";
import "./-home.css";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — ABDI X CODE" }, { name: "description", content: "An independent creative technology studio in Bengaluru." }] }),
  component: About,
});

function About() {
  const c = { ...ABOUT_DEFAULT, ...useSiteContentValue<any>(ABOUT_KEY, {}) };
  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>{c.title1} {c.title2}</h1>
        <p>{c.intro1}</p>
        <p>{c.intro2}</p>
      </section>

      <section className="home-band">
        <div className="container-luxe">
          {/* clip, not hidden, so the brackets can follow the page scroll */}
          <div className="about-mark" style={{ overflow: "clip" }}>
            <span aria-hidden="true">&lt;</span>
            <span>{c.founder_name}</span>
            <span aria-hidden="true">&gt;</span>
          </div>
          {c.photo && <img src={c.photo} alt={c.founder_name} style={{ width: "14rem", borderRadius: 8 }} />}
          <h2 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>{c.founder_role} {c.founder_name}</h2>
          {c.founder_quote && <p>{c.founder_quote}</p>}
          <p>{c.founder_bio}</p>
          <p>{c.location}</p>
        </div>
      </section>

      <section className="container-luxe home-process">
        <h2>What we believe</h2>
        {c.principles.map((p: any) => (
          <div className="story-block" key={p.t} style={{ paddingBlock: "1.5rem", borderTop: "1px solid var(--border)" }}>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        ))}
      </section>

      <section className="container-luxe home-end">
        <h2>{c.cta_title}</h2>
        <Link to="/contact" className="home-btn">{c.cta_button}</Link>
      </section>
    </div>
  );
}
