import { createFileRoute } from "@tanstack/react-router";
import { WorkGrid } from "@/components/site/WorkGrid";
import { useSiteContentValue } from "@/lib/site-content";
import { SERVICES_DEFAULT, SERVICES_KEY } from "@/lib/page-copy";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — ABDI X CODE Website Development Agency" },
      {
        name: "description",
        content:
          "Custom web development, e-commerce, brand design and motion. Agency-scale work, built by one craftsman.",
      },
      { property: "og:title", content: "Services — ABDI X CODE Studio" },
      { property: "og:description", content: "What we craft: websites, stores, identity, motion." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const c = { ...SERVICES_DEFAULT, ...useSiteContentValue<any>(SERVICES_KEY, {}) };
  return <WorkGrid kind="service" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />;
}
