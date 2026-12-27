import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { FeedbackForm } from "@/components/site/Feedback";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "My Account — ABDI X CODE" }] }),
  component: Account,
});

function Account() {
  const { user, isStaff, signOut, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) navigate({ to: "/login" });
    else setName(user.user_metadata?.display_name || user.email?.split("@")[0] || "");
  }, [user]);

  if (!user) return null;

  async function saveName(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ data: { display_name: name.trim() } });
    if (!error) await refreshProfile();
    setBusy(false);
    if (error) toast.error(error.message);
    else toast.success("Name saved");
  }

  return (
    <div className="container-luxe py-16 space-y-12">
      <header>
        <h1 className="text-4xl font-semibold">My account</h1>
        <p className="mt-2 text-muted-foreground break-all">{user.email}</p>
        <div className="mt-4 flex gap-6">
          {isStaff && <Link to="/admin" className="underline">Admin</Link>}
          <button type="button" className="underline" onClick={() => { signOut(); navigate({ to: "/" }); }}>Sign out</button>
        </div>
      </header>
      <form onSubmit={saveName} className="grid gap-3 max-w-xl">
        <label>
          Your name
          <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-1 rounded-lg border border-border bg-card p-3" />
        </label>
        <button disabled={busy} className="justify-self-start min-h-11 px-6 rounded-lg border border-border">{busy ? "Saving…" : "Save name"}</button>
      </form>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Give feedback</h2>
        <FeedbackForm name={name} email={user.email ?? ""} />
      </section>
    </div>
  );
}
