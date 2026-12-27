import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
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

const SERVICES = [
  {
    name: "Web development",
    ask: "A business website, an online store or a dashboard for your team.",
    get: "A site designed for phones first, with an admin panel where it needs one.",
    proof: { label: "See Daily Money Journal", href: "/dmj" },
  },
  {
    name: "App development",
    ask: "An app your customers or staff can use on their phones.",
    get: "Clear screens, secure sign-in and the features your idea truly needs first.",
  },
  {
    name: "AI automation",
    ask: "Help with repeated replies, searching your documents or moving data between tools.",
    get: "An assistant or automated flow, with a person still in control of important decisions.",
    proof: { label: "See Alipur AI", href: "https://alipur.ai.studio" },
  },
  {
    name: "Software as a service and platforms",
    ask: "A product that many businesses or users can sign up for.",
    get: "A first working version with accounts and admin tools, ready to grow step by step.",
  },
];

function Services() {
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
        <p>Web, apps, AI automation and software products.</p>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>

      <section className="container-luxe">
        {SERVICES.map((s) => (
          <article key={s.name} className="home-case">
            <h2>{s.name}</h2>
            <div>
              <h3>You can ask for</h3>
              <p>{s.ask}</p>
              <h3 style={{ marginTop: "1.25rem" }}>You get</h3>
              <p>{s.get}</p>
              {s.proof && <p><a className="underline inline-block py-3" href={s.proof.href}>{s.proof.label}</a></p>}
            </div>
          </article>
        ))}
      </section>

      {more.length > 0 && (
        <section className="home-band">
          <div className="container-luxe">
            <h2>More services</h2>
            <ul>
              {more.map((m: any) => (
                <li key={m.id}>
                  <Link to="/products/$slug" params={{ slug: m.slug }}>
                    <h3>{m.name}</h3>
                    <p>{m.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container-luxe home-end">
        <h2>Not sure which one you need?</h2>
        <Link to="/contact" className="home-btn">Ask us</Link>
      </section>
    </div>
  );
}
