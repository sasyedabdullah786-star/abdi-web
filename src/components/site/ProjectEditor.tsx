import { useState } from "react";
import { toast } from "sonner";
import { useProjects, projectPath, type Project } from "@/lib/projects";
import { useSaveSiteContent, useSiteContent } from "@/lib/site-content";
import { uploadPhotoOrVideo } from "@/lib/uploads";

const EMPTY: Project = { slug: "", name: "", summary: "", need: "", built: "", hard: "", status: "", url: "", screens: [], featured: true };

const FIELDS = [
  ["name", "Project name"],
  ["summary", "One line about it"],
  ["need", "The need"],
  ["built", "What we built"],
  ["hard", "The hard part"],
  ["status", "Status today"],
  ["url", "Live link (https://)"],
] as const;

export function ProjectEditor() {
  const projects = useProjects();
  const ready = Object.keys(useSiteContent()).length > 0;
  const save = useSaveSiteContent();
  const [form, setForm] = useState<Project | null>(null);
  const [busy, setBusy] = useState(false);

  const store = async (list: Project[]) => {
    try {
      await save.mutateAsync({ key: "project_pages", value: list });
      toast.success("Saved");
      setForm(null);
    } catch (e: any) {
      toast.error(e?.message ?? "Save failed");
    }
  };

  const addScreens = async (files: File[]) => {
    setBusy(true);
    try {
      for (const file of files) {
        const url = await uploadPhotoOrVideo(file, { folder: "product-images" });
        setForm((f) => f && { ...f, screens: [...f.screens, url] });
      }
    } catch (e: any) {
      toast.error(e?.message ?? "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  const submit = () => {
    if (!form?.name.trim()) return toast.error("Add a project name");
    const slug = form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `project-${Date.now()}`;
    if (!form.slug && projects.some((p) => p.slug === slug)) return toast.error("A project with this name already exists");
    const next = { ...form, slug };
    store(form.slug ? projects.map((p) => (p.slug === slug ? next : p)) : [...projects, next]);
  };

  return (
    <div className="rounded-lg border border-border p-4 space-y-4">
      <h2 className="text-2xl font-semibold">Project pages</h2>
      {projects.map((p) => (
        <div key={p.slug} className="flex flex-wrap gap-4 items-center border-t border-border pt-3">
          <strong className="mr-auto">{p.name}</strong>
          <a className="underline" href={projectPath(p)}>View</a>
          <button type="button" className="underline" disabled={!ready} onClick={() => setForm(p)}>Edit</button>
          <button type="button" className="underline" disabled={!ready} onClick={() => confirm(`Delete ${p.name}?`) && store(projects.filter((x) => x.slug !== p.slug))}>Delete</button>
        </div>
      ))}
      {!form && (
        <button type="button" disabled={!ready} className="min-h-11 px-5 rounded-lg bg-primary text-primary-foreground" onClick={() => setForm(EMPTY)}>
          Add project
        </button>
      )}
      {form && (
        <div className="space-y-4 border-t border-border pt-4">
          {FIELDS.map(([key, label]) => (
            <label key={key} className="block">
              {label}
              <textarea rows={key === "name" || key === "url" ? 1 : 3} className="w-full mt-1 rounded-lg border border-border bg-background p-3" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </label>
          ))}
          <label className="block">
            Screenshots (you can pick several)
            <input className="block mt-2" type="file" accept="image/*" multiple disabled={busy} onChange={(e) => { addScreens(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
          </label>
          <div className="flex flex-wrap gap-3">
            {form.screens.map((src) => (
              <button type="button" key={src} className="text-sm underline" onClick={() => setForm({ ...form, screens: form.screens.filter((s) => s !== src) })}>
                <img src={src} alt="" className="h-28 rounded" />
                Remove
              </button>
            ))}
          </div>
          {busy && <p>Uploading…</p>}
          <label className="flex gap-2">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Show on homepage
          </label>
          <div className="flex gap-4">
            <button type="button" disabled={busy || save.isPending} onClick={submit} className="min-h-11 px-5 rounded-lg bg-primary text-primary-foreground">Save project</button>
            <button type="button" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
