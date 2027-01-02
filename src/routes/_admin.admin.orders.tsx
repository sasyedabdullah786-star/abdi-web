import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_admin/admin/orders")({
  head: () => ({ meta: [{ title: "Client Inquiries — ABDI X CODE Studio Admin" }] }),
  component: Orders,
});

const STATUSES: [string, string][] = [["new", "New"], ["in_review", "In Review"], ["contacted", "Contacted"], ["closed", "Closed"]];

function Orders() {
  const qc = useQueryClient();
  const { data = [], error, isLoading, refetch } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchInterval: 15000,
  });

  // .select() shows whether a row really changed; a blocked change returns none
  const done = (result: { data: unknown[] | null; error: { message: string } | null }) => {
    if (result.error || !result.data?.length) toast.error(result.error?.message ?? "Not allowed by the database");
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
  };

  return (
    <div>
      <h1 className="font-display text-4xl mb-4">Client Inquiries</h1>
      <button type="button" className="underline min-h-11 mb-4" onClick={() => refetch()}>Refresh</button>
      {error && <p role="alert" className="text-destructive">Could not load: {(error as Error).message}</p>}
      {!error && !data.length && <p className="text-muted-foreground">{isLoading ? "Loading…" : "No inquiries yet."}</p>}
      <div className="grid gap-4">
        {data.map((o: any) => {
          const phone = (o.customer_phone ?? "").replace(/\D/g, "");
          return (
            <div key={o.id} className="border border-border rounded-lg p-4 bg-card">
              <div className="font-semibold">{o.customer_name}</div>
              <div className="text-sm text-muted-foreground break-all">{o.customer_email}{o.customer_phone ? ` · ${o.customer_phone}` : ""}</div>
              <div className="text-sm text-muted-foreground">{new Date(o.created_at).toLocaleString()}</div>
              <p className="my-3 whitespace-pre-wrap">{o.notes || o.shipping_address}</p>
              <div className="flex flex-wrap items-center gap-4">
                <select
                  aria-label="Status"
                  className="input w-auto"
                  value={STATUSES.some(([v]) => v === o.status) ? o.status : "new"}
                  onChange={async (e) => done(await supabase.from("orders").update({ status: e.target.value }).eq("id", o.id).select("id"))}
                >
                  {STATUSES.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
                </select>
                {phone && <a className="underline" target="_blank" rel="noreferrer" href={`https://wa.me/${phone}`}>WhatsApp</a>}
                <a className="underline" href={`mailto:${o.customer_email}`}>Email</a>
                <button
                  type="button"
                  className="text-destructive underline min-h-11"
                  onClick={async () => confirm("Delete this inquiry?") && done(await supabase.from("orders").delete().eq("id", o.id).select("id"))}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
