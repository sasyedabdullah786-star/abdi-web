import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Trash2, Pencil, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { CURRENCIES, type Currency } from "@/lib/locale";
import { uploadPhotoOrVideo } from "@/lib/uploads";
import { friendlyAdminError } from "@/lib/friendly-error";

export const Route = createFileRoute("/_admin/admin/products")({
  head: () => ({ meta: [{ title: "Manage Products — ABDI X CODE Studio" }] }),
  component: ProductsAdmin,
});

type Cat = { id: string; name: string };
type P = {
  id?: string;
  slug: string;
  name: string;
  price: number;
  carat?: number | null;
  currency?: Currency;
  origin?: string | null;
  certification?: string | null;
  treatment?: string | null;
  category_id?: string | null;
  image_url?: string | null;
  description?: string | null;
  featured?: boolean;
  availability?: string;
  color?: string | null;
  shape?: string | null;
  dimensions?: string | null;
  gallery?: string[];
  certificate_url?: string | null;
  video_url?: string | null;
  stock?: number;
  item_type?: string;
};
const TYPES = [
  ["service", "Services"],
  ["portfolio", "Portfolio"],
  ["project", "Projects"],
] as const;

function emptyProduct(): P {
  return {
    slug: "",
    name: "",
    price: 0,
    currency: "USD",
    availability: "In Stock",
    featured: false,
    gallery: [],
    stock: 1,
    item_type: "service",
  };
}

async function uploadFile(folder: string, file: File): Promise<string> {
  return uploadPhotoOrVideo(file, { folder });
}

function friendlyError(error: unknown, fallback: string) {
  const message = friendlyAdminError(error, fallback);
  if (/products_slug_key|duplicate key/i.test(message))
    return "That product slug already exists. Change the slug and save again.";
  return message;
}

