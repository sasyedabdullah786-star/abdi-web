import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Save, Upload, X } from "lucide-react";
import { useSiteContent, useSaveSiteContent } from "@/lib/site-content";
import { generateSiteCopy } from "@/lib/ai.functions";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { storageProxyUrl } from "@/lib/uploads";

export const Route = createFileRoute("/_admin/admin/site")({
  head: () => ({ meta: [{ title: "Site Content — ABDI X CODE Studio Super Admin" }] }),
  component: SiteEditor,
});

type Field = { path: string; label: string; multiline?: boolean; aiHint?: string };

const SECTIONS: { key: string; title: string; fields: Field[] }[] = [
  {
    key: "site_meta",
    title: "Brand & Contact",
    fields: [
      { path: "brand_name", label: "Brand Name" },
      { path: "tagline", label: "Tagline" },
      { path: "email", label: "Email" },
      { path: "whatsapp", label: "WhatsApp / Phone" },
      { path: "address", label: "Address" },
    ],
  },
  {
    key: "hero",
    title: "Homepage Hero",
    fields: [
      { path: "eyebrow", label: "Eyebrow Badge" },
      { path: "title_line1", label: "Title Line 1" },
      { path: "title_line2", label: "Title Line 2 (gold italic)" },
      { path: "title_line3", label: "Title Line 3 (ruby)" },
      {
        path: "subtitle",
        label: "Subtitle",
        multiline: true,
        aiHint: "Rewrite the hero subtitle, ~30 words, evocative luxury voice.",
      },
      { path: "cta_primary", label: "Primary CTA" },
      { path: "cta_secondary", label: "Secondary CTA" },
      { path: "featured_caption", label: "Featured Project Caption" },
      { path: "featured_sub", label: "Featured Project Sub" },
    ],
  },
  {
    key: "cta_section",
    title: "Project Inquiry CTA",
    fields: [
      { path: "eyebrow", label: "Eyebrow" },
      { path: "title", label: "Title" },
      { path: "title_accent", label: "Title Accent (gold italic)" },
      {
        path: "body",
        label: "Body",
        multiline: true,
        aiHint: "Write a 1-2 sentence engineering pitch for a modern web development studio.",
      },
      { path: "primary", label: "Primary Button" },
      { path: "secondary", label: "Secondary Button" },
    ],
  },
  {
    key: "footer",
    title: "Footer",
    fields: [
      { path: "tagline", label: "Tagline", multiline: true },
      { path: "copyright", label: "Copyright Line" },
    ],
  },
];

