import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — ABDI X CODE" }] }),
  component: SignupPage,
});

function SignupPage() {
  const { signInWithGoogle, user, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate({ to: "/profile", replace: true });
  }, [loading, user, navigate]);

  async function signUp() {
    setBusy(true);
    setError("");
    const { error: err, redirected } = await signInWithGoogle();
    setBusy(false);
    if (err) return setError(err.message || "Could not start Google sign-up. Please try again.");
    if (!redirected) navigate({ to: "/profile" });
  }

  return (
    <div className="container-luxe py-20 max-w-lg text-center space-y-6">
      <h1 className="text-4xl font-semibold">Create your account</h1>
      <p className="text-muted-foreground">Sign up with Google to send feedback and follow your messages with us.</p>
      <button type="button" onClick={signUp} disabled={busy} className="w-full min-h-14 rounded-lg bg-primary text-primary-foreground font-semibold">
        {busy ? "Creating account…" : "Continue with Google"}
      </button>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <p>
        Already have an account? <Link to="/login" className="underline">Sign in</Link>
      </p>
    </div>
  );
}
