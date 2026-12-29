import { useState } from "react";
import { useProjects, projectPath, type Project } from "@/lib/projects";
import azeezShot from "@/assets/project-azeez.jpg";
import "./showcase.css";

export type Work = Project & { desktop?: string[] };

const base = { need: "", built: "", hard: "", status: "", screens: [] as string[], featured: true };
// Shown only until a project with the same name is added in admin
const EXTRA: Work[] = [
  { ...base, slug: "alipur-ai", name: "Alipur AI", summary: "A community AI assistant with answers that show their sources.", url: "https://alipur.ai.studio" },
  { ...base, slug: "azeez-gems", name: "Azeez Gems", summary: "Storefront design for gems and jewellery.", url: "", desktop: [azeezShot] },
];

// Three words or more become initials: Daily Money Journal -> DMJ
const bigWord = (name: string) => {
  const words = name.trim().split(/\s+/);
  return words.length > 2 ? words.map((w) => w[0]).join("").toUpperCase() : words[0];
};

export function Item({ p, page, bare }: { p: Work; page?: boolean; bare?: boolean }) {
  const desktop = p.desktop ?? [];
  const [view, setView] = useState<"phone" | "desktop">("phone");
  const [i, setI] = useState(0);
  const mode = desktop.length && (view === "desktop" || !p.screens.length) ? "desktop" : "phone";
  const list = mode === "desktop" ? desktop : p.screens;
  const src = list[i % (list.length || 1)];
  const word = bigWord(p.name || "Project");

  return (
    <article className="sc-item">
      <div className="sc-word" aria-hidden="true" style={{ fontSize: `min(${150 / Math.max(word.length, 3)}vw, 22rem)` }}>
        {word}
      </div>
      <div className="sc-stage">
        {mode === "desktop" ? (
          <div className="sc-window">
            <div className="sc-bar"><i /><i /><i /></div>
            <div className="sc-scroll">
              <img src={src} alt={`${p.name} desktop view`} loading="lazy" />
            </div>
          </div>
        ) : (
          <button type="button" className="sc-phone" onClick={() => setI(i + 1)} aria-label={`${p.name}: next screen`}>
            {src ? <img src={src} alt={`${p.name} phone screen`} loading="lazy" /> : <span>{p.name}</span>}
          </button>
        )}
      </div>
      {p.screens.length > 0 && desktop.length > 0 && (
        <div className="sc-tabs">
          {(["phone", "desktop"] as const).map((v) => (
            <button type="button" key={v} className="sc-tab" aria-pressed={mode === v} onClick={() => { setView(v); setI(0); }}>
              {v === "phone" ? "Phone" : "Desktop"}
            </button>
          ))}
        </div>
      )}
      {list.length > 1 && (
        <button type="button" className="sc-link" onClick={() => setI(i + 1)}>
          Next screen ({(i % list.length) + 1}/{list.length})
        </button>
      )}
      {mode === "desktop" && (
        <p>Scroll inside the window. <a href={src} target="_blank" rel="noreferrer">Open full size</a></p>
      )}
      {!bare && (
        <>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          {page && <a className="sc-link" href={projectPath(p)}>View project</a>}
          {p.url.startsWith("https://") && <a className="sc-link" href={p.url} target="_blank" rel="noreferrer">Open live</a>}
        </>
      )}
    </article>
  );
}

export function Showcase() {
  const projects = useProjects();
  const extra = EXTRA.filter((e) => !projects.some((p) => p.name.toLowerCase() === e.name.toLowerCase()));
  return (
    <section className="sc" aria-label="Selected work">
      <h2>Selected <em>work</em></h2>
      {projects.filter((p) => p.featured).map((p) => <Item key={p.slug} p={p} page />)}
      {extra.map((p) => <Item key={p.slug} p={p} />)}
    </section>
  );
}