function ProductsAdmin() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<P | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [tab, setTab] = useState<string>("service");

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map((p: any) => ({
        ...p,
        gallery: Array.isArray(p.gallery) ? p.gallery : [],
      })) as P[];
    },
  });
  const { data: cats = [] } = useQuery({
    queryKey: ["admin-cats"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id,name")
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as Cat[];
    },
  });
  const save = useMutation({
    mutationFn: async (p: P) => {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) throw new Error("Please sign in again before saving.");
      const { id, ...rest } = p;
      const slugSource = p.slug.trim() || p.name.trim();
      const payload = {
        ...rest,
        name: p.name.trim(),
        slug: slugSource
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
        price: Number(p.price || 0),
        carat: p.carat === undefined || p.carat === null ? null : Number(p.carat),
        stock: Number(p.stock ?? 1),
        currency: p.currency ?? "USD",
        gallery: p.gallery ?? [],
      };
      if (!payload.name || !payload.slug) throw new Error("Product name is required.");
      if (id) {
        const { error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", id)
          .select("id")
          .maybeSingle();
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("products")
          .insert(payload)
          .select("id")
          .maybeSingle();
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Product saved permanently");
      setEditing(null);
    },
    onError: (e) => toast.error(friendlyError(e, "Product save failed")),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Product deleted");
    },
    onError: (e) => toast.error(friendlyError(e, "Delete failed")),
  });

  const handleUpload = async (kind: "main" | "gallery" | "cert" | "video", file: File) => {
    if (!editing) return;
    setUploading(kind);
    try {
      const bucket = kind === "cert" ? "certificates" : "product-images";
      const url = await uploadFile(bucket, file);
      const next =
        kind === "main"
          ? { ...editing, image_url: url }
          : kind === "gallery"
            ? { ...editing, gallery: [...(editing.gallery ?? []), url] }
            : kind === "cert"
              ? { ...editing, certificate_url: url }
              : { ...editing, video_url: url };
      setEditing(next);
      if (editing.id) {
        const patch =
          kind === "main"
            ? { image_url: url }
            : kind === "gallery"
              ? { gallery: next.gallery ?? [] }
              : kind === "cert"
                ? { certificate_url: url }
                : { video_url: url };
        const { error } = await supabase.from("products").update(patch).eq("id", editing.id);
        if (error) throw error;
        await qc.invalidateQueries({ queryKey: ["admin-products"] });
        toast.success("Upload saved permanently");
      } else {
        toast.success("Upload complete — save product to publish it");
      }
    } catch (e: any) {
      toast.error(friendlyError(e, "Upload failed. Please try again."));
    } finally {
      setUploading(null);
    }
  };

  const handleGalleryUpload = async (files: File[]) => {
    if (!editing || files.length === 0) return;
    setUploading("gallery");
    try {
      const urls: string[] = [];
      for (const f of files) urls.push(await uploadFile("product-images", f));
      const nextGallery = [...(editing.gallery ?? []), ...urls];
      setEditing({ ...editing, gallery: nextGallery });
      if (editing.id) {
        const { error } = await supabase
          .from("products")
          .update({ gallery: nextGallery })
          .eq("id", editing.id);
        if (error) throw error;
        await qc.invalidateQueries({ queryKey: ["admin-products"] });
        toast.success(`${urls.length} image${urls.length > 1 ? "s" : ""} saved permanently`);
      } else {
        toast.success(
          `${urls.length} image${urls.length > 1 ? "s" : ""} ready — save product to publish`,
        );
      }
    } catch (e: any) {
      toast.error(friendlyError(e, "Upload failed. Please try again."));
    } finally {
      setUploading(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl">Services, Portfolio &amp; Projects</h1>
        <button
          onClick={() => setEditing({ ...emptyProduct(), item_type: tab })}
          className="px-5 h-10 rounded-full bg-primary text-primary-foreground text-sm"
        >
          + Add New
        </button>
      </div>
      <div className="flex gap-2 mb-6">
        {TYPES.map(([v, l]) => (
          <button
            key={v}
            onClick={() => setTab(v)}
            className={`px-4 py-2 text-sm rounded-full border ${tab === v ? "border-primary text-primary" : "border-border"}`}
          >
            {l} ({products.filter((p: any) => (p.item_type ?? "service") === v).length})
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border/60 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-card/60 text-muted-foreground">
            <tr>
              <th className="text-left p-3">Image</th>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Price</th>
              <th className="text-left p-3">Featured</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products
              .filter((p: any) => (p.item_type ?? "service") === tab)
              .map((p) => (
                <tr key={p.id} className="border-t border-border/40">
                  <td className="p-3">
                    {p.image_url ? (
                      <img src={p.image_url} className="w-12 h-12 object-cover rounded" alt="" />
                    ) : (
                      <div className="w-12 h-12 bg-muted rounded" />
                    )}
                  </td>
                  <td className="p-3">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.slug}</div>
                  </td>
                  <td className="p-3">
                    {p.currency ?? "USD"} {Number(p.price).toLocaleString()}
                  </td>
                  <td className="p-3">{p.featured ? "★" : "—"}</td>
                  <td className="p-3 text-right">
                    <button onClick={() => setEditing(p)} className="p-2 hover:text-primary">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => p.id && confirm("Delete this item?") && del.mutate(p.id)}
                      className="p-2 hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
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
            className="bg-card border border-border rounded-lg p-6 w-full max-w-3xl my-8 space-y-4"
          >
            <h2 className="font-display text-2xl">{editing.id ? "Edit" : "New"} Item</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Type">
                <select
                  value={editing.item_type ?? "service"}
                  onChange={(e) => setEditing({ ...editing, item_type: e.target.value })}
                  className="input"
                >
                  {TYPES.map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Name">
                <input
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Slug">
                <input
                  placeholder="Auto-created from name"
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Currency">
                <select
                  value={editing.currency ?? "USD"}
                  onChange={(e) => setEditing({ ...editing, currency: e.target.value as Currency })}
                  className="input"
                >
                  {Object.keys(CURRENCIES).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Starting price">
                <input
                  type="number"
                  step="0.01"
                  required
                  value={editing.price}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                  className="input"
                />
              </Field>
              <Field label="Client / Tech stack">
                <input
                  value={editing.dimensions ?? ""}
                  onChange={(e) => setEditing({ ...editing, dimensions: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Live website URL">
                <input
                  type="url"
                  placeholder="https://"
                  value={editing.treatment ?? ""}
                  onChange={(e) => setEditing({ ...editing, treatment: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Category">
                <select
                  value={editing.category_id ?? ""}
                  onChange={(e) => setEditing({ ...editing, category_id: e.target.value || null })}
                  className="input"
                >
                  <option value="">—</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Availability">
                <select
                  value={editing.availability ?? "In Stock"}
                  onChange={(e) => setEditing({ ...editing, availability: e.target.value })}
                  className="input"
                >
                  <option>In Stock</option>
                  <option>Reserved</option>
                  <option>Sold</option>
                </select>
              </Field>
            </div>

            <Field label="Description">
              <textarea
                rows={4}
                value={editing.description ?? ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="input"
              />
            </Field>

            {/* MAIN IMAGE */}
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Main Image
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
                <UploadBtn
                  label="Upload image"
                  busy={uploading === "main"}
                  accept="image/*"
                  onFile={(f) => handleUpload("main", f)}
                />
              </div>
            </div>

            {/* GALLERY */}
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Gallery (additional images)
              </div>
              <div className="flex flex-wrap gap-3 items-start">
                {(editing.gallery ?? []).map((src, i) => (
                  <div key={src + i} className="relative">
                    <img
                      src={src}
                      alt=""
                      className="w-20 h-20 object-cover rounded border border-border"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          gallery: (editing.gallery ?? []).filter((_, j) => j !== i),
                        })
                      }
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive grid place-items-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <UploadBtn
                  label="Add images"
                  busy={uploading === "gallery"}
                  accept="image/*"
                  multiple
                  onFiles={(fs) => handleGalleryUpload(fs)}
                />
              </div>
            </div>

            {/* CERTIFICATE */}
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Certificate (PDF or image)
              </div>
              <div className="flex gap-3 items-center">
                {editing.certificate_url && (
                  <a
                    href={editing.certificate_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-primary underline"
                  >
                    View current
                  </a>
                )}
                <UploadBtn
                  label="Upload certificate"
                  busy={uploading === "cert"}
                  accept="application/pdf,image/*"
                  onFile={(f) => handleUpload("cert", f)}
                />
                {editing.certificate_url && (
                  <button
                    type="button"
                    onClick={() => setEditing({ ...editing, certificate_url: null })}
                    className="text-xs text-destructive"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {/* VIDEO */}
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Video (optional)
              </div>
              <div className="flex gap-3 items-center">
                {editing.video_url && (
                  <video src={editing.video_url} className="w-32 rounded border border-border" />
                )}
                <UploadBtn
                  label="Upload video"
                  busy={uploading === "video"}
                  accept="video/*"
                  onFile={(f) => handleUpload("video", f)}
                />
                {editing.video_url && (
                  <button
                    type="button"
                    onClick={() => setEditing({ ...editing, video_url: null })}
                    className="text-xs text-destructive"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={!!editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />{" "}
              Featured on homepage
            </label>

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

function UploadBtn({
  label,
  busy,
  accept,
  onFile,
  onFiles,
  multiple,
}: {
  label: string;
  busy: boolean;
  accept: string;
  onFile?: (f: File) => void;
  onFiles?: (fs: File[]) => void;
  multiple?: boolean;
}) {
  return (
    <label
      className={`inline-flex items-center gap-2 px-4 h-10 rounded-full border border-dashed border-border hover:border-primary cursor-pointer text-sm ${busy ? "opacity-50 pointer-events-none" : ""}`}
    >
      <Upload className="w-4 h-4" /> {busy ? "Uploading…" : label}
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const fs = Array.from(e.target.files ?? []);
          if (fs.length) {
            if (onFiles) onFiles(fs);
            else onFile?.(fs[0]);
          }
          e.target.value = "";
        }}
      />
    </label>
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
