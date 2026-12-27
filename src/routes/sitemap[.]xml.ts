import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Absolute URLs are required by search engines; use whatever address served this request.
        const origin = new URL(request.url).origin;

        let slugs: string[] = [];
        let cases: string[] = ["/dmj"];
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data: products } = await supabaseAdmin
            .from("products")
            .select("slug")
            .order("updated_at", { ascending: false });
          slugs = (products ?? []).map((p) => p.slug);
          const { data: row } = await (supabaseAdmin as any)
            .from("site_content")
            .select("value")
            .eq("key", "project_pages")
            .maybeSingle();
          if (Array.isArray(row?.value)) {
            cases = row.value.map((p: any) => (p.slug === "dmj" ? "/dmj" : `/case/${encodeURIComponent(p.slug)}`));
          }
        } catch (e) {
          console.warn("[sitemap] Could not load content:", e);
        }

        const paths = [
          "/",
          "/portfolio",
          "/services",
          "/about",
          "/contact",
          "/privacy",
          "/terms",
          ...cases,
          ...slugs.map((s) => `/products/${encodeURIComponent(s)}`),
        ];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...paths.map(
            (p) => `  <url><loc>${origin}${p}</loc><changefreq>weekly</changefreq></url>`,
          ),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
