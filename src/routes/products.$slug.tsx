import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useLocale } from "@/lib/locale";
import "./-home.css";

export const Route = createFileRoute("/products/$slug")({
  head: () => ({ meta: [{ title: "Service — ABDI X CODE" }] }),
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useParams();
  const { formatPrice } = useLocale();
  const { data: p, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <div className="container-luxe py-32">Loading…</div>;
  if (!p) return <div className="home container-luxe home-hero"><h1>Not found</h1><p><Link to="/services">Back to services</Link></p></div>;

  const images = [p.image_url, ...(Array.isArray(p.gallery) ? p.gallery : [])].filter(Boolean) as string[];

  return (
    <div className="home">
      <section className="container-luxe home-hero">
        <h1>{p.name}</h1>
        <p>{p.description}</p>
        {Number(p.price) > 0 && <p>Starting from {formatPrice(Number(p.price), (p as any).currency)}</p>}
        <Link to="/contact" className="home-btn">Ask about this</Link>
      </section>
      <section className="container-luxe" style={{ display: "grid", gap: "1rem", paddingBottom: "4rem" }}>
        {images.map((src) => (
          <img key={src} src={src} alt={p.name} loading="lazy" style={{ maxWidth: "100%", borderRadius: 8 }} />
        ))}
        {(p as any).video_url && <video controls playsInline src={(p as any).video_url} style={{ width: "100%" }} />}
      </section>
    </div>
  );
}
