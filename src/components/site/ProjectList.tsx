import { useProjects, projectPath } from "@/lib/projects";
import dmjShot from "@/assets/project-dmj.jpg";
import "@/routes/-home.css";

export function ProjectList({ title }: { title: string }) {
  const projects = useProjects();
  return (
    <div className="home container-luxe">
      <section className="home-hero">
        <h1>{title}</h1>
      </section>
      {projects.map((p) => {
        const image = p.screens[0] ?? (p.slug === "dmj" ? dmjShot : null);
        return (
          <a key={p.slug} className="home-case" href={projectPath(p)}>
            {image ? <img className={p.screens.length ? "shot" : undefined} src={image} alt="" loading="lazy" /> : <div className="home-type" aria-hidden="true">{p.name}</div>}
            <div>
              <h2>{p.name}</h2>
              <p>{p.summary}</p>
            </div>
          </a>
        );
      })}
    </div>
  );
}
