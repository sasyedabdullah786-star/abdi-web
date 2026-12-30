import { useState } from "react";
import { toast } from "sonner";
import { STUDIO, useStudio } from "@/lib/studio";
import { useSaveSiteContent, useSiteContent } from "@/lib/site-content";

const LABELS: Record<keyof typeof STUDIO, string> = {
  headline: "Big headline", intro: "Line under the headline", words: "Words that light up",
  services: "Services, one per line: Name | description", steps: "Process, one per line: Name | description",
  lamp: "Lamp hint", globeLine: "Globe heading", city: "Globe city", lat: "City latitude", lon: "City longitude",
  lostTitle: "404 heading", lostText: "404 text",
};

export function StudioEditor() {
  const saved = useStudio();
  const ready = Object.keys(useSiteContent()).length > 0;
  const save = useSaveSiteContent();
  const [draft, setDraft] = useState<Partial<typeof STUDIO>>({});
  const submit = async () => {
    try {
      await save.mutateAsync({ key: "studio", value: { ...saved, ...draft } });
      setDraft({});
      toast.success("Saved");
    } catch (e: any) {
      toast.error(e?.message ?? "Save failed");
    }
  };
  return (
    <details className="rounded-lg border border-border p-4">
      <summary className="text-2xl font-semibold">Home page and 404</summary>
      {(Object.keys(LABELS) as (keyof typeof STUDIO)[]).map((k) => (
        <label key={k} className="block mt-4">
          {LABELS[k]}
          <textarea rows={k === "services" || k === "steps" ? 6 : 2} className="w-full mt-1 rounded-lg border border-border bg-background p-3" value={draft[k] ?? saved[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
        </label>
      ))}
      <button type="button" disabled={!ready || save.isPending} onClick={submit} className="mt-4 min-h-11 px-5 rounded-lg bg-primary text-primary-foreground">Save changes</button>
    </details>
  );
}
