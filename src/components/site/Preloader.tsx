import { useEffect, useState } from "react";
import { useStudio } from "@/lib/studio";

// The lamp: once per visit, pull the cord or wait and it opens itself
export function Preloader() {
  const { lamp } = useStudio();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("abdi-intro")) return;
      sessionStorage.setItem("abdi-intro", "1");
    } catch {
      return;
    }
    setShow(true);
    const t = setTimeout(() => setShow(false), 4500);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <button type="button" onClick={() => setShow(false)} aria-label="Switch on" style={{ position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 100, background: "#0b0603", color: "#fff0ea", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span style={{ width: 2, height: "30vh", background: "#8a776a" }} />
      <span style={{ width: 24, height: 36, borderRadius: 12, background: "#ff5a1f", boxShadow: "0 0 40px #ff5a1f" }} />
      <span style={{ marginTop: 28, fontSize: 22 }}>{lamp}</span>
    </button>
  );
}
