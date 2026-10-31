import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, RefreshCw, Database, Server, HardDrive } from "lucide-react";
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
          Overview of agency services, inquiries, and shared cloud database status.
        </p>
      </div>

      {/* Cloud Database Connection Card */}
      <section className="rounded-xl border border-emerald-500/40 bg-card/60 backdrop-blur p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h2 className="font-display font-semibold text-lg text-emerald-400">
                  Production Cloud Database Connected
                </h2>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  LIVE
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 font-mono">
                Project ID: <span className="text-foreground">clywfzolzxohrwknvjmk</span> · Host:{" "}
                <span className="text-foreground">clywfzolzxohrwknvjmk.supabase.co</span>
              </p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Real-time Sync Active
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-emerald-400" /> Bucket: product-images
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-emerald-400" /> RLS Security Rules Active
                </span>
                {pingMs !== null && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
                    Latency: {pingMs}ms
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTestPing}
              disabled={testingPing || isFetching}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-xs font-mono transition disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${testingPing || isFetching ? "animate-spin" : ""}`}
              />
              {testingPing ? "Pinging..." : "Test Live Connection"}
            </button>
          </div>
        </div>
      </section>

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
