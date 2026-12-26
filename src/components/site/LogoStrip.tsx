import { useSiteContentValue } from "@/lib/site-content";

type Media = { logos?: { url: string; name: string }[] };

export function LogoStrip() {
  const logos = useSiteContentValue<Media>("brand_media", {}).logos ?? [];
  if (!logos.length) return null;
  // Repeat short lists so one half is always wider than the screen
  const half = Array.from({ length: Math.ceil(8 / logos.length) }, () => logos).flat();

  return (
    <section aria-label="Who we have worked with" style={{ overflow: "hidden", paddingBlock: "2.5rem" }}>
      <h2 className="container-luxe" style={{ fontSize: "1rem", marginBottom: "1.25rem" }}>Who we’ve worked with</h2>
      <div className="marquee-track" style={{ display: "flex", width: "max-content" }}>
        {[...half, ...half].map((l, i) => (
          <div key={i} style={{ marginRight: "1rem", width: 140, height: 72, display: "grid", placeItems: "center", background: "#fff", borderRadius: 8 }}>
            <img src={l.url} alt={i < logos.length ? l.name : ""} style={{ maxWidth: 110, maxHeight: 48, filter: "grayscale(1)" }} />
          </div>
        ))}
      </div>
    </section>
  );
}
