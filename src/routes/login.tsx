import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In — Azeez Gems BB015" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) setError(error.message);
    else navigate({ to: "/" });
  }

  return (
    <div className="container-luxe py-24 max-w-md">
      <div className="text-center mb-10">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Welcome Back</div>
        <h1 className="font-display text-4xl">Sign In</h1>
      </div>
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
        </div>
        {error && <div className="text-sm text-destructive">{error}</div>}
        <button disabled={loading} className="w-full h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium hover:opacity-90 glow-gold transition disabled:opacity-50">
          {loading ? "Signing in…" : "Sign In"}
        </button>
        <div className="flex justify-between text-sm">
          <Link to="/forgot-password" className="text-muted-foreground hover:text-primary">Forgot password?</Link>
          <Link to="/signup" className="text-primary hover:underline">Create account</Link>
        </div>
      </form>
    </div>
  );
}
