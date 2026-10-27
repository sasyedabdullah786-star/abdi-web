import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { ShieldCheck, Gem, Sparkles, CheckCircle2, Lock } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Authentication — ABDI X CODE Studio" }] }),
  component: LoginPage,
});

function GoogleIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
      <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z" />
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
      <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.8s.7 5.1 1.9 7.5l3.7-2.9c-.2-.7-.4-1.5-.4-2.3z" />
      <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16.1C3.7 19.8 7.5 23 12 23z" />
    </svg>
  );
}

function LoginPage() {
  const { signInWithGoogle, user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to profile or home
  if (user) {
    navigate({ to: "/profile" });
    return null;
  }

  async function handleGoogleSignIn() {
    setLoading(true);
    setError("");
    const { error } = await signInWithGoogle();
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      navigate({ to: "/profile" });
    }
  }

  return (
    <div className="container-luxe py-20 max-w-lg">
      <div className="edge-cut border border-border/80 bg-gradient-to-b from-card via-card/90 to-background p-8 md:p-10 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 border border-primary/30 mb-4 text-primary glow-gold">
            <Gem className="w-8 h-8" />
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary font-medium mb-1">
            ABDI X CODE Studio Authentication
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Sign In & Access</h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
            Connect securely with your Google account to access your personal gemstone vault, inquiries, and collector privileges.
          </p>
        </div>

        {/* Primary Google Sign-In Action */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full h-14 rounded-full border-2 border-primary/40 bg-card hover:bg-card/80 hover:border-primary flex items-center justify-center gap-3 transition font-medium text-base shadow-lg glow-gold hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <GoogleIcon />
            <span className="font-semibold">
              {loading ? "Authenticating with Google…" : "Continue with Google"}
            </span>
          </button>

          {error && (
            <div className="p-3.5 rounded-md bg-destructive/10 border border-destructive/30 text-destructive text-xs text-center">
              {error}
            </div>
          )}
        </div>

        {/* Features / Assurance */}
        <div className="mt-8 pt-6 border-t border-border/60 space-y-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
            <span>Fast, passwordless 1-click Google authentication</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Direct access to 4K gemstone videos, photos & certificates</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Automatic Super Admin verification for authorized collectors</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-primary/80 flex-shrink-0" />
            <span>Encrypted and secured via Firebase Authentication</span>
          </div>
        </div>
      </div>
    </div>
  );
}
