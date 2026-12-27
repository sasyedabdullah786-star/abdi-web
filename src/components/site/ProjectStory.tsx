import { Link } from "@tanstack/react-router";
import { useProjects } from "@/lib/projects";
import dmjShot from "@/assets/project-dmj.jpg";
import "@/routes/-home.css";

export function ProjectStory({ slug }: { slug: string }) {
  const p = useProjects().find((x) => x.slug === slug);
  if (!p) return <div className="home container-luxe home-hero"><h1>Project not found</h1></div>;

  const story = [
    ["The need", p.need],
    ["What we built", p.built],
    ["The hard part", p.hard],
    ["Status", p.status],
  ].filter(([, text]) => text);

  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>{p.name}</h1>
        <p>{p.summary}</p>
        {p.url.startsWith("https://") && <a className="home-btn" href={p.url}>Open the app</a>}
      </section>

      <section className="container-luxe" aria-label="Screens">
        {p.screens.length ? (
          <div style={{ display: "flex", gap: "1rem", overflowX: "auto", scrollSnapType: "x mandatory", paddingBottom: "1rem" }}>
            {p.screens.map((src, i) => (
              <img key={src} src={src} alt={`${p.name} screen ${i + 1}`} style={{ height: "32rem", maxWidth: "85%", objectFit: "contain", borderRadius: 12, scrollSnapAlign: "start" }} />
            ))}
          </div>
        ) : (
          slug === "dmj" && <img src={dmjShot} alt="Daily Money Journal website" style={{ width: "100%", borderRadius: 12 }} />
        )}
      </section>

      <section className="container-luxe" style={{ paddingBlock: "3rem" }}>
        {story.map(([title, text]) => (
          <div key={title} style={{ paddingBlock: "2rem", borderTop: "1px solid var(--border)", maxWidth: "40rem" }}>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="container-luxe home-end">
        <h2>Need something like this?</h2>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>
    </div>
  );
}
