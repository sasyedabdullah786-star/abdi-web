import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Adds scroll-reveal animations to top-level content blocks on every route.
 * Purely presentational — no markup changes needed in the pages themselves.
 */
export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | null = null;

    const raf = window.setTimeout(() => {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main section > *, main section > div > *",
        ),
      ).filter((el) => !el.hasAttribute("data-revealed"));

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.setAttribute("data-revealed", "true");
            el.classList.add("is-revealed");
            observer?.unobserve(el);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
      );

      targets.forEach((el, i) => {
        el.classList.add("reveal-on-scroll");
        el.style.transitionDelay = `${Math.min(i, 6) * 60}ms`;
        observer?.observe(el);
      });
    }, 60);

    return () => {
      window.clearTimeout(raf);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}

/** Fades/slides the page content in whenever the route changes. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
