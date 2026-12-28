import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AuthProvider, useAuth } from "@/lib/auth";
import { ThemeProvider } from "@/lib/theme";
import { LocaleProvider } from "@/lib/locale";
import { ChatWidget } from "@/components/site/ChatWidget";
import { Toaster } from "@/components/ui/sonner";
import { useChatNotifications } from "@/lib/chat";
import { useSiteContentValue } from "@/lib/site-content";
import { Preloader } from "@/components/site/Preloader";
import { PageTransition, ScrollReveal } from "@/components/site/Reveal";

const DEFAULT_SITE_URL = "https://abdi-x-code.s-asyedabdullah786.workers.dev";
const SITE_URL = (
  ((import.meta.env.VITE_SITE_URL as string | undefined) || DEFAULT_SITE_URL) as string
).replace(/\/+$/, "");
const TITLE = "ABDI X CODE — Creative Technology Studio";
const DESCRIPTION =
  "A creative technology studio in Bengaluru building its own digital products, and websites and apps for businesses.";
// The picture shown when a link is shared. The file is public/og-image.png
const SHARE_IMAGE = `${SITE_URL}/og-image.png`;

// Link preview title and text for each page
const PAGES: Record<string, [string, string]> = {
  "/services": ["Services — ABDI X CODE", "Web development, app development, AI automation and software as a service."],
  "/portfolio": ["Our work — ABDI X CODE", "Products and projects built by ABDI X CODE."],
  "/projects": ["Projects — ABDI X CODE", "Products and projects built by ABDI X CODE."],
  "/dmj": ["Daily Money Journal — ABDI X CODE", "A simple web app for money in, money out and pending payments."],
  "/about": ["About — ABDI X CODE", "An independent creative technology studio in Bengaluru."],
  "/contact": ["Start a project — ABDI X CODE", "Tell us what you need built."],
  "/feedback": ["Feedback — ABDI X CODE", "Tell us how we did."],
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ABDI X CODE",
  description: DESCRIPTION,
  url: SITE_URL,
  email: "abdixcode.abdi@gmail.com",
  telephone: "+919945485104",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="text-7xl">404</h1>
        <p className="mt-4 text-muted-foreground">This page was not found.</p>
        <Link to="/" className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 text-primary-foreground">
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="text-xl">This page didn't load</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-lg bg-primary px-6 py-3 text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const path = matches[matches.length - 1]?.pathname.replace(/(.)\/$/, "$1") ?? "/";
    const [title, description] = PAGES[path] ?? [TITLE, DESCRIPTION];
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "ABDI X CODE" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:url", content: `${SITE_URL}${path}` },
        { property: "og:image", content: SHARE_IMAGE },
        { property: "og:image:secure_url", content: SHARE_IMAGE },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "ABDI X CODE logo" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: SHARE_IMAGE },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap",
        },
      ],
    };
  },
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
              '#lovable-badge, [id*="lovable-badge"], [class*="lovable-badge"], a[href*="lovable.dev"] { display: none !important; }',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("abdi-theme");if(t==="dark"||((!t||t==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){}',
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
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-primary grid place-items-center text-primary-foreground"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.93 11.93 0 0 0 12.02 0C5.45 0 .1 5.34.1 11.9c0 2.1.55 4.14 1.6 5.94L0 24l6.34-1.66a11.94 11.94 0 0 0 5.68 1.45h.01c6.57 0 11.91-5.34 11.91-11.9a11.86 11.86 0 0 0-3.42-8.41ZM12.02 21.5h-.01a9.6 9.6 0 0 1-4.9-1.34l-.35-.21-3.76.99 1-3.66-.23-.38a9.6 9.6 0 0 1-1.47-5.1c0-5.31 4.32-9.62 9.63-9.62a9.6 9.6 0 0 1 9.62 9.63c0 5.31-4.32 9.7-9.53 9.7Zm5.55-7.2c-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15s-.77.98-.94 1.18c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.08-.79.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
