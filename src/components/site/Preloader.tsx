import { useEffect, useRef, useState } from "react";
import logoAsset from "@/assets/abdi-xcode-badge.png.asset.json";
import nightLogoAsset from "@/assets/abdi-xcode-badge-night.png.asset.json";
import revealNight from "@/assets/abdi-xcode-reveal-night.mp4.asset.json";
import revealDay from "@/assets/abdi-xcode-reveal-day.mp4.asset.json";
import { useTheme } from "@/lib/theme";

export function Preloader() {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";
  const activeLogo = isDark ? nightLogoAsset : logoAsset;
  const revealVideo = isDark ? revealNight : revealDay;

  const videoRef = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Cinematic reveal: hide when the video finishes (or on tap to skip).
  useEffect(() => {
    if (videoFailed) return;
    const v = videoRef.current;
    if (!v) return;

    const finish = () => setDone(true);
    v.addEventListener("ended", finish);
    // Safety cap: never trap the visitor behind the intro.
    const cap = setTimeout(finish, 9500);
    return () => {
      v.removeEventListener("ended", finish);
      clearTimeout(cap);
    };
  }, [videoFailed]);

  // Static logo fallback timing (reduced-motion or video error).
  useEffect(() => {
    if (!videoFailed) return;
    const t1 = setTimeout(() => setDone(true), 2200);
    const t2 = setTimeout(() => setHidden(true), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [videoFailed]);

  // Fade-out window: remove from DOM once the fade completes.
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setHidden(true), 900);
    return () => clearTimeout(t);
  }, [done]);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  if (hidden) return null;

  const showVideo = !videoFailed;

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden="true"
      onClick={() => setDone(true)}
      role="presentation"
    >
      {showVideo ? (
        <video
          ref={videoRef}
          key={revealVideo.url}
          src={revealVideo.url}
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          onEnded={() => setDone(true)}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 preloader-scan" />
          <div className="absolute w-[520px] h-[520px] max-w-[90vw] max-h-[90vw] rounded-full bg-primary/10 blur-3xl animate-pulse" />
          <div className="relative flex flex-col items-center gap-8">
            <div className="relative w-40 h-40 sm:w-56 sm:h-56 rounded-2xl overflow-hidden logo-reveal">
              <img
                src={activeLogo?.url || "/assets/brand/abdi-xcode-badge.png"}
                alt="ABDI X CODE logo"
                className="w-full h-full object-contain"
                width={224}
                height={224}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes("/assets/brand/abdi-xcode-badge.png")) {
                    target.src = "/assets/brand/abdi-xcode-badge.png";
                  }
                }}
              />
              <span className="absolute inset-0 logo-sheen" />
            </div>

            <div className="text-[0.65rem] uppercase tracking-[0.5em] text-primary/80 animate-fade-in">
              Syed Abdullah
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-[0.2em] uppercase text-gradient-gold animate-fade-in">
              ABDI X CODE
            </div>

            <div className="w-48 h-px bg-border overflow-hidden rounded-full">
              <span className="block h-full w-full bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent loader-bar" />
            </div>
          </div>
        </>
      )}

      {/* Skip affordance */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setDone(true);
        }}
        className="absolute bottom-5 right-5 z-10 px-3 py-1.5 mono-label text-muted-foreground/70 hover:text-primary border border-transparent hover:border-border/60 transition"
        aria-label="Skip intro"
      >
        Skip →
      </button>
    </div>
  );
}
