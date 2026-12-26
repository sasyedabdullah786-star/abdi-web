import { useState } from "react";
import { toast } from "sonner";
import { useSaveSiteContent, useSiteContent } from "@/lib/site-content";
import { uploadPhotoOrVideo } from "@/lib/uploads";

export function BrandMedia() {
  const content = useSiteContent();
  const media: any = content.brand_media ?? {};
  const logos: { url: string; name: string }[] = media.logos ?? [];
  const save = useSaveSiteContent();
  const [busy, setBusy] = useState(false);

  const store = async (patch: object) => {
    await save.mutateAsync({ key: "brand_media", value: { ...media, ...patch } });
    toast.success("Saved");
  };

  const upload = async (files: File[], kind: "logo" | "video") => {
    if (!files.length) return;
    setBusy(true);
    try {
      const urls: string[] = [];
      for (const f of files) urls.push(await uploadPhotoOrVideo(f, { folder: "product-images" }));
      if (kind === "video") await store({ intro_video: urls[0] });
      else await store({ logos: [...logos, ...urls.map((url, i) => ({ url, name: files[i].name.replace(/\.[^.]+$/, "") }))] });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-lg border border-border p-6 space-y-6">
      <label className="block">
        <strong>Moving logos</strong> (only companies you really worked with)
        <input className="block mt-2" type="file" accept="image/*" multiple disabled={busy} onChange={(e) => upload(Array.from(e.target.files ?? []), "logo")} />
      </label>
      <div className="flex flex-wrap gap-3">
        {logos.map((l, i) => (
          <button key={l.url} type="button" className="border border-border rounded p-2 text-sm" onClick={() => confirm(`Remove ${l.name}?`) && store({ logos: logos.filter((_, j) => j !== i) })}>
            <img src={l.url} alt={l.name} className="h-10" /> Remove
          </button>
        ))}
      </div>
      <label className="block">
        <strong>Intro video</strong> (short, no sound)
        <input className="block mt-2" type="file" accept="video/mp4" disabled={busy} onChange={(e) => upload(Array.from(e.target.files ?? []), "video")} />
      </label>
      {media.intro_video && (
        <div>
          <video src={media.intro_video} muted controls playsInline className="w-40 rounded" />
          <button type="button" className="text-sm underline" onClick={() => store({ intro_video: null })}>Remove video</button>
        </div>
      )}
      {busy && <p>Uploading…</p>}
    </div>
  );
}
