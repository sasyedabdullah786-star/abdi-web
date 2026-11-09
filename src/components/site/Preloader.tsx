import { useEffect, useRef, useState } from "react";
import logoAsset from "@/assets/abdi-xcode-badge.png.asset.json";
import nightLogoAsset from "@/assets/abdi-xcode-badge-night.png.asset.json";
import revealNight from "@/assets/abdi-xcode-reveal-night.mp4.asset.json";
import revealDay from "@/assets/abdi-xcode-reveal-day.mp4.asset.json";
import revealMobileNight from "@/assets/abdi-xcode-reveal-mobile-night.mp4.asset.json";
import revealMobileDay from "@/assets/abdi-xcode-reveal-mobile-day.mp4.asset.json";
import { useTheme } from "@/lib/theme";

export function Preloader() {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";
  const [portrait, setPortrait] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait), (max-width: 767px)");
    setPortrait(mq.matches);
  }, []);
  const revealVideo = portrait
    ? isDark
      ? revealMobileNight
      : revealMobileDay
    : isDark
      ? revealNight
      : revealDay;

  const videoRef = useRef<HTMLVideoElement>(null);
  // `ready` activates the cinematic video layer (client-only, motion allowed).
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Activate the video after mount so the theme (already applied pre-paint
  // by the head script) picks the right reveal — no theme flash.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setReady(true);
  }, []);

  // Video lifecycle: hide the intro when the reveal ends. Safety cap so the
  // visitor is never trapped behind the intro.
  useEffect(() => {
    if (!ready) return;
    const v = videoRef.current;
    if (!v) return;
    const finish = () => setDone(true);
    v.addEventListener("ended", finish);
    const cap = setTimeout(finish, 9500);
    return () => {
      v.removeEventListener("ended", finish);
      clearTimeout(cap);
    };
  }, [ready]);

  // Static branded fallback timing (SSR, reduced motion, or video error).
  useEffect(() => {
    if (ready) return;
    const t1 = setTimeout(() => setDone(true), 2200);
    const t2 = setTimeout(() => setHidden(true), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [ready]);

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

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden="true"
      onClick={() => setDone(true)}
      role="presentation"
    >
      {/* Static branded layer — renders on the server, correct logo via CSS */}
      <div
        className={`absolute inset-0 grid place-items-center transition-opacity duration-700 ${
          playing ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 preloader-scan" />
        <div className="absolute w-[520px] h-[520px] max-w-[90vw] max-h-[90vw] rounded-full bg-primary/10 blur-3xl animate-pulse" />

        <div className="relative flex flex-col items-center gap-8">
          <div className="relative w-40 h-40 sm:w-56 sm:h-56 rounded-2xl overflow-hidden logo-reveal">
            <img
              src={logoAsset?.url || "/assets/brand/abdi-xcode-badge.png"}
              alt="ABDI X CODE logo"
              className="w-full h-full object-contain dark:hidden"
              width={224}
              height={224}
            />
            <img
              src={nightLogoAsset?.url || "/assets/brand/abdi-xcode-badge.png"}
              alt=""
              className="hidden dark:block w-full h-full object-contain"
              width={224}
              height={224}
              aria-hidden="true"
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
      </div>

      {/* Cinematic reveal video layer */}
      {ready && (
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
          onPlaying={() => setPlaying(true)}
          onEnded={() => setDone(true)}
          onError={() => {
            setReady(false);
            setPlaying(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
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
