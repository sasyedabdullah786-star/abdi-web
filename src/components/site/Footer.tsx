import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, Mail, MapPin, Phone, Linkedin, ArrowUpRight } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";

export function Footer() {
  const content = useSiteContent();
  const footer = content.footer ?? {};
  const meta = content.site_meta ?? {};
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-border/40 bg-luxe relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute inset-0 circuit-grid opacity-40" aria-hidden="true" />

      <div className="container-luxe relative pt-16 pb-10">
        {/* Giant wordmark */}
        <div className="select-none" aria-hidden="true">
          <div className="font-display font-bold uppercase leading-[0.9] tracking-tight text-[clamp(3rem,10vw,9rem)] text-foreground/10">
            {meta.brand_name ?? "ABDI X CODE"}
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-4 mt-4">
          <div className="md:col-span-2 max-w-md">
            <div className="font-display font-bold text-2xl uppercase tracking-[0.12em] text-gradient-gold">
              {meta.brand_name ?? "ABDI X CODE"}
            </div>
            <p className="mono-label text-muted-foreground mt-1">
              {meta.tagline ?? "Website Development Agency"}
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed text-sm">
              {footer.tagline ??
                "We build distinctive digital experiences for businesses that refuse to blend in."}
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { I: Instagram, label: "Instagram" },
                { I: Linkedin, label: "LinkedIn" },
                { I: MessageCircle, label: "WhatsApp" },
              ].map(({ I, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 grid place-items-center edge-cut border border-border hover:border-primary hover:text-primary hover:-translate-y-0.5 transition"
                >
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mono-label text-primary mb-5">// Studio</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                { to: "/services" as const, label: "Services" },
                { to: "/about" as const, label: "About" },
                { to: "/contact" as const, label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mono-label text-primary mb-5">// Help</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                { to: "/portfolio" as const, label: "Portfolio" },
                { to: "/privacy" as const, label: "Privacy Policy" },
                { to: "/terms" as const, label: "Terms of Service" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/40 grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
          <div className="flex gap-2">
            <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
            <span>{meta.address ?? "Bengaluru, India"}</span>
          </div>
          <div className="flex gap-2">
            <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
            <span>{meta.whatsapp ?? "+91 99454 85104"}</span>
          </div>
          <div className="flex gap-2">
            <Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" />
            <span>{meta.email ?? "hello@abdi.studio"}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="container-luxe py-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-muted-foreground">
          <p>{`© ${year} ${footer.copyright ?? "ABDI X CODE · All rights reserved"}`}</p>
          <p>Founder: Syed Abdulla</p>
        </div>
      </div>
    </footer>
  );
}
