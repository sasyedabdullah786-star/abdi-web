import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const TITLE = "AI Masterclass 2.0 — Really Maktoob";
const DESC =
  "Private access to the Really Maktoob AI Masterclass 2.0 live session: practical AI tools, automation, content creation and productivity.";
const PASSWORD = "abdiai9393iruthfnnfosisiso";
const STORAGE_KEY = "maktoob_ai_masterclass_unlocked";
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

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "1") setUnlocked(true);
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() === PASSWORD) {
      localStorage.setItem(STORAGE_KEY, "1");
      setUnlocked(true);
      setError("");
    } else {
      setError("Wrong password. Ask on WhatsApp for access.");
    }
  }

  return (
    <div className="wa-theme fixed inset-0 z-[70] flex flex-col overflow-hidden">
      {/* Top bar */}
      <header
        className="flex items-center gap-3 px-4 py-3 shrink-0"
        style={{ background: "var(--wa-panel)" }}
      >
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full text-lg"
          style={{ background: "var(--wa-green)" }}
        >
          🤖
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[15px] font-semibold leading-tight">
            AI MASTERCLASS 2.0
          </h1>
          <p className="truncate text-[12px]" style={{ color: "var(--wa-muted)" }}>
            Really Maktoob · online
          </p>
        </div>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-3 py-1.5 text-[12px] font-semibold text-black"
          style={{ background: "var(--wa-green)" }}
        >
          Help
        </a>
      </header>

      {/* Chat area */}
      <main className="wa-wallpaper flex-1 overflow-y-auto px-3 py-4">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-2.5">
          <div className="mx-auto rounded-md px-3 py-1 text-[11px]" style={{ background: "var(--wa-bubble-in)", color: "var(--wa-muted)" }}>
            Today
          </div>

          <Bubble>
            <p className="font-semibold">AI MASTERCLASS 2.0 — REALLY MAKTOOB</p>
            <p className="mt-1 text-[13px]" style={{ color: "var(--wa-muted)" }}>
              Welcome! Here's what this course covers 👇
            </p>
          </Bubble>

          <Bubble>
            <ul className="space-y-1.5 text-[14px]">
              {POINTS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Bubble>

          {!unlocked ? (
            <Bubble out>
              <p className="text-[14px] font-medium">🔒 This session is password protected.</p>
              <form onSubmit={submit} className="mt-3 flex flex-col gap-2">
                <input
                  type="password"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Enter password"
                  aria-label="Session password"
                  className="w-full rounded-full px-4 py-2.5 text-[14px] outline-none"
                  style={{ background: "var(--wa-panel)", color: "var(--wa-text)" }}
                />
                <button
                  type="submit"
                  className="w-full rounded-full px-4 py-2.5 text-[14px] font-semibold text-black"
                  style={{ background: "var(--wa-green)" }}
                >
                  Unlock class
                </button>
              </form>
              {error && (
                <p className="mt-2 text-[12px]" style={{ color: "#f4a3a3" }}>
                  {error}
                </p>
              )}
            </Bubble>
          ) : (
            <>
              <Bubble>
                <p className="mb-2 text-[14px] font-medium">🎥 Live class</p>
                <div className="overflow-hidden rounded-lg" style={{ background: "#000" }}>
                  <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src="https://www.youtube.com/embed/mWdfpBg0tYk?rel=0&modestbranding=1"
                      title="AI Masterclass 2.0 live session"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>
                <p className="mt-2 text-[12px]" style={{ color: "var(--wa-muted)" }}>
                  Live + recorded access for your session.
                </p>
              </Bubble>
              <Bubble out>
                <p className="text-[14px]">✅ Access unlocked. Enjoy the masterclass!</p>
              </Bubble>
            </>
          )}

          <Bubble>
            <p className="text-[14px]">Need help? Tap the button below to chat with us.</p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-black"
              style={{ background: "var(--wa-green)" }}
            >
              💬 Help session on WhatsApp
            </a>
            <p className="mt-2 text-[12px]" style={{ color: "var(--wa-muted)" }}>
              +91 99454 85104
            </p>
          </Bubble>
        </div>
      </main>

      <footer
        className="shrink-0 px-4 py-3 text-center text-[11px]"
        style={{ background: "var(--wa-panel)", color: "var(--wa-muted)" }}
      >
        Really Maktoob · AI Masterclass 2.0
      </footer>
    </div>
  );
}

function Bubble({ children, out }: { children: React.ReactNode; out?: boolean }) {
  return (
    <div className={out ? "flex justify-end" : "flex justify-start"}>
      <div
        className="wa-bubble max-w-[88%] rounded-xl px-3.5 py-2.5 shadow-md"
        style={{
          background: out ? "var(--wa-bubble-out)" : "var(--wa-bubble-in)",
          borderTopRightRadius: out ? 4 : undefined,
          borderTopLeftRadius: out ? undefined : 4,
        }}
      >
        {children}
      </div>
    </div>
  );
}
