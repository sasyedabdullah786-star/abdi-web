import { useRef } from "react";

let audio: AudioContext | undefined;
export function note(freq: number, long = 0.5, wave: OscillatorType = "sine") {
  try {
    audio ??= new AudioContext();
    audio.resume();
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = wave;
    o.frequency.value = freq;
    // Sharp waves sound louder, so they play quieter
    g.gain.setValueAtTime(wave === "sine" || wave === "triangle" ? 0.12 : 0.045, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + long);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + long);
  } catch {
    /* sound is optional */
  }
}

// Drag the cord down (or tap it). It springs back with a bounce.
export function Cord({ onPull, height = 110 }: { onPull: () => void; height?: number | string }) {
  const start = useRef<number | null>(null);
  const move = (el: HTMLElement, y: number, spring: boolean) => {
    el.style.transition = spring ? "transform .7s cubic-bezier(.2,2.6,.4,1)" : "none";
    el.style.transform = `translateY(${y}px)`;
  };
  return (
    <button
      type="button"
      className="cord"
      aria-label="Pull the cord"
      onPointerDown={(e) => { start.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (start.current !== null) move(e.currentTarget, Math.max(0, Math.min(70, e.clientY - start.current)), false); }}
      onPointerUp={(e) => { start.current = null; move(e.currentTarget, 0, true); }}
      onPointerCancel={(e) => { start.current = null; move(e.currentTarget, 0, true); }}
      onClick={() => { note(1200, 0.08); onPull(); }}
    >
      <span style={{ height }} />
      <i />
    </button>
  );
}
