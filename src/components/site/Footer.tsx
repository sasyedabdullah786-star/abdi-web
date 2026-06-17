import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MessageCircle, Mail, MapPin, Phone } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";

export function Footer() {
  const content = useSiteContent();
  const footer = content.footer ?? {};
  const meta = content.site_meta ?? {};
  return (
    <footer className="mt-32 border-t border-border/40 bg-luxe relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container-luxe py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-md">
          <div className="font-display text-3xl text-gradient-gold">{meta.brand_name ?? "Azeez Gems"}</div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mt-1">BB015 · International Gemstone House</p>
          <p className="mt-6 text-muted-foreground leading-relaxed text-sm">
            {footer.tagline ?? "Premium certified gemstones sourced from the world's most trusted origins. Specialising in Ruby, Blue Sapphire, and rare precious stones for collectors and connoisseurs worldwide."}
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Facebook, MessageCircle].map((I, i) => (
              <a key={i} href="#" className="w-10 h-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition">
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-primary mb-5">Explore</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-primary">Shop All</Link></li>
            <li><Link to="/shop" search={{ category: "Ruby" }} className="hover:text-primary">Ruby</Link></li>
            <li><Link to="/shop" search={{ category: "Blue Sapphire" }} className="hover:text-primary">Blue Sapphire</Link></li>
            <li><Link to="/certification" className="hover:text-primary">Certification</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-primary mb-5">Help</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
            <li><Link to="/shipping" className="hover:text-primary">Shipping & Returns</Link></li>
            <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary">Terms of Service</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="container-luxe pb-10 grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
        <div className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" /><span>{meta.address ?? "JTC Bangkok, Booth B1, Floor BB015"}</span></div>
        <div className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" /><span>{meta.whatsapp ?? "+66 095 662 2942"}</span></div>
        <div className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" /><span>{meta.email ?? "azeezgems1@gmail.com"}</span></div>
      </div>

      <div className="border-t border-border/40">
        <div className="container-luxe py-6 flex flex-col md:flex-row gap-3 justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {footer.copyright ?? "Azeez Gems @ ABD · All rights reserved"}</p>
          <p>Managing Director: Syed Maseer Ahmed · Bangkok, Thailand</p>
        </div>
      </div>
    </footer>
  );
}

