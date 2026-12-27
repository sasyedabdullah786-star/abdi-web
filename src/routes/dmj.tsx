import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import dmjShot from "@/assets/project-dmj.jpg";
import "./-home.css";

export const Route = createFileRoute("/dmj")({
  head: () => ({
    meta: [
      { title: "Daily Money Journal — ABDI X CODE" },
      { name: "description", content: "A simple web app for money in, money out and pending payments." },
    ],
  }),
  component: Dmj,
});

const STORY = [
  ["The need", "A simple way to manage money coming in, money going out, and payments still to pay or collect."],
  ["What we built", "A web app with a money journal and a pending list, private to each signed-in user."],
  ["The hard part", "Setting up sign-in with email and Google."],
  ["Status", "Available as a web app. PhonePe integration was planned and is not part of it yet."],
];

function Dmj() {
  // Screens come from the admin item, so new screenshots need no code change
  const { data } = useQuery({
    queryKey: ["dmj-screens"],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("image_url, gallery").ilike("name", "%daily money%").limit(1);
      return data?.[0] ?? null;
    },
  });
  const screens = [data?.image_url, ...(Array.isArray(data?.gallery) ? data.gallery : [])].filter(Boolean) as string[];

  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>Daily Money Journal</h1>
        <p>Spent money and forgot where? Write it down in seconds.</p>
        <a className="home-btn" href="https://dailymoneyjournal-abdi.lovable.app/">Open the app</a>
      </section>

      <section className="container-luxe" aria-label="Screens">
        {screens.length ? (
          <div style={{ display: "flex", gap: "1rem", overflowX: "auto", scrollSnapType: "x mandatory", paddingBottom: "1rem" }}>
            {screens.map((src, i) => (
              <img key={src} src={src} alt={`Daily Money Journal screen ${i + 1}`} style={{ height: "32rem", maxWidth: "85%", objectFit: "contain", borderRadius: 12, scrollSnapAlign: "start" }} />
            ))}
          </div>
        ) : (
          <img src={dmjShot} alt="Daily Money Journal website" style={{ width: "100%", borderRadius: 12 }} />
        )}
      </section>

      <section className="container-luxe" style={{ paddingBlock: "3rem" }}>
        {STORY.map(([title, text]) => (
          <div key={title} style={{ paddingBlock: "2rem", borderTop: "1px solid var(--border)", maxWidth: "40rem" }}>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="container-luxe home-end">
        <h2>Need something like this?</h2>
        <Link to="/contact" className="home-btn">Start a project</Link>
      </section>
    </div>
  );
}
