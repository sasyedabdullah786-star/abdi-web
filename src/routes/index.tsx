import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { LogoStrip } from "@/components/site/LogoStrip";
import { Logo3D } from "@/components/site/Logo3D";
import { useProjects, projectPath } from "@/lib/projects";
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
  { name: "Alipur AI", match: /alipur/i, text: "Our product. A community AI assistant with answers that show their sources.", image: null as string | null, href: "https://alipur.ai.studio" as string | null },
  { name: "Azeez Gems", match: /azeez/i, text: "Storefront design for gems and jewellery.", image: azeezShot as string | null, href: null as string | null },
];

const SERVICES = [
  ["Web development", "Business sites, online stores and dashboards designed for phones first."],
  ["App development", "Apps your customers or staff can use on their phones."],
  ["AI automation", "Less repeated work, with a person still in control."],
  ["Software as a service and platforms", "Products many businesses or users can sign up for."],
];

const STEPS = [
  ["Understand", "We agree on the problem before talking about screens."],
  ["Design", "You see and try the design before we build it."],
  ["Build", "We deliver in small parts, so you can check progress."],
  ["Launch", "We test, publish and fix what real use shows us."],
];

type Card = { name: string; text: string; image?: string | null; phone?: boolean; href?: string | null; slug?: string };

function Home() {
  const projects = useProjects();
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

  // Order: project pages from admin, then built-in cards, then other featured items
  const own: Card[] = projects
    .filter((p) => p.featured)
    .map((p) => ({ name: p.name, text: p.summary, image: p.screens[0] ?? (p.slug === "dmj" ? dmjShot : null), phone: p.screens.length > 0, href: projectPath(p) }));
  const taken = (name: string) => projects.some((p) => p.name.toLowerCase() === name.toLowerCase());
  const fixed: Card[] = FIXED.filter((f) => !taken(f.name)).map((f) => {
    const item: any = featured.find((p: any) => f.match.test(p.name));
    return { name: f.name, text: item?.description || f.text, image: item?.image_url || f.image, phone: !!item?.image_url, href: f.href, slug: item?.slug };
  });
  const others: Card[] = featured
    .filter((p: any) => !taken(p.name) && !FIXED.some((f) => f.match.test(p.name)))
    .map((p: any) => ({ name: p.name, text: p.description, image: p.image_url, phone: true, slug: p.slug }));

  return (
    <div className="home">
      <section className="container-luxe home-hero has-3d">
        <Logo3D />
        <h1>We build our own products. We can build yours too.</h1>
        <p>ABDI X CODE is a creative technology studio in Bengaluru, working across design, software and AI.</p>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>

      <LogoStrip />

      <section className="container-luxe" aria-label="Selected work">
        {[...own, ...fixed, ...others].map((c) => {
          const body = (
            <>
              {c.image ? (
                <img className={c.phone ? "shot" : undefined} src={c.image} alt={`${c.name} screen`} loading="lazy" />
              ) : (
                <div className="home-type" aria-hidden="true">{c.name}</div>
              )}
              <div>
                <h2>{c.name}</h2>
                <p>{c.text}</p>
              </div>
            </>
          );
          if (c.slug) return <Link key={c.name} className="home-case" to="/products/$slug" params={{ slug: c.slug }}>{body}</Link>;
          if (c.href) return <a key={c.name} className="home-case" href={c.href}>{body}</a>;
          return <div key={c.name} className="home-case">{body}</div>;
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
