import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_admin/admin/orders")({
  head: () => ({ meta: [{ title: "Client Inquiries — ABDI X CODE Studio Admin" }] }),
  component: Orders,
});

const STATUSES = ["new", "in_review", "contacted", "closed"];
const LABEL: Record<string, string> = {
  new: "New",
  in_review: "In Review",
  contacted: "Contacted",
  closed: "Closed",
};

function Orders() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const setStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    await supabase.from("orders").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
  };

  return (
    <div>
      <h1 className="font-display text-4xl mb-8">Client Inquiries</h1>
      {data.length === 0 ? (
        <p className="text-muted-foreground">No inquiries yet.</p>
      ) : (
        <div className="grid gap-4">
          {data.map((o: any) => {
            const phone = (o.customer_phone ?? "").replace(/\D/g, "");
            const wa = `https://wa.me/${phone}?text=${encodeURIComponent(
              `Hi ${o.customer_name}, thanks for contacting ABDI X CODE about your project.`,
            )}`;
            return (
              <div key={o.id} className="border border-border/60 rounded-lg p-4 bg-card/40">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold">{o.customer_name}</div>
                    <div className="text-xs text-muted-foreground break-all">
                      {o.customer_email}
                      {o.customer_phone ? ` · ${o.customer_phone}` : ""}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(o.created_at).toLocaleString()}
                    </div>
                  </div>
                  <select
                    value={STATUSES.includes(o.status) ? o.status : "new"}
                    onChange={(e) => setStatus(o.id, e.target.value)}
                    className="input w-auto"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {LABEL[s]}
                      </option>
                    ))}
                  </select>
                </div>
                {(o.notes || o.shipping_address) && (
                  <p className="mt-3 text-sm whitespace-pre-wrap text-foreground/85">
                    {o.notes || o.shipping_address}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {phone && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 text-sm rounded-full bg-primary text-primary-foreground"
                    >
                      Reply on WhatsApp
                    </a>
                  )}
                  <a
                    href={`mailto:${o.customer_email}`}
                    className="px-3 py-1.5 text-sm rounded-full border border-border"
                  >
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => remove(o.id)}
                    className="px-3 py-1.5 text-sm rounded-full border border-destructive/50 text-destructive"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
