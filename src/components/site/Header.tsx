import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, User, X } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useSiteContentValue } from "@/lib/site-content";
import logoAsset from "@/assets/abdi-xcode-badge.png.asset.json";
import nightLogoAsset from "@/assets/abdi-xcode-badge-night.png.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { resolved, setTheme } = useTheme();
  const activeLogo = resolved === "dark" ? nightLogoAsset : logoAsset;
  const { user, isStaff, signOut } = useAuth();
  const meta = useSiteContentValue<any>("site_meta", {});
  const brandName = meta?.brand_name || "ABDI X CODE";
  const tagline = meta?.tagline || "Website Development Agency";
  const whatsapp = (meta?.whatsapp || "+919945485104").replace(/\D/g, "");

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/80">
      <div className="container-luxe flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 edge-cut border border-primary/40 bg-card overflow-hidden">
            <img
              src={activeLogo?.url || "/assets/brand/abdi-xcode-badge.png"}
              alt={`${brandName} logo`}
              className="w-full h-full object-cover transition"
              width={44}
              height={44}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes("/assets/brand/abdi-xcode-badge.png")) {
                  target.src = "/assets/brand/abdi-xcode-badge.png";
                }
              }}
            />
            <span className="absolute inset-0 scanlines opacity-60" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl font-bold tracking-[0.12em] uppercase text-gradient-gold">
              {brandName}
            </div>
            <div className="mono-label text-muted-foreground">{tagline}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="mono-label text-foreground/75 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-primary hover:after:w-full after:transition-all"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          {isStaff && (
            <Link to="/admin" className="mono-label text-primary">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
            aria-label="Toggle day/night"
            className="w-10 h-10 grid place-items-center edge-cut border border-border hover:border-primary"
          >
            {resolved === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="hidden md:inline-flex items-center gap-2 px-4 h-10 edge-cut border border-primary/50 hover:border-primary bg-primary/10 text-primary mono-label transition"
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </Link>
              <button
                onClick={() => signOut()}
                className="hidden md:inline-flex items-center px-4 h-10 edge-cut border border-border hover:border-primary mono-label text-muted-foreground hover:text-foreground"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-2 px-4 h-10 edge-cut border border-border hover:border-primary mono-label"
            >
              <User className="w-4 h-4" /> Sign In
            </Link>
          )}
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center px-5 h-10 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground mono-label hover:opacity-90 transition glow-gold"
          >
            Start a Project
          </a>

          <button
            className="lg:hidden w-10 h-10 grid place-items-center"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95">
          <div className="container-luxe py-4 flex flex-col gap-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-2 text-foreground/80"
              >
                {n.label}
              </Link>
            ))}
            {isStaff && (
              <Link to="/admin" onClick={() => setOpen(false)} className="py-2 text-primary">
                Admin
              </Link>
            )}
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="py-2 text-primary flex items-center gap-2"
                >
                  Profile & Activity
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setOpen(false);
                  }}
                  className="py-2 text-left text-muted-foreground"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="py-2 text-foreground/80">
                Sign In
              </Link>
            )}
            <a
              href={`https://wa.me/${whatsapp}`}
              className="mt-2 inline-flex justify-center items-center px-5 h-11 rounded-full bg-primary text-primary-foreground font-medium"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
