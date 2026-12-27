import { createFileRoute } from "@tanstack/react-router";
import { ProjectList } from "@/components/site/ProjectList";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Projects — ABDI X CODE" }] }),
  component: () => <ProjectList title="Projects" />,
});
