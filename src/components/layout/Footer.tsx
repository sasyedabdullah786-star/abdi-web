import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="font-display font-extrabold text-2xl text-primary">{BRAND.name}</span>
              <span className="block text-xs text-white/40 font-medium tracking-wider mt-0.5">
                {BRAND.tagline}
              </span>
            </Link>
            <p className="text-white/60 max-w-sm text-sm leading-relaxed mt-4">
              Professional web development and graphic design services by {BRAND.founder}. We build
              digital experiences that grow your business.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`https://wa.me/${BRAND.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1da851] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="white" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm mb-6 uppercase tracking-widest text-primary">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/order", label: "Start Project" },
                { href: "/orders", label: "Track Order" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-white/60 hover:text-primary text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm mb-6 uppercase tracking-widest text-primary">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="font-semibold text-white">{BRAND.founder}</li>
              <li>Founder, {BRAND.name}</li>
              <li className="pt-1">
                <a
                  href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
                  className="hover:text-primary transition-colors"
                >
                  {BRAND.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} {BRAND.name} {BRAND.tagline}. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">Built by {BRAND.founder}</p>
        </div>
      </div>
    </footer>
  );
}
