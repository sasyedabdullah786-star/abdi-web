import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSaveSiteContent, useSiteContent } from "@/lib/site-content";
import { uploadPhotoOrVideo } from "@/lib/uploads";
import {
  ABOUT_DEFAULT,
  ABOUT_KEY,
  SERVICES_DEFAULT,
  SERVICES_KEY,
  type AboutCopy,
  type ServicesCopy,
} from "@/lib/page-copy";

export const Route = createFileRoute("/_admin/admin/about")({
  head: () => ({ meta: [{ title: "About & Services — Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminAbout,
});

const input = "w-full bg-background border border-border px-3 py-2 text-sm rounded";

function F({ label, value, onChange, area }: { label: string; value: string; onChange: (v: string) => void; area?: boolean }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      {area ? (
        <textarea className={input} rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={input} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function AdminAbout() {
  const map = useSiteContent();
  const save = useSaveSiteContent();
  const [a, setA] = useState<AboutCopy>(ABOUT_DEFAULT);
  const [s, setS] = useState<ServicesCopy>(SERVICES_DEFAULT);
  const aj = JSON.stringify(map[ABOUT_KEY] ?? null);
  const sj = JSON.stringify(map[SERVICES_KEY] ?? null);
  useEffect(() => setA({ ...ABOUT_DEFAULT, ...(JSON.parse(aj) ?? {}) }), [aj]);
  useEffect(() => setS({ ...SERVICES_DEFAULT, ...(JSON.parse(sj) ?? {}) }), [sj]);

  const up = (k: keyof AboutCopy) => (v: string) => setA((p) => ({ ...p, [k]: v }));
  const persist = async (key: string, value: any) => {
    try {
      await save.mutateAsync({ key, value });
      toast.success("Saved — live now");
    } catch (e: any) {
      toast.error(e?.message ?? "Save failed");
    }
  };

  return (
    <div className="space-y-10 max-w-3xl">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">About page</h2>
        <F label="Small label" value={a.eyebrow} onChange={up("eyebrow")} />
        <F label="Headline line 1" value={a.title1} onChange={up("title1")} />
        <F label="Headline line 2" value={a.title2} onChange={up("title2")} />
        <F label="Intro paragraph 1" value={a.intro1} onChange={up("intro1")} area />
        <F label="Intro paragraph 2" value={a.intro2} onChange={up("intro2")} area />
        <div className="flex items-end gap-3">
          <div className="flex-1"><F label="Founder photo (link — leave empty for logo)" value={a.photo} onChange={up("photo")} /></div>
          <label className="text-sm text-primary cursor-pointer pb-2">
            Upload
            <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try { up("photo")(await uploadPhotoOrVideo(f)); } catch (err: any) { toast.error(err?.message ?? "Upload failed"); }
            }} />
          </label>
        </div>
        <F label="Founder role" value={a.founder_role} onChange={up("founder_role")} />
        <F label="Founder name" value={a.founder_name} onChange={up("founder_name")} />
        <F label="Founder quote" value={a.founder_quote} onChange={up("founder_quote")} area />
        <F label="Founder background" value={a.founder_bio} onChange={up("founder_bio")} area />
        <F label="Location tag" value={a.location} onChange={up("location")} />
        <div className="space-y-2">
          <span className="text-xs text-muted-foreground">Principles</span>
          {a.principles.map((p, i) => (
            <div key={i} className="flex gap-2">
              <input className={input + " max-w-[10rem]"} value={p.t} onChange={(e) => setA((x) => ({ ...x, principles: x.principles.map((q, j) => (j === i ? { ...q, t: e.target.value } : q)) }))} />
              <input className={input} value={p.d} onChange={(e) => setA((x) => ({ ...x, principles: x.principles.map((q, j) => (j === i ? { ...q, d: e.target.value } : q)) }))} />
              <button type="button" className="text-destructive text-sm px-2" onClick={() => setA((x) => ({ ...x, principles: x.principles.filter((_, j) => j !== i) }))}>✕</button>
            </div>
          ))}
          <button type="button" className="text-sm text-primary" onClick={() => setA((x) => ({ ...x, principles: [...x.principles, { t: "New", d: "" }] }))}>+ Add principle</button>
        </div>
        <F label="Bottom box title" value={a.cta_title} onChange={up("cta_title")} />
        <F label="Bottom box text" value={a.cta_text} onChange={up("cta_text")} />
        <F label="Bottom button" value={a.cta_button} onChange={up("cta_button")} />
        <button type="button" className="px-5 py-2 rounded bg-primary text-primary-foreground text-sm" onClick={() => persist(ABOUT_KEY, a)}>Save About page</button>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Services page</h2>
        <F label="Small label" value={s.eyebrow} onChange={(v) => setS({ ...s, eyebrow: v })} />
        <F label="Title" value={s.title} onChange={(v) => setS({ ...s, title: v })} />
        <F label="Intro" value={s.intro} onChange={(v) => setS({ ...s, intro: v })} area />
        <p className="text-xs text-muted-foreground">Service cards themselves are edited in Services / Portfolio.</p>
        <button type="button" className="px-5 py-2 rounded bg-primary text-primary-foreground text-sm" onClick={() => persist(SERVICES_KEY, s)}>Save Services page</button>
      </section>
    </div>
  );
}
