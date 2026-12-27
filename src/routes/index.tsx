import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { LogoStrip } from "@/components/site/LogoStrip";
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

const FIXED = [
  { match: /daily money/i, page: "/dmj" as string | null, name: "Daily Money Journal", text: "Our product. A simple diary for where your money went.", image: dmjShot as string | null, href: null as string | null },
  { match: /alipur/i, page: null as string | null, name: "Alipur AI", text: "Our product. A community AI assistant with answers that show their sources.", image: null as string | null, href: "https://alipur.ai.studio" as string | null },
  { match: /azeez|arbab/i, page: null as string | null, name: "Azeez Gems", text: "Storefront design for gems and jewellery.", image: azeezShot as string | null, href: null as string | null },
];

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
        .limit(6);
      return data ?? [];
    },
  });

  // A featured admin item replaces the matching built-in card
  const fixed = FIXED.map((f) => ({ ...f, item: featured.find((p: any) => f.match.test(p.name)) as any }));
  const others = featured.filter((p: any) => !FIXED.some((f) => f.match.test(p.name)));
  const cards = [
    ...fixed.map((f) => ({
      key: f.name,
      name: f.item?.name ?? f.name,
      text: f.item?.description || f.text,
      uploaded: f.item?.image_url as string | undefined,
      image: f.image,
      slug: f.page ? undefined : (f.item?.slug as string | undefined),
      href: f.page ?? f.href,
    })),
    ...others.map((p: any) => ({ key: p.id, name: p.name, text: p.description, uploaded: p.image_url, image: null, slug: p.slug, href: null })),
  ];

  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>We build our own products. We can build yours too.</h1>
        <p>ABDI X CODE is a creative technology studio in Bengaluru, working across design, software and AI.</p>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>

      <LogoStrip />

      <section className="container-luxe" aria-label="Selected work">
        {cards.map((c) => {
          const body = (
            <>
              {c.uploaded ? (
                <img className="shot" src={c.uploaded} alt={`${c.name} screen`} loading="lazy" />
              ) : c.image ? (
                <img src={c.image} alt={`${c.name} screen`} width={1280} height={800} loading="lazy" />
              ) : (
                <div className="home-type" aria-hidden="true">{c.name}</div>
              )}
              <div>
                <h2>{c.name}</h2>
                <p>{c.text}</p>
              </div>
            </>
          );
          if (c.slug) return <Link key={c.key} className="home-case" to="/products/$slug" params={{ slug: c.slug }}>{body}</Link>;
          if (c.href) return <a key={c.key} className="home-case" href={c.href}>{body}</a>;
          return <div key={c.key} className="home-case">{body}</div>;
        })}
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
