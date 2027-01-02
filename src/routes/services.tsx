import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { rows, useStudio } from "@/lib/studio";
import "./-home.css";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Web, App and AI Automation Services — ABDI X CODE" },
      { name: "description", content: "Web development, app development, AI automation and software as a service, from a technology studio in Bengaluru." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function Services() {
  // Same list as the homepage: Admin > Dashboard > Home page and 404 > Services
  const list = rows(useStudio().services);
  const { data: more = [] } = useQuery({
    queryKey: ["service-items"],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("id, slug, name, description").eq("item_type", "service");
      return data ?? [];
    },
  });

  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>Tell us the problem. We build the technology.</h1>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>
      <section className="container-luxe">
        {list.map((s) => (
          <article key={s.name} className="home-case">
            <h2>{s.name}</h2>
            <p>{s.text}</p>
          </article>
        ))}
        {more.map((m: any) => (
          <article key={m.id} className="home-case">
            <h2>{m.name}</h2>
            <div>
              <p>{m.description}</p>
              <Link className="underline inline-block py-3" to="/products/$slug" params={{ slug: m.slug }}>Details</Link>
            </div>
          </article>
        ))}
      </section>
      <section className="container-luxe home-end">
        <h2>Not sure which one you need?</h2>
        <Link to="/contact" className="home-btn">Ask us</Link>
      </section>
    </div>
  );
}
