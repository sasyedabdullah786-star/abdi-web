import { createFileRoute } from "@tanstack/react-router";
import { ProjectStory } from "@/components/site/ProjectStory";

export const Route = createFileRoute("/dmj")({
  head: () => ({ meta: [{ title: "Daily Money Journal — ABDI X CODE" }] }),
  component: () => <ProjectStory slug="dmj" />,
});
