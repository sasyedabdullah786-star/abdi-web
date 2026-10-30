import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Pencil, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { storageProxyUrl } from "@/lib/uploads";
import { friendlyAdminError } from "@/lib/friendly-error";

export const Route = createFileRoute("/_admin/admin/categories")({
  head: () => ({ meta: [{ title: "Manage Categories — ABDI X CODE Studio" }] }),
  component: CategoriesAdmin,
});

type Cat = {
  id?: string;
  name: string;
  slug: string;
  description?: string | null;
  image_url?: string | null;
  sort_order?: number;
};

function empty(): Cat {
  return { name: "", slug: "", description: "", image_url: null, sort_order: 0 };
}

async function uploadImage(file: File): Promise<string> {
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) throw new Error("Please sign in again before uploading.");
  if (!file.type.startsWith("image/")) throw new Error("Only images are allowed.");
  if (file.size > 12 * 1024 * 1024) throw new Error("Image must be under 12MB.");
  const ext = file.name.split(".").pop() || "jpg";
  const path = `categories/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { upsert: true, contentType: file.type });
  if (error) throw error;
  return storageProxyUrl("product-images", path);
}

function friendly(e: unknown, fallback: string) {
  const m = friendlyAdminError(e, fallback);
  if (/categories_slug_key|duplicate key/i.test(m))
    return "That slug already exists. Use a different slug.";
  return m;
}

function CategoriesAdmin() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Cat | null>(null);
  const [uploading, setUploading] = useState(false);

  const { data: cats = [] } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("sort_order")
        .order("name");
      if (error) throw error;
      return (data ?? []) as Cat[];
    },
  });

  const save = useMutation({
    mutationFn: async (c: Cat) => {
      const slugSrc = (c.slug || c.name).trim();
      const slug = slugSrc
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      if (!c.name.trim() || !slug) throw new Error("Name is required.");
      const payload = {
        name: c.name.trim(),
        slug,
        description: c.description ?? null,
        image_url: c.image_url ?? null,
        sort_order: Number(c.sort_order ?? 0),
      };
      if (c.id) {
        const { error } = await supabase.from("categories").update(payload).eq("id", c.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("categories").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Category saved");
      setEditing(null);
    },
    onError: (e) => toast.error(friendly(e, "Save failed")),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("categories").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Category deleted");
    },
    onError: (e) => toast.error(friendly(e, "Delete failed")),
  });

  async function handleUpload(file: File) {
    if (!editing) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      const next = { ...editing, image_url: url };
      setEditing(next);
      if (editing.id) {
        const { error } = await supabase
          .from("categories")
          .update({ image_url: url })
          .eq("id", editing.id);
        if (error) throw error;
        await qc.invalidateQueries({ queryKey: ["admin-categories"] });
        toast.success("Image saved");
      } else {
        toast.success("Image ready — save category to publish");
      }
    } catch (e) {
      toast.error(friendly(e, "Upload failed"));
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl">Categories</h1>
        <button
          onClick={() => setEditing(empty())}
          className="px-5 h-10 rounded-full bg-primary text-primary-foreground text-sm"
        >
          + New Category
        </button>
      </div>

      <div className="rounded-lg border border-border/60 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-card/60 text-muted-foreground">
            <tr>
              <th className="text-left p-3">Image</th>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Slug</th>
              <th className="text-left p-3">Order</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cats.map((c) => (
              <tr key={c.id} className="border-t border-border/40">
                <td className="p-3">
                  {c.image_url ? (
                    <img src={c.image_url} alt="" className="w-12 h-12 object-cover rounded" />
                  ) : (
                    <div className="w-12 h-12 bg-muted rounded" />
                  )}
                </td>
                <td className="p-3 font-medium">{c.name}</td>
                <td className="p-3 text-muted-foreground">{c.slug}</td>
                <td className="p-3">{c.sort_order ?? 0}</td>
                <td className="p-3 text-right">
                  <button onClick={() => setEditing(c)} className="p-2 hover:text-primary">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => c.id && confirm("Delete this category?") && del.mutate(c.id)}
                    className="p-2 hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {cats.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted-foreground">
                  No categories yet — add your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur grid place-items-center p-4 overflow-y-auto"
          onClick={() => setEditing(null)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              save.mutate(editing);
            }}
            className="bg-card border border-border rounded-lg p-6 w-full max-w-xl my-8 space-y-4"
          >
            <h2 className="font-display text-2xl">{editing.id ? "Edit" : "New"} Category</h2>

            <Field label="Name">
              <input
                required
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="input"
              />
            </Field>
            <Field label="Slug (optional — auto from name)">
              <input
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className="input"
              />
            </Field>
            <Field label="Description">
              <textarea
                rows={3}
                value={editing.description ?? ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="input"
              />
            </Field>
            <Field label="Sort order">
              <input
                type="number"
                value={editing.sort_order ?? 0}
                onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                className="input"
              />
            </Field>

            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Category Image
              </div>
              <div className="flex gap-3 items-start">
                {editing.image_url ? (
                  <div className="relative">
                    <img
                      src={editing.image_url}
                      alt=""
                      className="w-24 h-24 object-cover rounded border border-border"
                    />
                    <button
                      type="button"
                      onClick={() => setEditing({ ...editing, image_url: null })}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive grid place-items-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : null}
                <label
                  className={`inline-flex items-center gap-2 px-4 h-10 rounded-full border border-dashed border-border hover:border-primary cursor-pointer text-sm ${uploading ? "opacity-50 pointer-events-none" : ""}`}
                >
                  <Upload className="w-4 h-4" /> {uploading ? "Uploading…" : "Upload image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpload(f);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-5 h-10 rounded-full border border-border"
              >
                Cancel
              </button>
              <button
                disabled={save.isPending}
                className="px-5 h-10 rounded-full bg-primary text-primary-foreground disabled:opacity-50"
              >
                {save.isPending ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      <style>{`.input{width:100%;padding:.6rem .8rem;background:var(--background);border:1px solid var(--border);border-radius:.4rem;color:inherit;font-size:.875rem}.input:focus{outline:none;border-color:var(--primary)}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
