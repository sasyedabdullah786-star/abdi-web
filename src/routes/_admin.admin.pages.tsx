import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSaveSiteContent, useSiteContentValue } from "@/lib/site-content";
import { uploadPhotoOrVideo } from "@/lib/uploads";
import { PAGES_KEY, slugify, type CustomPage, type PageBlock } from "@/lib/custom-pages";

export const Route = createFileRoute("/_admin/admin/pages")({
  head: () => ({ meta: [{ title: "Pages — Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminPages,
});

const uid = () => Math.random().toString(36).slice(2, 10);
const input = "w-full bg-background border border-border px-3 py-2 text-sm rounded";

function newBlock(type: PageBlock["type"]): PageBlock {
  const id = uid();
  if (type === "hero") return { id, type, title: "New headline", subtitle: "" };
  if (type === "text") return { id, type, heading: "", body: "" };
  if (type === "media") return { id, type, url: "", caption: "" };
  return { id, type, title: "Ready to start?", button_label: "Contact us", button_url: "/contact" };
}

function UploadBtn({ onUrl }: { onUrl: (u: string) => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <label className="text-xs text-primary cursor-pointer whitespace-nowrap">
      {busy ? "Uploading…" : "Upload"}
      <input
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          setBusy(true);
          try {
            onUrl(await uploadPhotoOrVideo(f));
          } catch (err: any) {
            toast.error(err?.message ?? "Upload failed");
          } finally {
            setBusy(false);
          }
        }}
      />
    </label>
  );
}

function AdminPages() {
  const stored = useSiteContentValue<CustomPage[]>(PAGES_KEY, []);
  const save = useSaveSiteContent();
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [sel, setSel] = useState<string | null>(null);

  const storedJson = JSON.stringify(stored ?? []);
  useEffect(() => {
    const s = JSON.parse(storedJson);
    setPages(Array.isArray(s) ? s : []);
  }, [storedJson]);

  const page = pages.find((p) => p.id === sel);
  const update = (patch: Partial<CustomPage>) =>
    setPages((ps) => ps.map((p) => (p.id === sel ? { ...p, ...patch } : p)));
  const setBlocks = (blocks: PageBlock[]) => update({ blocks });
  const updBlock = (id: string, patch: any) =>
    page && setBlocks(page.blocks.map((b) => (b.id === id ? ({ ...b, ...patch } as PageBlock) : b)));
  const move = (i: number, d: number) => {
    if (!page) return;
    const b = [...page.blocks];
    const j = i + d;
    if (j < 0 || j >= b.length) return;
    [b[i], b[j]] = [b[j], b[i]];
    setBlocks(b);
  };

  const persist = async (next = pages) => {
    const slugs = next.map((p) => p.slug);
    if (slugs.some((s) => !s)) return toast.error("Every page needs a URL slug");
    if (new Set(slugs).size !== slugs.length) return toast.error("Two pages share the same URL slug");
    try {
      await save.mutateAsync({ key: PAGES_KEY, value: next });
      toast.success("Pages saved");
    } catch (e: any) {
      toast.error(e?.message ?? "Save failed");
    }
  };

  const addPage = () => {
    const p: CustomPage = {
      id: uid(), slug: `new-page-${pages.length + 1}`, title: "New page", published: false,
      show_in_header: false, show_in_footer: false, blocks: [newBlock("hero")],
    };
    setPages([...pages, p]);
    setSel(p.id);
  };

  const removePage = (id: string) => {
    if (!confirm("Delete this page permanently?")) return;
    const next = pages.filter((p) => p.id !== id);
    setPages(next);
    setSel(null);
    persist(next);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-2">
        <button onClick={addPage} className="w-full bg-primary text-primary-foreground py-2 text-sm rounded">
          + New page
        </button>
        {pages.map((p) => (
          <button
            key={p.id}
            onClick={() => setSel(p.id)}
            className={`w-full text-left border px-3 py-2 rounded text-sm ${sel === p.id ? "border-primary" : "border-border"}`}
          >
            <div className="font-medium">{p.title}</div>
            <div className="text-xs text-muted-foreground">/p/{p.slug} · {p.published ? "Live" : "Draft"}</div>
          </button>
        ))}
        {pages.length === 0 && <p className="text-sm text-muted-foreground">No pages yet.</p>}
      </aside>

      {!page ? (
        <p className="text-muted-foreground">Select or create a page to edit.</p>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">Title
              <input className={input} value={page.title} onChange={(e) => update({ title: e.target.value })} />
            </label>
            <label className="text-sm">URL slug (/p/…)
              <input className={input} value={page.slug} onChange={(e) => update({ slug: slugify(e.target.value) })} />
            </label>
            <label className="text-sm sm:col-span-2">SEO description
              <input className={input} value={page.seo_description ?? ""} onChange={(e) => update({ seo_description: e.target.value })} />
            </label>
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            {(["published", "show_in_header", "show_in_footer"] as const).map((k) => (
              <label key={k} className="flex items-center gap-2">
                <input type="checkbox" checked={page[k]} onChange={(e) => update({ [k]: e.target.checked })} />
                {k === "published" ? "Published" : k === "show_in_header" ? "Show in top menu" : "Show in footer"}
              </label>
            ))}
          </div>

          <div className="space-y-4">
            {page.blocks.map((b, i) => (
              <div key={b.id} className="border border-border rounded p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-primary">{b.type}</span>
                  <div className="flex gap-3 text-xs">
                    <button onClick={() => move(i, -1)}>↑</button>
                    <button onClick={() => move(i, 1)}>↓</button>
                    <button className="text-destructive" onClick={() => setBlocks(page.blocks.filter((x) => x.id !== b.id))}>Delete</button>
                  </div>
                </div>
                {b.type === "hero" && (<>
                  <input className={input} placeholder="Headline" value={b.title} onChange={(e) => updBlock(b.id, { title: e.target.value })} />
                  <input className={input} placeholder="Subtitle" value={b.subtitle ?? ""} onChange={(e) => updBlock(b.id, { subtitle: e.target.value })} />
                  <div className="flex gap-2 items-center">
                    <input className={input} placeholder="Background image/video URL" value={b.media_url ?? ""} onChange={(e) => updBlock(b.id, { media_url: e.target.value })} />
                    <UploadBtn onUrl={(u) => updBlock(b.id, { media_url: u })} />
                  </div>
                </>)}
                {b.type === "text" && (<>
                  <input className={input} placeholder="Heading" value={b.heading ?? ""} onChange={(e) => updBlock(b.id, { heading: e.target.value })} />
                  <textarea className={input} rows={5} placeholder="Text" value={b.body} onChange={(e) => updBlock(b.id, { body: e.target.value })} />
                </>)}
                {b.type === "media" && (<>
                  <div className="flex gap-2 items-center">
                    <input className={input} placeholder="Image, video or YouTube URL" value={b.url} onChange={(e) => updBlock(b.id, { url: e.target.value })} />
                    <UploadBtn onUrl={(u) => updBlock(b.id, { url: u })} />
                  </div>
                  <input className={input} placeholder="Caption" value={b.caption ?? ""} onChange={(e) => updBlock(b.id, { caption: e.target.value })} />
                </>)}
                {b.type === "cta" && (<>
                  <input className={input} placeholder="Title" value={b.title} onChange={(e) => updBlock(b.id, { title: e.target.value })} />
                  <input className={input} placeholder="Button label" value={b.button_label} onChange={(e) => updBlock(b.id, { button_label: e.target.value })} />
                  <input className={input} placeholder="Button link" value={b.button_url} onChange={(e) => updBlock(b.id, { button_url: e.target.value })} />
                </>)}
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              {(["hero", "text", "media", "cta"] as const).map((t) => (
                <button key={t} onClick={() => setBlocks([...page.blocks, newBlock(t)])} className="border border-border px-3 py-1.5 text-xs rounded hover:border-primary">
                  + {t === "cta" ? "Call to action" : t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border pt-4">
            <button onClick={() => persist()} disabled={save.isPending} className="bg-primary text-primary-foreground px-5 py-2 text-sm rounded">
              {save.isPending ? "Saving…" : "Save all pages"}
            </button>
            {page.published && (
              <Link to="/p/$slug" params={{ slug: page.slug }} target="_blank" className="border border-border px-5 py-2 text-sm rounded">
                View live
              </Link>
            )}
            <button onClick={() => removePage(page.id)} className="ml-auto text-destructive text-sm">Delete page</button>
          </div>
        </div>
      )}
    </div>
  );
}
