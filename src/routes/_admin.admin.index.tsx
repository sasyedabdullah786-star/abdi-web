import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { BrandMedia } from "@/components/site/BrandMedia";
import { ProjectEditor } from "@/components/site/ProjectEditor";
import { FeedbackAdmin } from "@/components/site/FeedbackAdmin";

export const Route = createFileRoute("/_admin/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — ABDI X CODE Studio" }] }),
  component: Dash,
});

function Dash() {
  const { data } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [products, orders, categories, banners] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("id", { count: "exact", head: true }),
        supabase.from("categories").select("id", { count: "exact", head: true }),
        supabase.from("banners").select("id", { count: "exact", head: true }),
      ]);
      return {
        products: products.count ?? 0,
        orders: orders.count ?? 0,
        categories: categories.count ?? 0,
        banners: banners.count ?? 0,
      };
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl">Dashboard</h1>
      <FeedbackAdmin />
      <ProjectEditor />
      <BrandMedia />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ["Products / Services", data?.products],
          ["Categories", data?.categories],
          ["Orders / Inquiries", data?.orders],
          ["Banners", data?.banners],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border/60 bg-card/40 p-4">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="font-display text-3xl mt-2">{value ?? 0}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
