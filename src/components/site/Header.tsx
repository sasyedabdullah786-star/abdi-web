import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { usePublishedPages } from "@/lib/custom-pages";
import { Logo } from "./Logo";
import { note } from "./Cord";
import "./theme.css";
import "./brand.css";

const FONTS = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Instrument+Serif:ital@1&family=Caveat:wght@600&display=swap";

const nav = [
  { to: "/portfolio", label: "Work" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/feedback", label: "Feedback" },
];

// Each button gets its own sound, worked out from its label
function clickSound(e: Event) {
  const el = (e.target as HTMLElement).closest?.("button, a, summary");
  if (!el || el.classList.contains("cord")) return;
  const label = el.getAttribute("aria-label") || el.textContent || el.getAttribute("href") || "";
  let h = 0;
  for (const c of label) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const wave = (["sine", "triangle", "square", "sawtooth"] as const)[h % 4];
  const freq = 220 * Math.pow(2, (h % 29) / 12);
  note(freq, 0.18, wave);
  setTimeout(() => note(freq * (h % 2 ? 1.5 : 0.75), 0.22, wave), 70);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { resolved, setTheme } = useTheme();
  const { user, isStaff, signOut } = useAuth();
  const pages = usePublishedPages().filter((p) => p.show_in_header);
  const close = () => setOpen(false);
  const dark = resolved === "dark";

  useEffect(() => {
    document.addEventListener("click", clickSound, true);
    return () => document.removeEventListener("click", clickSound, true);
  }, []);

  return (
    <>
      {/* In the page from the start, so the lettering does not change after loading */}
      <link rel="stylesheet" href={FONTS} />
      <header className="site-head">
        <div className="container-luxe site-bar">
          <Link to="/" className="site-brand" onClick={close}>
            <Logo />
            ABDI X CODE
          </Link>
          <button type="button" className="orb" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? "Use day colours" : "Use night colours"}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className={dark ? "eclipse night" : "eclipse"}>
              <mask id="bite">
                <rect width="24" height="24" fill="#fff" />
                <circle className="bite" cx="25" cy="0" r="7" fill="#000" />
              </mask>
              <circle className="core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#bite)" />
              <path className="rays" d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M19.8 4.2l-2.1 2.1M6.3 17.7l-2.1 2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button type="button" className="orb slashes" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close" : "Open pages"}>
            <i />
            <i />
          </button>
        </div>
      </header>
      <nav className={open ? "big-menu open" : "big-menu"}>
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
            <button type="button" onClick={() => { signOut(); close(); }}>Sign out</button>
          </>
        ) : (
          <Link to="/login" onClick={close}>Sign in</Link>
        )}
      </nav>
    </>
  );
}
