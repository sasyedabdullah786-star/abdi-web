import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSaveSiteContent, useSiteContent } from "@/lib/site-content";
import type { Approved } from "./Feedback";

export function FeedbackAdmin() {
  const content = useSiteContent();
  const ready = Object.keys(content).length > 0;
  const approved: Approved[] = content.approved_feedback ?? [];
  const save = useSaveSiteContent();
  const { data = [] } = useQuery({
    queryKey: ["admin-feedback"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("id, customer_name, notes")
        .like("notes", "FEEDBACK%")
        .order("created_at", { ascending: false })
        .limit(30);
      return data ?? [];
    },
  });

  const store = async (value: Approved[]) => {
    try {
      await save.mutateAsync({ key: "approved_feedback", value });
      toast.success("Saved");
    } catch (e: any) {
      toast.error(e?.message ?? "Save failed");
    }
  };

  return (
    <div className="rounded-lg border border-border p-4 space-y-4">
      <h2 className="text-2xl font-semibold">Feedback</h2>
      {!data.length && <p>No feedback yet.</p>}
      {data.map((row: any) => {
        const [head, ...body] = String(row.notes).split("\n");
        const rating = Math.min(5, Math.max(1, Number(head.match(/(\d)\/5/)?.[1] ?? 5)));
        const shown = approved.some((a) => a.id === row.id);
        return (
          <div key={row.id} className="border-t border-border pt-3">
            <strong>{row.customer_name}</strong> {"★".repeat(rating)}
            <p className="my-2">{body.join("\n")}</p>
            <button
              type="button"
              className="underline min-h-11"
              disabled={!ready || save.isPending}
              onClick={() => store(shown ? approved.filter((a) => a.id !== row.id) : [...approved, { id: row.id, a: row.customer_name, q: body.join("\n"), rating }])}
            >
              {shown ? "Remove from website" : "Approve and show"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
