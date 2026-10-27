import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_admin/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — ABDI X CODE Studio" }] }),
  component: Dash,
});

function Dash() {
  const { data } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [products, orders, categories] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("id", { count: "exact", head: true }),
        supabase.from("categories").select("id", { count: "exact", head: true }),
      ]);
      return {
        products: products.count ?? 0,
        orders: orders.count ?? 0,
        categories: categories.count ?? 0,
      };
    },
  });

  return (
    <div>
      <h1 className="font-display text-4xl mb-8">Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-5">
        {[
          { label: "Products", value: data?.products ?? "—" },
          { label: "Categories", value: data?.categories ?? "—" },
          { label: "Orders / Inquiries", value: data?.orders ?? "—" },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-border/60 bg-card/40 p-6">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="font-display text-4xl text-gradient-gold mt-2">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
