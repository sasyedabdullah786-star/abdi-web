import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Save, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContent, useSaveSiteContent } from "@/lib/site-content";
import { useAuth } from "@/lib/auth";
import { storageProxyUrl } from "@/lib/uploads";

export const Route = createFileRoute("/_admin/admin/homepage")({
  head: () => ({ meta: [{ title: "Homepage Media — ABDI X CODE Studio Super Admin" }] }),
  component: HomepageAdmin,
});

type WorkEntry = { name: string; tag: string; img?: string; label?: string; body?: string; slug?: string };
type Stat = { n: string; l: string };
type Testimonial = { q: string; a: string; l: string };

const DEFAULT_WORK: WorkEntry[] = [
  {
    name: "Daily Money Journal",
    tag: "Web App",
    body: "A calm personal-finance product — designed and built end to end by the studio.",
  },
  {
    name: "Azeez Gems",
    tag: "E-commerce",
    body: "A luxury gemstone storefront with an editorial dark identity.",
  },
];

const MAX_VIDEO = 100 * 1024 * 1024;
const MAX_IMAGE = 20 * 1024 * 1024;

async function uploadMedia(file: File, folder: string): Promise<string> {
  const isVideo = file.type.startsWith("video/");
  const isImage = file.type.startsWith("image/");
  if (!isVideo && !isImage) throw new Error("Only images or videos are supported here.");
  const max = isVideo ? MAX_VIDEO : MAX_IMAGE;
  if (file.size > max)
    throw new Error(`File is too large — the limit is ${Math.round(max / (1024 * 1024))}MB.`);
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { upsert: true, contentType: file.type || "application/octet-stream" });
  if (error) throw new Error(`Upload failed: ${error.message}`);
  return storageProxyUrl("product-images", path);
}

