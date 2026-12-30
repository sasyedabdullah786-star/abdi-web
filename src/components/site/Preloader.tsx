import { useEffect, useState } from "react";
import revealNight from "@/assets/abdi-xcode-reveal-mobile-night.mp4.asset.json";
import revealDay from "@/assets/abdi-xcode-reveal-mobile-day.mp4.asset.json";
import { useStudio } from "@/lib/studio";
import { useSiteContent } from "@/lib/site-content";
import { useTheme } from "@/lib/theme";
import { Cord, note } from "./Cord";
import "./effects.css";

let played = false;

// Lamp first, then the intro video, then light opens onto the site
export function Preloader() {
  const { lamp } = useStudio();
  const content = useSiteContent();
  const { resolved } = useTheme();
  const [state, setState] = useState<"off" | "video" | "lit" | "gone">("off");
  const [waited, setWaited] = useState(false);
  const dark = resolved === "dark";
  const media = content.brand_media;
  const src: string = (dark && media?.intro_video_night) || media?.intro_video || (dark ? revealNight.url : revealDay.url);
  const ready = waited || Object.keys(content).length > 0;

  useEffect(() => {
    if (played || matchMedia("(prefers-reduced-motion: reduce)").matches) return setState("gone");
    const t = setTimeout(() => setState((s) => (s === "off" ? "video" : s)), 9000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (state === "video") {
      played = true;
      const wait = setTimeout(() => setWaited(true), 1500);
      const cap = setTimeout(() => setState("lit"), 9000);
      return () => { clearTimeout(wait); clearTimeout(cap); };
    }
    if (state === "lit") {
      const t = setTimeout(() => setState("gone"), 1200);
      return () => clearTimeout(t);
    }
  }, [state]);

  if (state === "gone") return null;
  return (
    <div className={state === "lit" ? "intro lit" : "intro"} style={state === "video" ? { background: dark ? "#1a0e09" : "#ffefe9", justifyContent: "center" } : undefined}>
      {state === "off" && (
        <>
          <Cord onPull={() => { note(523, 0.9); setState("video"); }} height="32vh" />
          <p>{lamp}</p>
        </>
      )}
      {state === "video" && ready && (
        <>
          <video key={src} src={src} autoPlay muted playsInline onEnded={() => setState("lit")} onError={() => setState("lit")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          <button type="button" onClick={() => setState("lit")} style={{ position: "absolute", right: 20, bottom: 24, minHeight: 44, padding: "0 18px", borderRadius: 99, background: "rgb(0 0 0 / .6)", color: "#fff" }}>
            Skip
          </button>
        </>
      )}
    </div>
  );
}
