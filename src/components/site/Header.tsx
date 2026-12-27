import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { useSiteContentValue } from "@/lib/site-content";
import { usePublishedPages } from "@/lib/custom-pages";
import { Logo } from "./Logo";
import "./theme.css";

const nav = [
  { to: "/portfolio", label: "Work" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { resolved, setTheme } = useTheme();
  const { user, isStaff, signOut } = useAuth();
  const meta = useSiteContentValue<any>("site_meta", {});
  const pages = usePublishedPages().filter((p) => p.show_in_header);
  const brand = meta?.brand_name || "ABDI X CODE";
  const close = () => setOpen(false);

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) {
      icon.type = "image/svg+xml";
      icon.href = "/favicon.svg";
    }
  });

  return (
    <header className="site-head">
      <div className="container-luxe site-bar">
        <Link to="/" className="site-brand" onClick={close}>
          <Logo />
          {brand}
        </Link>
        <nav className="site-nav">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeProps={{ className: "text-primary" }}>{n.label}</Link>
          ))}
          {pages.map((p) => (
            <Link key={p.id} to="/p/$slug" params={{ slug: p.slug }}>{p.title}</Link>
          ))}
          {isStaff && <Link to="/admin">Admin</Link>}
          {user ? (
            <>
              <Link to="/profile">Profile</Link>
              <button onClick={() => signOut()}>Sign out</button>
            </>
          ) : (
            <Link to="/login">Sign in</Link>
          )}
        </nav>
        <button className="site-icon" onClick={() => setTheme(resolved === "dark" ? "light" : "dark")} aria-label="Toggle light and dark">
          {resolved === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="site-icon site-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container-luxe site-menu">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={close}>{n.label}</Link>
          ))}
          {pages.map((p) => (
            <Link key={p.id} to="/p/$slug" params={{ slug: p.slug }} onClick={close}>{p.title}</Link>
          ))}
          {isStaff && <Link to="/admin" onClick={close}>Admin</Link>}
          {user ? (
            <>
              <Link to="/profile" onClick={close}>Profile</Link>
              <button onClick={() => { signOut(); close(); }}>Sign out</button>
            </>
          ) : (
            <Link to="/login" onClick={close}>Sign in</Link>
          )}
        </nav>
      )}
    </header>
  );
}
