import { createFileRoute } from "@tanstack/react-router";
import { WorkGrid } from "@/components/site/WorkGrid";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Abd'i Studio" },
      { name: "description", content: "Live and in-flight projects from Abd'i Studio." },
      { property: "og:title", content: "Projects — Abd'i Studio" },
      { property: "og:description", content: "Live and in-flight projects." },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: () => <WorkGrid kind="project" eyebrow="In motion" title="Projects" intro="Live builds and ongoing engagements." />,
});
