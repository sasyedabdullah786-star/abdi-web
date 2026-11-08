import { createFileRoute, Link } from "@tanstack/react-router";
import { useSiteContent } from "@/lib/site-content";
import { PAGES_KEY, isVideoUrl, youtubeEmbed, type CustomPage, type PageBlock } from "@/lib/custom-pages";

export const Route = createFileRoute("/p/$slug")({
  head: ({ params }) => {
    const t = params.slug.replace(/-/g, " ");
    return {
      meta: [
        { title: `${t} — ABDI X CODE` },
        { name: "description", content: `${t} by ABDI X CODE web & app studio.` },
        { property: "og:title", content: `${t} — ABDI X CODE` },
        { property: "og:description", content: `${t} by ABDI X CODE web & app studio.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CustomPageView,
});

function Media({ url, className }: { url: string; className?: string }) {
  const yt = youtubeEmbed(url);
  if (yt) return <iframe src={yt} className={`aspect-video w-full ${className ?? ""}`} allowFullScreen title="video" />;
  if (isVideoUrl(url)) return <video src={url} className={className} controls playsInline />;
  return <img src={url} alt="" className={className} loading="lazy" />;
}

function Block({ b }: { b: PageBlock }) {
  if (b.type === "hero")
    return (
      <section className="relative overflow-hidden border-b border-border/40">
        {b.media_url && !youtubeEmbed(b.media_url) && (
          <div className="absolute inset-0 opacity-30">
            {isVideoUrl(b.media_url) ? (
              <video src={b.media_url} autoPlay muted loop playsInline className="h-full w-full object-cover" />
            ) : (
              <img src={b.media_url} alt="" className="h-full w-full object-cover" />
            )}
          </div>
        )}
        <div className="container-luxe relative py-24 md:py-32" data-reveal>
          <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tight">{b.title}</h1>
          {b.subtitle && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{b.subtitle}</p>}
        </div>
      </section>
    );
  if (b.type === "text")
    return (
      <section className="container-luxe py-14 max-w-3xl" data-reveal>
        {b.heading && <h2 className="font-display text-2xl md:text-3xl uppercase mb-4">{b.heading}</h2>}
        <div className="whitespace-pre-line text-foreground/85 leading-relaxed">{b.body}</div>
      </section>
    );
  if (b.type === "media")
    return (
      <section className="container-luxe py-10" data-reveal>
        <Media url={b.url} className="w-full rounded-lg border border-border/40" />
        {b.caption && <p className="mono-label mt-3 text-muted-foreground">{b.caption}</p>}
      </section>
    );
  return (
    <section className="container-luxe py-16 text-center" data-reveal>
      <h2 className="font-display text-3xl uppercase">{b.title}</h2>
      <a href={b.button_url} className="mt-6 inline-block bg-primary text-primary-foreground px-7 py-3 mono-label">
        {b.button_label}
      </a>
    </section>
  );
}

function CustomPageView() {
  const { slug } = Route.useParams();
  const map = useSiteContent();
  const loaded = PAGES_KEY in map || Object.keys(map).length > 0;
  const pages: CustomPage[] = Array.isArray(map[PAGES_KEY]) ? map[PAGES_KEY] : [];
  const page = pages.find((p) => p.slug === slug && p.published);

  if (!page)
    return (
      <div className="container-luxe py-32 text-center">
        {loaded ? (
          <>
            <h1 className="font-display text-4xl">Page not found</h1>
            <Link to="/" className="mt-6 inline-block text-primary">Back home</Link>
          </>
        ) : (
          <p className="text-muted-foreground">Loading…</p>
        )}
      </div>
    );

  return (
    <div>
      {page.blocks.length === 0 && (
        <h1 className="container-luxe py-24 font-display text-5xl uppercase">{page.title}</h1>
      )}
      {page.blocks.map((b) => (
        <Block key={b.id} b={b} />
      ))}
    </div>
  );
}
