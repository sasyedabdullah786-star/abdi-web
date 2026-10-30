import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, Eye, Server, Mail, Phone, Cookie } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      {
        title: "Privacy Policy — ABDI X CODE Studio",
        description:
          "Privacy policy and data protection practices for ABDI X CODE website development agency.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="container-luxe py-16 max-w-4xl">
      {/* Header */}
      <div className="mb-12 border-b border-border/60 pb-8">
        <div className="mono-label text-primary mb-2 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> Data Protection &amp; Confidentiality
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground mt-3 max-w-2xl">
          ABDI X CODE Studio (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Agency&rdquo;) is
          committed to safeguarding the personal data and intellectual property of our clients,
          partners, and website visitors.
        </p>
        <div className="text-xs text-muted-foreground/70 mt-3 flex items-center gap-4">
          <span>Effective Date: January 1, 2025</span>
          <span>•</span>
          <span>Last Updated: October 2026</span>
        </div>
      </div>

      <div className="space-y-10 text-sm leading-relaxed text-foreground/80">
        {/* Section 1 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Eye className="w-4 h-4" />
            </div>
            <h2>1. Information We Collect</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              We collect information only as necessary to provide professional digital development
              services, respond to project inquiries, and manage client engagements:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/85">
              <li>
                <strong className="text-foreground">Inquiry &amp; Contact Details:</strong> Name,
                professional email address, phone or WhatsApp number, company name, project brief,
                budget requirements, and technical specifications submitted via our contact forms.
              </li>
              <li>
                <strong className="text-foreground">
                  Authentication &amp; Client Portal Data:
                </strong>{" "}
                When signing in via Google OAuth, we receive your verified email, display name, and
                avatar image. We do not store or process passwords.
              </li>
              <li>
                <strong className="text-foreground">Project Media &amp; Assets:</strong> Images,
                design assets, and demo videos uploaded by clients to their private client media
                workspace for sprint collaboration.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 2 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Lock className="w-4 h-4" />
            </div>
            <h2>2. How We Use &amp; Protect Your Data</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              Your data is utilized strictly for executing development services, preparing
              proposals, delivering source code, and communicating sprint milestones.
            </p>
            <p>
              <strong className="text-foreground">Zero Sale of Data:</strong> We never sell, rent,
              or trade client personal data or proprietary project materials to any third-party
              advertisers or data brokers.
            </p>
            <p>
              All client records are secured in hardened cloud environments (Supabase / Google
              Cloud) with encrypted data-at-rest, strict TLS 1.3 in-transit encryption, and
              fine-grained row-level security (RLS) policies.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Cookie className="w-4 h-4" />
            </div>
            <h2>3. Cookies &amp; Local Storage</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              We use minimal cookies and local storage tokens strictly necessary to maintain your
              authenticated session and preserve user interface preferences (such as dark/light
              theme mode and currency display format). We do not utilize invasive third-party
              cross-site tracking cookies.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Server className="w-4 h-4" />
            </div>
            <h2>4. Data Retention &amp; Your Rights</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              You have the full right to access, rectify, or request complete deletion of your
              account profile, activity logs, and uploaded project files at any time.
            </p>
            <p>
              To exercise any privacy rights or request account deletion, please email our security
              officer at{" "}
              <a
                href="mailto:support@abdixcode.com"
                className="text-primary font-medium underline underline-offset-4"
              >
                support@abdixcode.com
              </a>
              . Deletion requests are processed within 5 business days.
            </p>
          </div>
        </section>

        {/* Studio Contact Info */}
        <section className="edge-cut border border-primary/40 bg-card/90 p-6 md:p-8 shadow-xl">
          <h2 className="font-display text-xl font-bold mb-4 text-foreground">
            Contact Studio &amp; Privacy Officer
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-3 p-3 rounded bg-secondary/50 border border-border/60">
              <Mail className="w-4 h-4 text-primary" />
              <div>
                <div className="font-medium text-foreground">Email Support</div>
                <a href="mailto:support@abdixcode.com" className="text-primary hover:underline">
                  support@abdixcode.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded bg-secondary/50 border border-border/60">
              <Phone className="w-4 h-4 text-primary" />
              <div>
                <div className="font-medium text-foreground">Studio Phone / WhatsApp</div>
                <a
                  href="https://wa.me/919945485104"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary hover:underline"
                >
                  +91 99454 85104
                </a>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border/40 flex justify-between items-center text-xs text-muted-foreground">
            <span>ABDI X CODE — Website Development Agency</span>
            <Link to="/contact" className="text-primary hover:underline font-mono">
              Inquire Online →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
