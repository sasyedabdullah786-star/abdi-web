import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Set New Password — Azeez Gems BB015" }] }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) setError(error.message);
    else navigate({ to: "/" });
  }

  return (
    <div className="container-luxe py-24 max-w-md">
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl">Set New Password</h1>
      </div>
      <form onSubmit={onSubmit} className="space-y-5">
        <input type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" className="w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
        {error && <div className="text-sm text-destructive">{error}</div>}
        <button disabled={loading} className="w-full h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium hover:opacity-90 disabled:opacity-50">
          {loading ? "Saving…" : "Update Password"}
        </button>
      </form>
    </div>
  );
}
