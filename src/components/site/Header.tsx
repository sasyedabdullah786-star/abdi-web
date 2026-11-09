import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, User, X } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { useSiteContentValue } from "@/lib/site-content";
import { usePublishedPages } from "@/lib/custom-pages";
import { Magnetic } from "@/components/site/Magnetic";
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
  const [scrolled, setScrolled] = useState(false);
  const { resolved, setTheme } = useTheme();
  const activeLogo = resolved === "dark" ? nightLogoAsset : logoAsset;
  const { user, isStaff, signOut } = useAuth();
  const meta = useSiteContentValue<any>("site_meta", {});
  const customNav = usePublishedPages().filter((p) => p.show_in_header);
  const brandName = meta?.brand_name || "ABDI X CODE";
  const tagline = meta?.tagline || "Website Development Agency";
  const whatsapp = (meta?.whatsapp || "+919945485104").replace(/\D/g, "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-border/40 backdrop-blur-xl bg-background/85 shadow-[0_10px_40px_-20px_oklch(0.1_0.03_265/0.5)]"
          : "border-transparent bg-background/40 backdrop-blur-md"
      }`}
    >
      <div className="container-luxe flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-3 group min-w-0">
          <div className="relative w-10 h-10 md:w-11 md:h-11 shrink-0 edge-cut border border-primary/40 bg-card overflow-hidden group-hover:border-primary transition">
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
          <div className="leading-tight min-w-0">
            <div className="font-display text-base sm:text-lg md:text-xl font-bold tracking-[0.08em] sm:tracking-[0.12em] whitespace-nowrap uppercase text-gradient-gold truncate">
              {brandName}
            </div>
            <div className="mono-label text-muted-foreground hidden sm:block truncate">
              {tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="mono-label text-foreground/75 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              activeProps={{ className: "text-primary after:w-full" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          {customNav.map((p) => (
            <Link key={p.id} to="/p/$slug" params={{ slug: p.slug }} className="mono-label text-foreground/75 hover:text-primary" activeProps={{ className: "text-primary" }}>
              {p.title}
            </Link>
          ))}
          {isStaff && (
            <Link to="/admin" className="mono-label text-primary">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
            aria-label="Toggle day/night"
            className="w-9 h-9 md:w-10 md:h-10 grid place-items-center edge-cut border border-border hover:border-primary transition"
          >
            {resolved === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 px-4 h-10 edge-cut border border-primary/50 hover:border-primary bg-primary/10 text-primary mono-label transition"
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </Link>
              <button
                onClick={() => signOut()}
                className="inline-flex items-center px-4 h-10 edge-cut border border-border hover:border-primary mono-label text-muted-foreground hover:text-foreground transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-2 px-4 h-10 edge-cut border border-border hover:border-primary mono-label transition"
            >
              <User className="w-4 h-4" /> Sign In
            </Link>
          )}
          <div className="hidden md:block"><Magnetic>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-5 h-10 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground mono-label hover:opacity-90 transition glow-gold"
            >
              Start a Project
            </a>
          </Magnetic></div>

          <button
            className="lg:hidden w-10 h-10 grid place-items-center"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <div className="container-luxe py-5 flex flex-col">
            {nav.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3.5 border-b border-border/30 text-foreground/85 font-display uppercase tracking-[0.14em] text-lg"
                style={{ animation: `hero-rise 0.45s cubic-bezier(0.22,1,0.36,1) ${i * 0.05}s both` }}
              >
                {n.label}
              </Link>
            ))}
            {customNav.map((p) => (
              <Link
                key={p.id}
                to="/p/$slug"
                params={{ slug: p.slug }}
                onClick={() => setOpen(false)}
                className="py-3.5 border-b border-border/30 text-foreground/85 font-display uppercase tracking-[0.14em] text-lg"
              >
                {p.title}
              </Link>
            ))}
            {isStaff && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="py-3.5 border-b border-border/30 text-primary font-display uppercase tracking-[0.14em] text-lg"
              >
                Admin
              </Link>
            )}
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="py-3.5 border-b border-border/30 text-primary"
                >
                  Profile & Activity
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setOpen(false);
                  }}
                  className="py-3.5 border-b border-border/30 text-left text-muted-foreground"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="py-3.5 border-b border-border/30 text-foreground/85"
              >
                Sign In
              </Link>
            )}
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex justify-center items-center px-5 h-12 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground mono-label glow-gold"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
