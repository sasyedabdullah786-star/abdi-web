import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { usePublishedPages } from "@/lib/custom-pages";
import { Logo } from "./Logo";
import { note } from "./Cord";
import "./theme.css";
import "./brand.css";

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

  useEffect(() => {
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Instrument+Serif:ital@1&family=Caveat:wght@600&display=swap";
    document.head.appendChild(font);
    document.addEventListener("click", clickSound, true);
    return () => {
      font.remove();
      document.removeEventListener("click", clickSound, true);
    };
  }, []);

  return (
    <>
      <header className="site-head">
        <div className="container-luxe site-bar">
          <Link to="/" className="site-brand" onClick={close}>
            <Logo />
            ABDI X CODE
          </Link>
          <button type="button" className="sky" onClick={() => setTheme(resolved === "dark" ? "light" : "dark")} aria-label="Day or night" />
          <button type="button" className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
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
