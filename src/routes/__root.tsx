import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AuthProvider } from "@/lib/auth";
import { ThemeProvider } from "@/lib/theme";
import { LocaleProvider } from "@/lib/locale";
import { ChatWidget } from "@/components/site/ChatWidget";
import { Toaster } from "@/components/ui/sonner";
import { useAuth } from "@/lib/auth";
import { useChatNotifications } from "@/lib/chat";
import { useSiteContentValue } from "@/lib/site-content";
import { Preloader } from "@/components/site/Preloader";
import { PageTransition, ScrollReveal } from "@/components/site/Reveal";

// Public address of the deployed site. Social-preview images must be absolute URLs.
// VITE_SITE_URL (build variable) overrides this default - set it when you move to a custom domain.
const DEFAULT_SITE_URL = "https://abdi-x-code.s-asyedabdullah786.workers.dev";
const SITE_URL = (
  ((import.meta.env.VITE_SITE_URL as string | undefined) || DEFAULT_SITE_URL) as string
).replace(/\/+$/, "");
const SITE_DESCRIPTION =
  "Custom web development, e-commerce, and brand design by Syed Abdulla. Agency-scale digital work, built by one craftsman.";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ABDI X CODE",
  description: SITE_DESCRIPTION,
  ...(SITE_URL ? { url: SITE_URL, image: `${SITE_URL}/assets/brand/abdi-xcode-banner.png` } : {}),
  telephone: "+919945485104",
  founder: { "@type": "Person", name: "Syed Abdulla" },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  areaServed: "IN",
  serviceType: ["Website development", "E-commerce development", "Brand and graphic design"],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display text-gradient-gold">404</h1>
        <h2 className="mt-4 text-xl text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page was not found. Let's get you back to our studio portfolio.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-display text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Please try again.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-5 py-2 text-sm hover:bg-accent/10"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ABDI X CODE — Website Development Agency" },
      {
        name: "description",
        content: SITE_DESCRIPTION,
      },
      { name: "author", content: "Syed Abdulla" },
      { name: "theme-color", content: "#0b0b10" },
      { property: "og:title", content: "ABDI X CODE — Website Development Agency" },
      {
        property: "og:description",
        content: "Custom web development, e-commerce, and brand design by Syed Abdulla.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ABDI X CODE" },
      { property: "og:locale", content: "en_IN" },
      ...(SITE_URL
        ? [
            { property: "og:image", content: `${SITE_URL}/assets/brand/abdi-xcode-banner.png` },
            { name: "twitter:image", content: `${SITE_URL}/assets/brand/abdi-xcode-banner.png` },
          ]
        : []),
      { name: "twitter:card", content: SITE_URL ? "summary_large_image" : "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html:
              '#lovable-badge, #lovable-badge *, #lovable-badge-close, #lovable-badge-container, [id*="lovable-badge"], [class*="lovable-badge"], .lovable-badge, a[href*="lovable.dev"], div:has(> a[href*="lovable.dev"]), div:has(> [id*="lovable-badge"]) { display: none !important; visibility: hidden !important; pointer-events: none !important; opacity: 0 !important; width: 0 !important; height: 0 !important; max-width: 0 !important; max-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; clip: rect(0,0,0,0) !important; overflow: hidden !important; }',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("abdi-theme");if(t==="dark"||((!t||t==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){};(()=>{const r=()=>{const e=document.querySelectorAll("#lovable-badge, #lovable-badge-close, #lovable-badge-container, [id*=\\"lovable-badge\\"], [class*=\\"lovable-badge\\"], .lovable-badge, a[href*=\\"lovable.dev\\"]");e.forEach(el=>{const p=el.closest("[id*=\\"lovable\\"]")||el;p.remove()})};r();if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",r)}new MutationObserver(r).observe(document.documentElement,{childList:true,subtree:true})})();',
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = pathname.startsWith("/aimasterclass2");

  if (bare) {
    return (
      <QueryClientProvider client={queryClient}>
        <Outlet />
        <Toaster richColors position="top-center" />
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <LocaleProvider>
            <div className="min-h-screen flex flex-col">
              <Preloader />
              <ScrollReveal />
              <Header />
              <main className="flex-1">
                <PageTransition>
                  <Outlet />
                </PageTransition>
              </main>
              <Footer />
              <ChatWidget />
              <ChatNotifier />
              <Toaster richColors position="top-center" />
              <WhatsAppFab />
            </div>
          </LocaleProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function ChatNotifier() {
  const { user, isStaff } = useAuth();
  useChatNotifications(user?.id ?? null, isStaff);
  return null;
}

function WhatsAppFab() {
  const meta = useSiteContentValue<any>("site_meta", {});
  const whatsapp = (meta?.whatsapp || "+919945485104").replace(/\D/g, "");
  return (
    <a
      href={`https://wa.me/${whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[var(--gold-soft)] to-[var(--ruby)] grid place-items-center text-primary-foreground glow-gold hover:scale-105 transition"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.93 11.93 0 0 0 12.02 0C5.45 0 .1 5.34.1 11.9c0 2.1.55 4.14 1.6 5.94L0 24l6.34-1.66a11.94 11.94 0 0 0 5.68 1.45h.01c6.57 0 11.91-5.34 11.91-11.9a11.86 11.86 0 0 0-3.42-8.41ZM12.02 21.5h-.01a9.6 9.6 0 0 1-4.9-1.34l-.35-.21-3.76.99 1-3.66-.23-.38a9.6 9.6 0 0 1-1.47-5.1c0-5.31 4.32-9.62 9.63-9.62a9.6 9.6 0 0 1 9.62 9.63c0 5.31-4.32 9.7-9.53 9.7Zm5.55-7.2c-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15s-.77.98-.94 1.18c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.08-.79.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
