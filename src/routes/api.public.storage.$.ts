import { createFileRoute } from "@tanstack/react-router";

const ALLOWED_BUCKETS = new Set(["product-images", "certificates"]);

export const Route = createFileRoute("/api/public/storage/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const splat = (params as Record<string, string>)._splat ?? "";
        const segments = splat.split("/").filter(Boolean);
        const bucket = segments.shift() ?? "";
        const path = segments.join("/");
        if (!bucket || !path || !ALLOWED_BUCKETS.has(bucket) || path.includes("..")) {
          return new Response("Not found", { status: 404 });
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from(bucket).download(path);
        if (error || !data) {
          return new Response("Not found", { status: 404 });
        }
        return new Response(data, {
          headers: {
            "content-type": data.type || "application/octet-stream",
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
