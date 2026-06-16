import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BRAND } from "@/lib/site-data";

const links = [
  { href: "/", label: "HOME" },
  { href: "/services", label: "SERVICES" },
  { href: "/portfolio", label: "PORTFOLIO" },
  { href: "/orders", label: "TRACK ORDER" },
  { href: "/order", label: "CONTACT US" },
] as const;

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-2xl tracking-tight text-primary">
              {BRAND.name}
            </span>
            <span className="text-xs text-gray-500 font-medium tracking-wide">{BRAND.tagline}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors hover:text-primary ${
                  pathname === link.href ? "text-primary" : "text-gray-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-6 h-0.5 bg-gray-800" />
            <span className="block w-6 h-0.5 bg-gray-800" />
            <span className="block w-6 h-0.5 bg-gray-800" />
          </button>
        </div>
      </header>

      {menuOpen && <div className="nav-dark-overlay" onClick={() => setMenuOpen(false)} />}

      <nav className={`mobile-nav-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <span className="font-display font-extrabold text-xl text-primary">{BRAND.name}</span>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-white/60 hover:text-white text-2xl leading-none"
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>
        <ul className="py-4">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-6 py-4 text-sm font-semibold tracking-widest border-b border-white/5 transition-colors ${
                  pathname === link.href ? "text-primary" : "text-white/80 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="p-6 mt-4">
          <p className="text-white/40 text-xs mb-2">Contact</p>
          <p className="text-white/80 text-sm font-medium">{BRAND.phone}</p>
          <p className="text-white/60 text-sm mt-1">{BRAND.founder}</p>
        </div>
      </nav>
    </>
  );
}
