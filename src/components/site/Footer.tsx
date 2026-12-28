import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useSiteContent } from "@/lib/site-content";
import { Logo } from "./Logo";
import { Testimonials } from "./Feedback";
import "./legacy.css";
import "./motion.css";

const links = [
  { to: "/portfolio", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/feedback", label: "Feedback" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
] as const;

export function Footer() {
  const content = useSiteContent();
  const meta = content.site_meta ?? {};
  const email = "abdixcode.abdi@gmail.com";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const home = pathname === "/";
  const first = useRef(pathname);
  const moved = useRef(false);
  if (pathname !== first.current) moved.current = true;

  // Browsers without CSS cascade layers (Chrome 98 and older) get the backup styles
  useEffect(() => {
    if (!("CSSLayerBlockRule" in window)) document.documentElement.classList.add("legacy");
  }, []);

  return (
    <>
      {moved.current && <div key={pathname} className="wipe" aria-hidden="true" />}
      {home && <Testimonials />}
      <footer className="border-t border-border">
        <div className="container-luxe pt-16 pb-28 space-y-10">
          <div>
            <Logo size={96} />
            <div className="mt-4 text-2xl font-semibold">ABDI X CODE</div>
            <p className="text-muted-foreground">A Venture by ABD"I</p>
          </div>
          <nav className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to}>{l.label}</Link>
            ))}
          </nav>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>{meta.address ?? "Bengaluru, India"}</p>
            <p>{meta.whatsapp ?? "+91 99454 85104"}</p>
            <p><a className="underline" href={`mailto:${email}`}>{email}</a></p>
            <p className="pt-4">© {new Date().getFullYear()} ABDI X CODE</p>
          </div>
        </div>
      </footer>
    </>
  );
}
