import { createFileRoute, Link } from "@tanstack/react-router";
import { LogoStrip } from "@/components/site/LogoStrip";
import { Story3D } from "@/components/site/Story3D";
import { Showcase } from "@/components/site/Showcase";
import "./-home.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABDI X CODE — Creative Technology Studio" },
      { name: "description", content: "A creative technology studio building its own digital products, and websites and apps for businesses." },
      { property: "og:title", content: "ABDI X CODE — Creative Technology Studio" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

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

function Home() {
  return (
    <div className="home">
      <Story3D />
      <LogoStrip />
      <Showcase />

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
