import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — ABDI X CODE Studio" }] }),
  component: Dash,
});

function Dash() {
  const [testingPing, setTestingPing] = useState(false);
  const [pingMs, setPingMs] = useState<number | null>(null);

  const { data, refetch, isFetching } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [products, orders, categories, banners, content] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("id", { count: "exact", head: true }),
        supabase.from("categories").select("id", { count: "exact", head: true }),
        supabase.from("banners").select("id", { count: "exact", head: true }),
        supabase.from("site_content").select("key", { count: "exact", head: true }),
      ]);
      return {
        products: products.count ?? 0,
        orders: orders.count ?? 0,
        categories: categories.count ?? 0,
        banners: banners.count ?? 0,
        siteContent: content.count ?? 0,
      };
    },
  });

  async function handleTestPing() {
    setTestingPing(true);
    const start = performance.now();
    try {
      const { error } = await supabase.from("products").select("id").limit(1);
      const elapsed = Math.round(performance.now() - start);
      if (error) throw error;
      setPingMs(elapsed);
      toast.success(`Production Backend responded in ${elapsed}ms! Live database is healthy.`);
      refetch();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Connection check failed";
      toast.error(`Connection check failed: ${msg}`);
    } finally {
      setTestingPing(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of agency services and client inquiries.
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Products / Services", value: data?.products ?? 0, note: "Live in Supabase" },
          { label: "Categories", value: data?.categories ?? 0, note: "Service taxonomies" },
          { label: "Orders / Inquiries", value: data?.orders ?? 0, note: "Client submissions" },
          { label: "Active Banners", value: data?.banners ?? 0, note: "Homepage slideshow" },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-border/60 bg-card/40 p-6">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="font-display text-4xl text-gradient-gold mt-2">{s.value}</div>
            <div className="text-[11px] text-muted-foreground/80 mt-1">{s.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
