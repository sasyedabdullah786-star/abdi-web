import { createFileRoute } from "@tanstack/react-router";
import { WorkGrid } from "@/components/site/WorkGrid";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Abd'i Web & Design Studio" },
      { name: "description", content: "Custom web development, e-commerce, brand design and motion. Agency-scale work, built by one craftsman." },
      { property: "og:title", content: "Services — Abd'i Studio" },
      { property: "og:description", content: "What we craft: websites, stores, identity, motion." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: () => <WorkGrid kind="service" eyebrow="What we do" title="Services" intro="From a single landing page to an entire commerce stack — pick a starting point or talk to us about the whole thing." />,
});
