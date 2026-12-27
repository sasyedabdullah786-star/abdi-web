import { Logo } from "./Logo";

export function Logo3D() {
  return (
    <div className="logo3d" aria-hidden="true">
      <div className="logo3d-body">
        {Array.from({ length: 12 }, (_, i) => 11 - i).map((depth) => (
          <svg key={depth} className={depth ? "side" : undefined} width={220} height={116} style={{ transform: `translateZ(${-depth * 3}px)` }}>
            <Logo size={220} />
          </svg>
        ))}
      </div>
    </div>
  );
}