function HomepageAdmin() {
  const { isSuperAdmin } = useAuth();
  const content = useSiteContent();
  const save = useSaveSiteContent();

  const [showreel, setShowreel] = useState<{ video_url?: string; poster_url?: string }>({});
  const [work, setWork] = useState<WorkEntry[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);

  useEffect(() => {
    if (loaded) return;
    setShowreel(content.showreel ?? {});
    setWork(Array.isArray(content.featured_work) ? content.featured_work : []);
    setStats(Array.isArray(content.stats) ? content.stats : []);
    setTestimonials(Array.isArray(content.testimonials) ? content.testimonials : []);
    setLoaded(true);
  }, [content, loaded]);

  if (!isSuperAdmin) {
    return (
      <div className="text-center py-12">
        <h1 className="font-display text-3xl">Super Admin Only</h1>
        <p className="text-muted-foreground mt-2">
          This area is reserved for the ABD'I master administrator.
        </p>
      </div>
    );
  }

  async function handleSave(key: string, value: unknown) {
    try {
      await save.mutateAsync({ key, value });
      toast.success(`${key} saved — live on the homepage`);
    } catch (e: any) {
      toast.error(e.message ?? "Save failed");
    }
  }

  async function doUpload(id: string, file: File, folder: string, onDone: (url: string) => void) {
    setUploading(id);
    try {
      onDone(await uploadMedia(file, folder));
      toast.success("Uploaded — click Save to publish");
    } catch (e: any) {
      toast.error(e.message ?? "Upload failed");
    } finally {
      setUploading(null);
    }
  }

  return (
    <div className="max-w-4xl space-y-10">
      <div>
        <h1 className="font-display text-4xl">Homepage Media</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Replace the showreel video, manage the Selected Work grid, stats and client quotes.
          Uploads are stored permanently in cloud storage.
        </p>
      </div>

      {/* SHOWREEL */}
      <section className="rounded-lg border border-border/60 bg-card/40 p-6">
        <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
          <h2 className="font-display text-2xl text-gradient-gold">Showreel Video</h2>
          <button
            onClick={() => handleSave("showreel", showreel)}
            disabled={save.isPending}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" /> Save showreel
          </button>
        </div>
        <div className="flex flex-wrap gap-6 items-start">
          <div className="w-56 shrink-0 aspect-video bg-muted border border-border grid place-items-center overflow-hidden">
            {showreel.video_url ? (
              <video src={showreel.video_url} poster={showreel.poster_url} className="w-full h-full object-cover" muted />
            ) : (
              <span className="text-xs text-muted-foreground px-3 text-center">
                Using the built-in studio promo video
              </span>
            )}
          </div>
          <div className="space-y-3 text-sm">
            <label className={`inline-flex items-center gap-2 px-4 h-10 rounded-full border border-dashed border-border hover:border-primary cursor-pointer ${uploading === "video" ? "opacity-50 pointer-events-none" : ""}`}>
              <Upload className="w-4 h-4" /> {uploading === "video" ? "Uploading…" : "Upload showreel video"}
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) doUpload("video", f, "showreel", (url) => setShowreel((s) => ({ ...s, video_url: url })));
                  e.target.value = "";
                }}
              />
            </label>
            <label className={`inline-flex items-center gap-2 px-4 h-10 rounded-full border border-dashed border-border hover:border-primary cursor-pointer ${uploading === "poster" ? "opacity-50 pointer-events-none" : ""}`}>
              <Upload className="w-4 h-4" /> {uploading === "poster" ? "Uploading…" : "Upload poster image"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) doUpload("poster", f, "showreel", (url) => setShowreel((s) => ({ ...s, poster_url: url })));
                  e.target.value = "";
                }}
              />
            </label>
            {(showreel.video_url || showreel.poster_url) && (
              <button
                onClick={() => setShowreel({})}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border hover:border-destructive text-muted-foreground hover:text-destructive"
              >
                <X className="w-4 h-4" /> Reset to built-in video
              </button>
            )}
            <p className="text-xs text-muted-foreground max-w-sm">
              Videos up to 100MB (MP4 / WEBM / MOV). Leave empty to keep the built-in promo video.
            </p>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="rounded-lg border border-border/60 bg-card/40 p-6">
        <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
          <h2 className="font-display text-2xl text-gradient-gold">Selected Work Grid</h2>
          <button
            onClick={() => handleSave("featured_work", work)}
            disabled={save.isPending}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" /> Save selected work
          </button>
        </div>
        {work.length === 0 && (
          <p className="text-sm text-muted-foreground mb-4">
            Empty — the homepage currently shows the built-in Daily Money Journal &amp; Azeez Gems
            case studies.
          </p>
        )}
        <div className="space-y-5">
          {work.map((w, i) => (
            <div key={i} className="rounded-md border border-border/60 bg-background/40 p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="mono-label text-primary">#{i + 1}</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    onClick={() =>
                      i > 0 &&
                      setWork(work.map((x, j) => (j === i ? work[i - 1] : j === i - 1 ? x : x)))
                    }
                    className="p-1.5 hover:text-primary"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    onClick={() =>
                      i < work.length - 1 &&
                      setWork(work.map((x, j) => (j === i ? work[i + 1] : j === i + 1 ? x : x)))
                    }
                    className="p-1.5 hover:text-primary"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => setWork(work.filter((_, j) => j !== i))}
                    className="p-1.5 hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-28 shrink-0 aspect-video bg-muted border border-border overflow-hidden grid place-items-center relative">
                  {w.img ? (
                    <>
                      <img src={w.img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setWork(work.map((x, j) => (j === i ? { ...x, img: undefined } : x)))
                        }
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-destructive grid place-items-center"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </>
                  ) : (
                    <span className="text-[10px] text-muted-foreground px-2 text-center">
                      No image — fallback artwork shows
                    </span>
                  )}
                </div>
                <div className="flex-1 grid sm:grid-cols-2 gap-3">
                  <input
                    placeholder="Project name"
                    value={w.name}
                    onChange={(e) =>
                      setWork(work.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))
                    }
                    className="input"
                  />
                  <input
                    placeholder="Tag (e.g. Web App)"
                    value={w.tag}
                    onChange={(e) =>
                      setWork(work.map((x, j) => (j === i ? { ...x, tag: e.target.value } : x)))
                    }
                    className="input"
                  />
                  <input
                    placeholder="One-line description"
                    value={w.body ?? ""}
                    onChange={(e) =>
                      setWork(work.map((x, j) => (j === i ? { ...x, body: e.target.value } : x)))
                    }
                    className="input sm:col-span-2"
                  />
                  <input
                    placeholder="Link slug (optional — opens the project page)"
                    value={w.slug ?? ""}
                    onChange={(e) =>
                      setWork(work.map((x, j) => (j === i ? { ...x, slug: e.target.value } : x)))
                    }
                    className="input"
                  />
                  <label className={`inline-flex items-center justify-center gap-2 px-4 h-10 rounded-full border border-dashed border-border hover:border-primary cursor-pointer text-sm ${uploading === `work-${i}` ? "opacity-50 pointer-events-none" : ""}`}>
                    <Upload className="w-4 h-4" />
                    {uploading === `work-${i}` ? "Uploading…" : "Upload screenshot"}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          doUpload(`work-${i}`, f, "selected-work", (url) =>
                            setWork(work.map((x, j) => (j === i ? { ...x, img: url } : x))),
                          );
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={() => setWork([...work, { name: "", tag: "" }])}
            className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border hover:border-primary text-sm"
          >
            <Plus className="w-4 h-4" /> Add project
          </button>
          {work.length === 0 && (
            <button
              onClick={() => setWork(DEFAULT_WORK)}
              className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border hover:border-primary text-sm"
            >
              <Pencil className="w-4 h-4" /> Start from current showcase
            </button>
          )}
        </div>
      </section>

      {/* STATS */}
      <section className="rounded-lg border border-border/60 bg-card/40 p-6">
        <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
          <h2 className="font-display text-2xl text-gradient-gold">Stats Row</h2>
          <button
            onClick={() => handleSave("stats", stats)}
            disabled={save.isPending || stats.length === 0}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" /> Save stats
          </button>
        </div>
        {stats.length === 0 && (
          <p className="text-sm text-muted-foreground mb-4">
            Empty — the homepage shows the built-in 50+ / 12+ / 100% / 24h defaults.
          </p>
        )}
        <div className="space-y-3">
          {stats.map((s, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input
                placeholder="50+"
                value={s.n}
                onChange={(e) =>
                  setStats(stats.map((x, j) => (j === i ? { ...x, n: e.target.value } : x)))
                }
                className="input w-28"
              />
              <input
                placeholder="Projects shipped"
                value={s.l}
                onChange={(e) =>
                  setStats(stats.map((x, j) => (j === i ? { ...x, l: e.target.value } : x)))
                }
                className="input flex-1"
              />
              <button
                type="button"
                onClick={() => setStats(stats.filter((_, j) => j !== i))}
                className="p-2 hover:text-destructive"
                aria-label="Remove stat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => setStats([...stats, { n: "", l: "" }])}
          className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border hover:border-primary text-sm mt-4"
        >
          <Plus className="w-4 h-4" /> Add stat
        </button>
      </section>

      {/* TESTIMONIALS */}
      <section className="rounded-lg border border-border/60 bg-card/40 p-6">
        <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
          <h2 className="font-display text-2xl text-gradient-gold">Client Quotes</h2>
          <button
            onClick={() => handleSave("testimonials", testimonials)}
            disabled={save.isPending || testimonials.length === 0}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" /> Save quotes
          </button>
        </div>
        {testimonials.length === 0 && (
          <p className="text-sm text-muted-foreground mb-4">
            Empty — the homepage marquee is hidden until real quotes are added here.
          </p>
        )}
        <div className="space-y-5">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-md border border-border/60 bg-background/40 p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="mono-label text-primary">#{i + 1}</span>
                <button
                  type="button"
                  onClick={() => setTestimonials(testimonials.filter((_, j) => j !== i))}
                  className="p-1.5 hover:text-destructive"
                  aria-label="Remove quote"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                placeholder="The quote"
                value={t.q}
                onChange={(e) =>
                  setTestimonials(testimonials.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)))
                }
                className="input"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  placeholder="Author name"
                  value={t.a}
                  onChange={(e) =>
                    setTestimonials(testimonials.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)))
                  }
                  className="input"
                />
                <input
                  placeholder="Role, company"
                  value={t.l}
                  onChange={(e) =>
                    setTestimonials(testimonials.map((x, j) => (j === i ? { ...x, l: e.target.value } : x)))
                  }
                  className="input"
                />
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => setTestimonials([...testimonials, { q: "", a: "", l: "" }])}
          className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border hover:border-primary text-sm mt-4"
        >
          <Plus className="w-4 h-4" /> Add quote
        </button>
      </section>
    </div>
  );
}
