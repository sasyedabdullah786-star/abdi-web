import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset Password — Azeez Gems BB015" }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const { error } = await resetPassword(email);
    setLoading(false);
    if (error) setError(error.message);
    else setSent(true);
  }

  return (
    <div className="container-luxe py-24 max-w-md">
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl">Forgot Password</h1>
        <p className="mt-3 text-sm text-muted-foreground">Enter your email and we'll send a reset link.</p>
      </div>
      {sent ? (
        <div className="text-center">
          <p className="text-foreground">Reset link sent. Check your inbox.</p>
          <Link to="/login" className="inline-block mt-6 px-6 h-11 leading-[44px] rounded-full border border-border hover:border-primary">Back to Sign In</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full h-12 px-4 rounded-md bg-card border border-border focus:border-primary outline-none" />
          {error && <div className="text-sm text-destructive">{error}</div>}
          <button disabled={loading} className="w-full h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium hover:opacity-90 disabled:opacity-50">
            {loading ? "Sending…" : "Send Reset Link"}
          </button>
          <div className="text-center text-sm"><Link to="/login" className="text-muted-foreground hover:text-primary">Back to sign in</Link></div>
        </form>
      )}
    </div>
  );
}
