import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Code2 } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Authentication — ABDI X CODE Studio" }] }),
  component: ForgotPage,
});

function ForgotPage() {
  return (
    <div className="container-luxe py-24 max-w-md text-center">
      <div className="edge-cut border border-border/80 bg-card p-8 shadow-xl">
        <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mx-auto mb-4">
          <Code2 className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-bold mb-2">Google Authentication</h1>
        <p className="text-sm text-muted-foreground mb-6">
          ABDI X CODE Studio uses Google Sign-In for modern, passwordless security. You do not need
          a password to access your account.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center justify-center w-full h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-semibold text-sm shadow-md glow-gold hover:opacity-90 transition"
        >
          <ShieldCheck className="w-4 h-4 mr-2" /> Continue to Sign In
        </Link>
      </div>
    </div>
  );
}
