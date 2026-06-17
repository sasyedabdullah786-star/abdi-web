import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import logoFallback from "@/assets/azeez-logo.png";
import { useAuth } from "@/lib/auth";
import { useCart } from "@/lib/cart";
import { LocaleSwitcher } from "@/components/site/LocaleSwitcher";
import { useSiteContentValue } from "@/lib/site-content";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/certification", label: "Certification" },
  { to: "/about", label: "About" },
  { to: "/shipping", label: "Shipping" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, isStaff, signOut } = useAuth();
  const { count } = useCart();
  const meta = useSiteContentValue<any>("site_meta", {});
  const logo = meta?.logo_url || logoFallback;
  const brandName = meta?.brand_name || "Azeez Gems";

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/80">
      <div className="container-luxe flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logo} alt={brandName} width={44} height={44} className="w-11 h-11 rounded-full glow-gold object-cover" />
          <div className="leading-tight">
            <div className="font-display text-xl text-gradient-gold tracking-wide">{brandName}</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">BB015 · JTC Bangkok</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {nav.map((n) => (
            <Link key={n.to} to={n.to}
              className="text-sm tracking-wide text-foreground/80 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary hover:after:w-full after:transition-all"
              activeProps={{ className: "text-primary" }} activeOptions={{ exact: n.to === "/" }}>
              {n.label}
            </Link>
          ))}
          {isStaff && <Link to="/admin" className="text-sm text-primary">Admin</Link>}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block"><LocaleSwitcher /></div>
          <button className="hidden md:grid w-10 h-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition" aria-label="Search">
            <Search className="w-4 h-4" />
          </button>
          <Link to="/cart" className="relative w-10 h-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary" aria-label="Cart">
            <ShoppingBag className="w-4 h-4" />
            {count > 0 && <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] rounded-full w-5 h-5 grid place-items-center">{count}</span>}
          </Link>
          {user ? (
            <button onClick={() => signOut()} className="hidden md:inline-flex items-center px-4 h-10 rounded-full border border-border hover:border-primary text-sm">Sign Out</button>
          ) : (
            <Link to="/login" className="hidden md:inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border hover:border-primary text-sm">
              <User className="w-4 h-4" /> Sign In
            </Link>
          )}
          <a href="https://wa.me/66956622942" target="_blank" rel="noreferrer"
            className="hidden md:inline-flex items-center px-5 h-10 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium text-sm tracking-wide hover:opacity-90 transition glow-gold">
            Inquire
          </a>
          <button className="md:hidden w-10 h-10 grid place-items-center" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/40 bg-background/95">
          <div className="container-luxe py-4 flex flex-col gap-3">
            <div className="pb-2 border-b border-border/40"><LocaleSwitcher /></div>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-foreground/80">{n.label}</Link>
            ))}
            {isStaff && <Link to="/admin" onClick={() => setOpen(false)} className="py-2 text-primary">Admin</Link>}
            {user ? (
              <button onClick={() => { signOut(); setOpen(false); }} className="py-2 text-left text-foreground/80">Sign Out</button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="py-2 text-foreground/80">Sign In</Link>
            )}
            <a href="https://wa.me/66956622942" className="mt-2 inline-flex justify-center items-center px-5 h-11 rounded-full bg-primary text-primary-foreground font-medium">
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
