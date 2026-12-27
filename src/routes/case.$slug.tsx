import { createFileRoute } from "@tanstack/react-router";
import { ProjectStory } from "@/components/site/ProjectStory";

export const Route = createFileRoute("/case/$slug")({
  head: () => ({ meta: [{ title: "Project — ABDI X CODE" }] }),
  component: Case,
});

function Case() {
  const { slug } = Route.useParams();
  return <ProjectStory slug={slug} />;
}
