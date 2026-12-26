import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import dmjShot from "@/assets/project-dmj.jpg";
import azeezShot from "@/assets/project-azeez.jpg";
import "./-home.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABDI X CODE — Creative Technology Studio" },
      { name: "description", content: "A creative technology studio building its own digital products, and websites and apps for businesses." },
      { property: "og:title", content: "ABDI X CODE — Creative Technology Studio" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const SERVICES = [
  ["Websites and e-commerce", "Business sites and online stores designed for phones first."],
  ["Web applications", "Dashboards, portals and tools your team uses every day."],
  ["AI-powered products", "Assistants and knowledge search with clear sources."],
  ["Design and automation", "Interface design, and less repeated manual work."],
];

const STEPS = [
  ["Understand", "We agree on the problem before talking about screens."],
  ["Design", "You see and try the design before we build it."],
  ["Build", "We deliver in small parts, so you can check progress."],
  ["Launch", "We test, publish and fix what real use shows us."],
];

function Home() {
  const { data: featured = [] } = useQuery({
    queryKey: ["home-featured"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id, slug, name, description, image_url")
        .eq("featured", true)
        .neq("item_type", "service")
        .limit(4);
      return data ?? [];
    },
  });

  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>We build our own products. We can build yours too.</h1>
        <p>ABDI X CODE is a creative technology studio in Bengaluru, working across design, software and AI.</p>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>

      <section className="container-luxe" aria-label="Selected work">
        <a className="home-case" href="https://dailymoneyjournal-abdi.lovable.app/">
          <img src={dmjShot} alt="Daily Money Journal website" width={1280} height={800} />
          <div>
            <h2>Daily Money Journal</h2>
            <p>Our product. A simple diary for where your money went.</p>
          </div>
        </a>
        <a className="home-case" href="https://alipur.ai.studio">
          <div className="home-type" aria-hidden="true">Alipur AI</div>
          <div>
            <h2>Alipur AI</h2>
            <p>Our product. Local knowledge and conversation for the Alipur community.</p>
          </div>
        </a>
        <div className="home-case">
          <img src={azeezShot} alt="Azeez Gems storefront design" width={1280} height={800} loading="lazy" />
          <div>
            <h2>Azeez Gems</h2>
            <p>Storefront design for gems and jewellery.</p>
          </div>
        </div>
        {featured
          .filter((p: any) => !/daily money|azeez|alipur/i.test(p.name))
          .map((p: any) => (
            <Link key={p.id} className="home-case" to="/products/$slug" params={{ slug: p.slug }}>
              {p.image_url ? <img src={p.image_url} alt="" loading="lazy" /> : <div className="home-type" aria-hidden="true">{p.name}</div>}
              <div>
                <h2>{p.name}</h2>
                <p>{p.description}</p>
              </div>
            </Link>
          ))}
      </section>

      <section className="home-band">
        <div className="container-luxe">
          <h2>What we do</h2>
          <ul>
            {SERVICES.map(([name, text]) => (
              <li key={name}><h3>{name}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-luxe home-process">
        <h2>How we work</h2>
        <ol>
          {STEPS.map(([name, text]) => (
            <li key={name}><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="container-luxe home-end">
        <h2>Have a problem worth solving?</h2>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>
    </div>
  );
}
