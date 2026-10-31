import { useEffect, useState } from "react";
import logoAsset from "@/assets/abdi-xcode-badge.png.asset.json";
import nightLogoAsset from "@/assets/abdi-xcode-badge-night.png.asset.json";
import { useTheme } from "@/lib/theme";

export function Preloader() {
  const { resolved } = useTheme();
  const activeLogo = resolved === "dark" ? nightLogoAsset : logoAsset;
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 2200);
    const t2 = setTimeout(() => setHidden(true), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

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
    >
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
    </div>
  );
}
