import { createFileRoute } from "@tanstack/react-router";
import { ProjectList } from "@/components/site/ProjectList";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [{ title: "Work — ABDI X CODE" }] }),
  component: () => <ProjectList title="Our work" />,
});
