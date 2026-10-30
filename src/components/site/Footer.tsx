import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, Mail, MapPin, Phone, Linkedin } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";

export function Footer() {
  const content = useSiteContent();
  const footer = content.footer ?? {};
  const meta = content.site_meta ?? {};
  return (
    <footer className="mt-32 border-t border-border/40 bg-luxe relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute inset-0 circuit-grid opacity-50" />
      <div className="container-luxe relative py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-md">
          <div className="font-display font-bold text-3xl uppercase tracking-[0.12em] text-gradient-gold">
            {meta.brand_name ?? "ABDI X CODE"}
          </div>
          <p className="mono-label text-muted-foreground mt-1">
            {meta.tagline ?? "Website Development Agency"}
          </p>
          <p className="mt-6 text-muted-foreground leading-relaxed text-sm">
            {footer.tagline ??
              "Custom web development, e-commerce, and brand design. Agency-scale digital craft, built by one founder."}
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Linkedin, MessageCircle].map((I, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 grid place-items-center edge-cut border border-border hover:border-primary hover:text-primary transition"
              >
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mono-label text-primary mb-5">// Studio</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/services" className="hover:text-primary">
                Services
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mono-label text-primary mb-5">// Help</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/portfolio" className="hover:text-primary">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-primary">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-primary">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-luxe relative pb-10 grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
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

      <div className="border-t border-border/40">
        <div className="container-luxe py-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-muted-foreground">
          <p>{`© ${new Date().getFullYear()} ${footer.copyright ?? "ABDI X CODE · All rights reserved"}`}</p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Lovable Cloud Connected (clywfzolzxohrwknvjmk)</span>
          </div>
          <p>Founder: Syed Abdulla</p>
        </div>
      </div>

    </footer>
  );
}
