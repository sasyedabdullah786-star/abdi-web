import { createFileRoute } from "@tanstack/react-router";
import { WorkGrid } from "@/components/site/WorkGrid";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — ABDI X CODE Studio" },
      {
        name: "description",
        content: "Selected work — brands, products, and interfaces shipped by ABDI X CODE.",
      },
      { property: "og:title", content: "Portfolio — ABDI X CODE Studio" },
      { property: "og:description", content: "Selected work across web, commerce and identity." },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: () => (
    <WorkGrid
      kind="portfolio"
      eyebrow="Selected work"
      title="Portfolio"
      intro="A handful of pieces we're proud of. Every one shipped end-to-end — strategy, design, and code."
    />
  ),
});
