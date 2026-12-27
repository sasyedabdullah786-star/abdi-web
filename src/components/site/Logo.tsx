// Brackets follow the text colour, so they switch with day and night on their own
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="100 40 800 420" width={size} height={size * 0.525} aria-hidden="true">
      <path fill="currentColor" d="M110 250L260 90H348L198 250L348 410H260ZM890 250L740 90H652L802 250L652 410H740Z" />
      <path fill="#ff5a1f" d="M390.5 450L525.5 50H609.5L474.5 450Z" />
    </svg>
  );
}
