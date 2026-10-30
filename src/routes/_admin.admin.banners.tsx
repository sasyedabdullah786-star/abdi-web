import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { uploadToBucket } from "@/lib/uploads";
import { ArrowDown, ArrowUp, Eye, EyeOff, Save, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { friendlyAdminError } from "@/lib/friendly-error";

export const Route = createFileRoute("/_admin/admin/banners")({
  head: () => ({ meta: [{ title: "Manage Banners — ABDI X CODE Studio" }] }),
  component: BannersAdmin,
});

type Banner = {
  id: string;
  image_url: string;
  title: string | null;
  subtitle: string | null;
  link_url: string | null;
  sort_order: number;
  active: boolean;
  duration_s: number;
};

function friendly(e: unknown, fallback: string) {
  return friendlyAdminError(e, fallback);
}

function BannersAdmin() {
  const qc = useQueryClient();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");

  const { data: banners = [] } = useQuery({
    queryKey: ["admin-banners"],
    queryFn: async () => {
      const { data, error } = await supabase.from("banners").select("*").order("sort_order");
      if (error) throw error;
      return (data ?? []) as Banner[];
    },
  });

  async function handleUploadMany(files: File[]) {
    if (files.length === 0) return;
    setUploading(true);
    try {
      let order = banners.length ? Math.max(...banners.map((b) => b.sort_order)) + 1 : 0;
      let done = 0;
      for (const file of files) {
        setProgress(`${done + 1} / ${files.length}`);
        if (!file.type.startsWith("image/")) throw new Error(`"${file.name}" is not an image.`);
        const url = await uploadToBucket("product-images", file, "banners");
        const { error } = await supabase
          .from("banners")
          .insert({ image_url: url, sort_order: order++ });
        if (error) throw error;
        done++;
      }
      await qc.invalidateQueries({ queryKey: ["admin-banners"] });
      toast.success(`${done} banner${done > 1 ? "s" : ""} uploaded`);
    } catch (e) {
      toast.error(friendly(e, "Upload failed"));
      qc.invalidateQueries({ queryKey: ["admin-banners"] });
    } finally {
      setUploading(false);
      setProgress("");
    }
  }

  const patch = useMutation({
    mutationFn: async ({ id, ...fields }: Partial<Banner> & { id: string }) => {
      const { error } = await supabase.from("banners").update(fields).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-banners"] });
      qc.invalidateQueries({ queryKey: ["active-banners"] });
    },
    onError: (e) => toast.error(friendly(e, "Save failed")),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("banners").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-banners"] });
      qc.invalidateQueries({ queryKey: ["active-banners"] });
      toast.success("Banner deleted");
    },
    onError: (e) => toast.error(friendly(e, "Delete failed")),
  });

  async function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= banners.length) return;
    const a = banners[i];
    const b = banners[j];
    const [r1, r2] = await Promise.all([
      supabase.from("banners").update({ sort_order: j }).eq("id", a.id),
      supabase.from("banners").update({ sort_order: i }).eq("id", b.id),
    ]);
    if (r1.error || r2.error) toast.error(friendly(r1.error ?? r2.error, "Reorder failed"));
    qc.invalidateQueries({ queryKey: ["admin-banners"] });
    qc.invalidateQueries({ queryKey: ["active-banners"] });
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="font-display text-4xl">Banners</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Homepage slideshow — rotates automatically with arrows. You can select several photos at
            once.
          </p>
        </div>
        <label
          className={`inline-flex items-center gap-2 px-5 h-10 rounded-full bg-primary text-primary-foreground text-sm cursor-pointer ${uploading ? "opacity-50 pointer-events-none" : ""}`}
        >
          <Upload className="w-4 h-4" /> {uploading ? `Uploading ${progress}…` : "Upload banners"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              const fs = Array.from(e.target.files ?? []);
              if (fs.length) handleUploadMany(fs);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      <div className="space-y-4">
        {banners.map((b, i) => (
          <BannerRow
            key={b.id}
            banner={b}
            first={i === 0}
            last={i === banners.length - 1}
            saving={patch.isPending}
            onSave={(fields) => patch.mutate({ id: b.id, ...fields })}
            onToggle={() => patch.mutate({ id: b.id, active: !b.active })}
            onDelete={() => confirm("Delete this banner?") && del.mutate(b.id)}
            onMoveUp={() => move(i, -1)}
            onMoveDown={() => move(i, 1)}
          />
        ))}
        {banners.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
            No banners yet — upload one or more photos to start the homepage slideshow.
          </div>
        )}
      </div>

      <style>{`.input{width:100%;padding:.6rem .8rem;background:var(--background);border:1px solid var(--border);border-radius:.4rem;color:inherit;font-size:.875rem}.input:focus{outline:none;border-color:var(--primary)}`}</style>
    </div>
  );
}

function BannerRow({
  banner,
  first,
  last,
  saving,
  onSave,
  onToggle,
  onDelete,
  onMoveUp,
  onMoveDown,
}: {
  banner: Banner;
  first: boolean;
  last: boolean;
  saving: boolean;
  onSave: (fields: Partial<Banner>) => void;
  onToggle: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}) {
  const [title, setTitle] = useState(banner.title ?? "");
  const [subtitle, setSubtitle] = useState(banner.subtitle ?? "");
  const [link, setLink] = useState(banner.link_url ?? "");
  const [duration, setDuration] = useState(banner.duration_s ?? 4);

  return (
    <div
      className={`rounded-lg border p-4 flex flex-col md:flex-row gap-4 ${banner.active ? "border-border/60 bg-card/40" : "border-border/40 bg-card/20 opacity-70"}`}
    >
      <img
        src={banner.image_url}
        alt=""
        className="w-full md:w-56 aspect-[16/7] object-cover rounded border border-border/60"
      />
      <div className="flex-1 grid sm:grid-cols-2 gap-3">
        <label className="block sm:col-span-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Title (optional)
          </span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="input mt-1" />
        </label>
        <label className="block sm:col-span-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Subtitle (optional)
          </span>
          <input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="input mt-1"
          />
        </label>
        <label className="block sm:col-span-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Link (optional)
          </span>
          <input
            placeholder="/services or https://…"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="input mt-1"
          />
        </label>
        <label className="block sm:col-span-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Show for (seconds)
          </span>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="input mt-1"
          >
            {[1, 2, 3, 4, 5].map((s) => (
              <option key={s} value={s}>
                {s} second{s > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex md:flex-col items-center justify-end md:justify-center gap-1">
        <button
          type="button"
          disabled={saving}
          onClick={() =>
            onSave({
              title: title.trim() || null,
              subtitle: subtitle.trim() || null,
              link_url: link.trim() || null,
              duration_s: duration,
            })
          }
          className="p-2 rounded hover:text-primary disabled:opacity-50"
          title="Save changes"
        >
          <Save className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onToggle}
          className="p-2 rounded hover:text-primary"
          title={banner.active ? "Hide banner" : "Show banner"}
        >
          {banner.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onMoveUp}
          disabled={first}
          className="p-2 rounded hover:text-primary disabled:opacity-30"
          title="Move up"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={last}
          className="p-2 rounded hover:text-primary disabled:opacity-30"
          title="Move down"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="p-2 rounded hover:text-destructive"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
