import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create Account — Azeez Gems BB015" }] }),
  component: SignupPage,
});

function SignupPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const { error } = await signUp(email, password, name);
    setLoading(false);
    if (error) setError(error.message);
    else setSuccess(true);
  }

  if (success) {
    return (
      <div className="container-luxe py-24 max-w-md text-center">
        <h1 className="font-display text-4xl text-gradient-gold">Check your inbox</h1>
        <p className="mt-4 text-muted-foreground">We sent a confirmation link to <strong>{email}</strong>. Verify your email to sign in.</p>
        <Link to="/login" className="inline-block mt-8 px-6 h-11 leading-[44px] rounded-full border border-border hover:border-primary">Back to Sign In</Link>
      </div>
    );
  }

  return (
    <div className="container-luxe py-24 max-w-md">
      <div className="text-center mb-10">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Join Azeez Gems</div>
        <h1 className="font-display text-4xl">Create Account</h1>
      </div>
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Name</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Password</label>
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
        </div>
        {error && <div className="text-sm text-destructive">{error}</div>}
        <button disabled={loading} className="w-full h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium hover:opacity-90 glow-gold disabled:opacity-50">
          {loading ? "Creating…" : "Create Account"}
        </button>
        <div className="text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </div>
      </form>
    </div>
  );
}