function SiteEditor() {
  const { isSuperAdmin } = useAuth();
  const content = useSiteContent();
  const save = useSaveSiteContent();
  const [draft, setDraft] = useState<Record<string, any>>({});

  useEffect(() => {
    setDraft(content);
  }, [JSON.stringify(content)]);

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

  function update(key: string, path: string, value: string) {
    setDraft((d) => ({ ...d, [key]: { ...(d[key] ?? {}), [path]: value } }));
  }

  async function handleSave(key: string) {
    try {
      await save.mutateAsync({ key, value: draft[key] ?? {} });
      toast.success(`${key} saved — live on site`);
    } catch (e: any) {
      toast.error(e.message ?? "Save failed");
    }
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs uppercase tracking-wider text-primary">
          <Sparkles className="w-3 h-3" /> Super Admin · ABD'I
        </div>
        <h1 className="font-display text-4xl mt-4">Site Content</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Edit every word on the website. Changes save instantly and update live for all visitors.
        </p>
      </div>

      <BrandLogoEditor
        logoUrl={draft.site_meta?.logo_url ?? ""}
        onChange={(url) => update("site_meta", "logo_url", url)}
        onSave={() => handleSave("site_meta")}
      />

      <div className="space-y-10">
        {SECTIONS.map((sec) => (
          <section key={sec.key} className="rounded-lg border border-border/60 bg-card/40 p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-display text-2xl text-gradient-gold">{sec.title}</h2>
              <button
                onClick={() => handleSave(sec.key)}
                disabled={save.isPending}
                className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" /> Save section
              </button>
            </div>
            <div className="grid gap-4">
              {sec.fields.map((f) => (
                <EditableField
                  key={f.path}
                  value={draft[sec.key]?.[f.path] ?? ""}
                  field={f}
                  onChange={(v) => update(sec.key, f.path, v)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function EditableField({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: string;
  onChange: (v: string) => void;
}) {
  const [aiLoading, setAiLoading] = useState(false);
  const [showAi, setShowAi] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const genFn = useServerFn(generateSiteCopy);

  async function runAi() {
    setAiLoading(true);
    try {
      const res = await genFn({
        data: { prompt: aiPrompt || field.aiHint || `Improve this copy: ${value}`, context: value },
      });
      onChange(res.text);
      setShowAi(false);
      setAiPrompt("");
      toast.success("AI draft inserted — review then save");
    } catch (e: any) {
      toast.error(e.message ?? "AI generation failed");
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs uppercase tracking-wider text-muted-foreground">
          {field.label}
        </label>
        <button
          onClick={() => setShowAi((s) => !s)}
          className="text-[10px] uppercase tracking-wider text-primary hover:underline inline-flex items-center gap-1"
        >
          <Sparkles className="w-3 h-3" /> AI
        </button>
      </div>
      {field.multiline ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:border-primary focus:outline-none"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:border-primary focus:outline-none"
        />
      )}
      {showAi && (
        <div className="mt-2 flex gap-2">
          <input
            placeholder={field.aiHint ?? "Describe what you want…"}
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            className="flex-1 px-3 py-2 bg-background border border-primary/40 rounded-md text-sm"
          />
          <button
            onClick={runAi}
            disabled={aiLoading}
            className="px-4 h-9 rounded-md bg-primary text-primary-foreground text-sm inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            {aiLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            Generate
          </button>
        </div>
      )}
    </div>
  );
}

function BrandLogoEditor({
  logoUrl,
  onChange,
  onSave,
}: {
  logoUrl: string;
  onChange: (url: string) => void;
  onSave: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  async function handleFile(file: File) {
    setUploading(true);
    try {
      if (!file.type.startsWith("image/")) throw new Error("Only images allowed.");
      if (file.size > 5 * 1024 * 1024) throw new Error("Logo must be under 5MB.");
      const ext = file.name.split(".").pop() || "png";
      const path = `branding/logo-${Date.now()}.${ext}`;
      const { error } = await supabase.storage
        .from("product-images")
        .upload(path, file, { upsert: true, contentType: file.type });
      if (error) throw error;
      const url = storageProxyUrl("product-images", path);
      onChange(url);
      toast.success("Logo uploaded — click Save to publish");
    } catch (e: any) {
      toast.error(e.message ?? "Upload failed");
    } finally {
      setUploading(false);
    }
  }
  return (
    <section className="rounded-lg border border-primary/40 bg-card/40 p-6 mb-10">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-display text-2xl text-gradient-gold">Brand Logo</h2>
        <button
          onClick={onSave}
          className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm"
        >
          <Save className="w-3.5 h-3.5" /> Save logo
        </button>
      </div>
      <div className="flex items-center gap-5">
        {logoUrl ? (
          <div className="relative">
            <img
              src={logoUrl}
              alt="Logo"
              className="w-24 h-24 rounded-full object-cover border border-border"
            />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive grid place-items-center"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-muted grid place-items-center text-xs text-muted-foreground">
            No logo
          </div>
        )}
        <label
          className={`inline-flex items-center gap-2 px-4 h-10 rounded-full border border-dashed border-border hover:border-primary cursor-pointer text-sm ${uploading ? "opacity-50 pointer-events-none" : ""}`}
        >
          <Upload className="w-4 h-4" /> {uploading ? "Uploading…" : "Upload new logo"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        Square images work best (PNG with transparent background recommended). After uploading,
        click Save logo.
      </p>
    </section>
  );
}
