import { useEffect, useState } from "react";
import { useStudio } from "@/lib/studio";
import { Cord, note } from "./Cord";
import "./effects.css";

let played = false;

// Plays on every fresh load. Pulling the cord floods the page with light.
export function Preloader() {
  const { lamp } = useStudio();
  const [state, setState] = useState<"off" | "lit" | "gone">("off");
  const pull = () => {
    played = true;
    setState("lit");
    note(523, 0.9);
    setTimeout(() => setState("gone"), 1200);
  };
  useEffect(() => {
    if (played) return setState("gone");
    const t = setTimeout(() => { played = true; setState("lit"); setTimeout(() => setState("gone"), 1200); }, 9000);
    return () => clearTimeout(t);
  }, []);
  if (state === "gone") return null;
  return (
    <div className={`intro ${state}`}>
      <Cord onPull={pull} height="32vh" />
      <p>{lamp}</p>
    </div>
  );
}
