import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const TITLE = "AI Masterclass 2.0 — Really Maktoob";
const DESC =
  "Private access to the Really Maktoob AI Masterclass 2.0 live session: practical AI tools, automation, content creation and productivity.";
const PASSWORD = "abdiai9393iruthfnnfosisiso";
const STORAGE_KEY = "maktoob_ai_masterclass_unlocked";
const VIDEO_ID = "mWdfpBg0tYk";
const WHATSAPP = "https://wa.me/919945485104?text=Hi%2C%20I%20need%20help%20with%20AI%20Masterclass%202.0";

export const Route = createFileRoute(
  "/aimasterclass2yrururhrbfbfbfhfrururuu3674474848484",
)({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MasterclassPage,
});

const POINTS = [
  "🤖 Learn Artificial Intelligence practically",
  "🧠 Understand how modern AI tools can be used in everyday work",
  "🎬 AI for content creation & media",
  "⚙️ AI tools and automation",
  "💡 Practical ways to integrate AI into your workflow",
  "💼 AI-powered productivity and business applications",
  "🚀 Build skills for the rapidly changing AI environment",
  "🎥 Live learning + recorded access",
  "📜 Certificate availability supported by public learner profiles",
];

function MasterclassPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "1") setUnlocked(true);
  }, []);

  useEffect(() => {
    if (!unlocked) inputRef.current?.focus();
  }, [unlocked]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() === PASSWORD) {
      localStorage.setItem(STORAGE_KEY, "1");
      setUnlocked(true);
      setError("");
    } else {
      setError("Incorrect password. Tap Help to request access.");
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#050507] text-foreground">
      {/* subtle circuit background */}
      <div className="pointer-events-none fixed inset-0 circuit-grid opacity-40" />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-10">
        {!unlocked ? (
          <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="overflow-hidden border border-border/60 bg-card/90 p-8 shadow-2xl backdrop-blur-sm edge-cut">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center bg-primary text-xl text-primary-foreground edge-cut">
                  🤖
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold uppercase leading-none tracking-wide">
                    AI Masterclass 2.0
                  </h1>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    REALLY MAKTOOB · PRIVATE ACCESS
                  </p>
                </div>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                Enter the password below to unlock the live session. If you don’t have one, tap Help on WhatsApp.
              </p>

              <form onSubmit={submit} className="flex flex-col gap-4">
                <div>
                  <input
                    ref={inputRef}
                    type="password"
                    value={value}
                    onChange={(e) => setValue(e.currentTarget.value)}
                    placeholder="Enter password"
                    aria-label="Session password"
                    className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none transition focus:border-primary focus:ring-1 focus:ring-primary edge-cut"
                  />
                  {error && (
                    <p className="mt-2 text-xs text-destructive">{error}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide text-primary-foreground transition hover:bg-primary/90 edge-cut"
                >
                  Unlock & Play
                </button>
              </form>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-border bg-secondary/40 px-4 py-2.5 font-mono text-xs transition hover:bg-secondary edge-cut"
              >
                💬 Help on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="w-full animate-in fade-in zoom-in-95 duration-700">
            <div className="mb-6 text-center">
              <h1 className="font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
                AI Masterclass 2.0
              </h1>
              <p className="mt-2 font-mono text-sm text-muted-foreground">
                REALLY MAKTOOB · LIVE SESSION
              </p>
            </div>

            <div className="overflow-hidden border border-border bg-black shadow-2xl edge-cut">
              <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`}
                  title="AI Masterclass 2.0 live session"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="border border-border/60 bg-card/60 p-6 backdrop-blur-sm edge-cut">
                <h2 className="mb-4 font-display text-lg font-semibold uppercase tracking-wide">
                  What you will learn
                </h2>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {POINTS.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-primary">▸</span>
                      <span>{p.replace(/^\S+\s/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between border border-border/60 bg-card/60 p-6 backdrop-blur-sm edge-cut">
                <div>
                  <h2 className="mb-2 font-display text-lg font-semibold uppercase tracking-wide">
                    Need help?
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Stuck or have questions during the session? Reach out on WhatsApp and we will assist you.
                  </p>
                </div>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 font-display text-sm font-semibold uppercase tracking-wide text-primary-foreground transition hover:bg-primary/90 edge-cut"
                >
                  💬 Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
