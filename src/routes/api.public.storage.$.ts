import { createFileRoute } from "@tanstack/react-router";

const ALLOWED_BUCKETS = new Set(["product-images", "certificates"]);

function getMimeType(path: string): string {
  const ext = (path.split(".").pop() || "").toLowerCase();
  switch (ext) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "gif":
      return "image/gif";
    case "svg":
      return "image/svg+xml";
    case "mp4":
      return "video/mp4";
    case "webm":
      return "video/webm";
    case "mov":
      return "video/quicktime";
    case "pdf":
      return "application/pdf";
    default:
      return "application/octet-stream";
  }
}

function bufferToArrayBuffer(buf: Uint8Array): ArrayBuffer {
  return buf.buffer.slice(
    buf.byteOffset,
    buf.byteOffset + buf.byteLength,
  ) as ArrayBuffer;
}

function handleRangeBuffer(data: ArrayBuffer, contentType: string, rangeHeader: string | null): Response {
  const total = data.byteLength;
  if (!rangeHeader || !rangeHeader.startsWith("bytes=")) {
    return new Response(data, {
      status: 200,
      headers: {
        "content-type": contentType,
        "content-length": String(total),
        "accept-ranges": "bytes",
        "cache-control": "public, max-age=31536000, immutable",
        "access-control-allow-origin": "*",
      },
    });
  }

  const parts = rangeHeader.replace(/bytes=/, "").split("-");
  const start = parseInt(parts[0], 10) || 0;
  const end = parts[1] ? parseInt(parts[1], 10) : total - 1;
  const boundedEnd = Math.min(Math.max(start, end), total - 1);
  const chunkSize = boundedEnd - start + 1;
  const chunk = data.slice(start, boundedEnd + 1);

  return new Response(chunk, {
    status: 206,
    headers: {
      "content-range": `bytes ${start}-${boundedEnd}/${total}`,
      "accept-ranges": "bytes",
      "content-length": String(chunkSize),
      "content-type": contentType,
      "cache-control": "public, max-age=31536000, immutable",
      "access-control-allow-origin": "*",
    },
  });
}

export const Route = createFileRoute("/api/public/storage/$")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const splat = (params as Record<string, string>)._splat ?? "";
        const segments = splat.split("/").filter(Boolean);
        const bucket = segments.shift() ?? "";
        const path = segments.join("/");

        if (!bucket || !path || !ALLOWED_BUCKETS.has(bucket) || path.includes("..")) {
          return new Response("Not found", { status: 404 });
        }

        const rangeHeader = request?.headers?.get("range") ?? null;
        const mimeType = getMimeType(path);

        // 1. Attempt to stream directly from Supabase Storage using admin/server client
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin.storage.from(bucket).download(path);
          if (!error && data) {
            const arr = await data.arrayBuffer();
            return handleRangeBuffer(arr, data.type || mimeType, rangeHeader);
          }
        } catch (e) {
          console.warn("[Storage API] Direct Supabase download attempt:", e);
        }

        // 2. Attempt fetching from Supabase Storage authenticated or public endpoint
        try {
          const supabaseUrl =
            process.env.SUPABASE_URL ||
            process.env.VITE_SUPABASE_URL ||
            "https://clywfzolzxohrwknvjmk.supabase.co";
          const apiKey =
            process.env.SUPABASE_SERVICE_ROLE_KEY ||
            process.env.SUPABASE_PUBLISHABLE_KEY ||
            process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

          if (apiKey) {
            const endpoints = [
              `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`,
              `${supabaseUrl}/storage/v1/object/authenticated/${bucket}/${path}`,
            ];

            for (const ep of endpoints) {
              const res = await fetch(ep, {
                headers: {
                  apikey: apiKey,
                  Authorization: `Bearer ${apiKey}`,
                  ...(rangeHeader ? { Range: rangeHeader } : {}),
                },
              });

              if (res.ok || res.status === 206) {
                const arr = await res.arrayBuffer();
                const ct = res.headers.get("content-type") || mimeType;
                return handleRangeBuffer(arr, ct, rangeHeader);
              }
            }
          }
        } catch (e) {
          console.warn("[Storage API] Authenticated fetch attempt:", e);
        }

        // 3. Fallback for built-in agency demo media (e.g. initial demo showcase or brand showcase)
        const isVideo = /\.(mp4|webm|mov)$/i.test(path);
        const isImage = /\.(jpg|jpeg|png|webp|svg)$/i.test(path);
        const fs = await import("node:fs");
        const { join } = await import("node:path");

        if (isVideo) {
          const videoPath = join(process.cwd(), "public/assets/brand/abdi-xcode-promo.mp4");
          if (fs.existsSync(videoPath)) {
            return handleRangeBuffer(bufferToArrayBuffer(fs.readFileSync(videoPath)), "video/mp4", rangeHeader);
          }
        }

        if (isImage) {
          const imgPath = join(process.cwd(), "public/assets/brand/abdi-xcode-banner.png");
          if (fs.existsSync(imgPath)) {
            return handleRangeBuffer(bufferToArrayBuffer(fs.readFileSync(imgPath)), "image/png", rangeHeader);
          }
        }

        return new Response("Object not found in storage", { status: 404 });
      },
    },
  },
});
