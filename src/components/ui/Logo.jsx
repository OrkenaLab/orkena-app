// Orkena mark: an open "O" like an orbit, with one satellite (the next milestone).
export function LogoMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Orkena">
      <path d="M50.9 30A19 19 0 1 1 33.99 13.1" fill="none" stroke="#ff8a1f" strokeWidth="8" strokeLinecap="round" />
      <circle cx="45.4" cy="18.6" r="6" fill="#f5ede3" />
    </svg>
  );
}

export default function Logo({ size = 30, text = true }) {
  return (
    <span className="inline-flex items-center gap-[9px]">
      <LogoMark size={size} />
      {text && <span className="font-display text-[22px] leading-none font-bold tracking-[-.045em] text-ink">Orkena</span>}
    </span>
  );
}
