import { useEffect, useState } from "react";
import revealMobileNight from "@/assets/abdi-xcode-reveal-mobile-night.mp4.asset.json";
import revealMobileDay from "@/assets/abdi-xcode-reveal-mobile-day.mp4.asset.json";
import { useSiteContent } from "@/lib/site-content";
import { useTheme } from "@/lib/theme";

export function Preloader() {
  const { resolved } = useTheme();
  const content = useSiteContent();
  const [show, setShow] = useState(false);
  const [waited, setWaited] = useState(false);

  // Once per visit, and never for people who ask for less motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("abdi-intro")) return;
      sessionStorage.setItem("abdi-intro", "1");
    } catch {
      return;
    }
    setShow(true);
    const wait = setTimeout(() => setWaited(true), 1500);
    const cap = setTimeout(() => setShow(false), 6500);
    return () => {
      clearTimeout(wait);
      clearTimeout(cap);
    };
  }, []);

  if (!show) return null;
  const dark = resolved === "dark";
  const media = content.brand_media;
  const custom: string | undefined = (dark && media?.intro_video_night) || media?.intro_video;
  const loaded = waited || Object.keys(content).length > 0;
  const src = custom || (dark ? revealMobileNight.url : revealMobileDay.url);

  return (
    <div className="fixed inset-0 z-[100] bg-background">
      {loaded && (
        <video key={src} src={src} autoPlay muted playsInline onEnded={() => setShow(false)} onError={() => setShow(false)} className="h-full w-full object-contain" />
      )}
      <button type="button" onClick={() => setShow(false)} className="absolute bottom-6 right-6 min-h-11 px-4 rounded-full bg-black/60 text-white text-sm">
        Skip intro
      </button>
    </div>
  );
}
