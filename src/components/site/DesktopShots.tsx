import { useState } from "react";
import { toast } from "sonner";
import { useProjects } from "@/lib/projects";
import { useSaveSiteContent, useSiteContent } from "@/lib/site-content";
import { uploadPhotoOrVideo } from "@/lib/uploads";

export function DesktopShots() {
  const projects: any[] = useProjects();
  const ready = Object.keys(useSiteContent()).length > 0;
  const save = useSaveSiteContent();
  const [busy, setBusy] = useState(false);

  const run = async (slug: string, change: (old: string[]) => Promise<string[]>) => {
    setBusy(true);
    try {
      const current = projects.find((p) => p.slug === slug)?.desktop ?? [];
      const desktop = await change(current);
      await save.mutateAsync({ key: "project_pages", value: projects.map((p) => (p.slug === slug ? { ...p, desktop } : p)) });
      toast.success("Saved");
    } catch (e: any) {
      toast.error(e?.message ?? "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-lg border border-border p-4 space-y-4">
      <h2 className="text-2xl font-semibold">Desktop screenshots</h2>
      {projects.map((p) => (
        <div key={p.slug} className="border-t border-border pt-3 space-y-2">
          <label className="block">
            <strong>{p.name}</strong>
            <input
              className="block mt-2"
              type="file"
              accept="image/*"
              multiple
              disabled={busy || !ready}
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                e.target.value = "";
                if (files.length)
                  run(p.slug, async (old) => {
                    const urls = [...old];
                    for (const f of files) urls.push(await uploadPhotoOrVideo(f, { folder: "product-images" }));
                    return urls;
                  });
              }}
            />
          </label>
          <div className="flex flex-wrap gap-3">
            {(p.desktop ?? []).map((src: string) => (
              <button type="button" key={src} className="text-sm underline" disabled={busy} onClick={() => run(p.slug, async (old) => old.filter((s) => s !== src))}>
                <img src={src} alt="" className="h-20 rounded" />
                Remove
              </button>
            ))}
          </div>
        </div>
      ))}
      {busy && <p>Saving…</p>}
    </div>
  );
}
