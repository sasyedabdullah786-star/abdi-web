import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export type SiteContentMap = Record<string, any>;

async function fetchAll(): Promise<SiteContentMap> {
  const { data } = await supabase.from("site_content").select("key,value");
  const map: SiteContentMap = {};
  (data ?? []).forEach((r: any) => {
    map[r.key] = r.value;
  });
  return map;
}

export function useSiteContent() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["site_content"], queryFn: fetchAll, staleTime: 30_000 });

  useEffect(() => {
    const ch = supabase.channel(`site_content_rt_${Math.random().toString(36).slice(2)}`);
    ch.on(
      "postgres_changes" as any,
      { event: "*", schema: "public", table: "site_content" },
      () => {
        qc.invalidateQueries({ queryKey: ["site_content"] });
      },
    ).subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [qc]);

  return q.data ?? {};
}

export function useSiteContentValue<T = any>(key: string, fallback: T): T {
  const map = useSiteContent();
  return (map[key] ?? fallback) as T;
}

export function useSaveSiteContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ key, value }: { key: string; value: any }) => {
      const { error } = await supabase
        .from("site_content")
        .upsert({ key, value, updated_at: new Date().toISOString() });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["site_content"] }),
  });
}
