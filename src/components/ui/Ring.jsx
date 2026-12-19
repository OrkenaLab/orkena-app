export default function Ring({ pct }) {
  const r = 54, c = 2 * Math.PI * r;
  return (
    <div className="relative size-[132px]">
      <svg viewBox="0 0 128 128" width="132" height="132">
        <defs>
          <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6a00" /><stop offset="1" stopColor="#ffc16b" /></linearGradient>
        </defs>
        <circle cx="64" cy="64" r={r} fill="none" stroke="#2c2119" strokeWidth="12" />
        <circle cx="64" cy="64" r={r} fill="none" stroke="url(#rg)" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 64 64)" style={{ transition: "stroke-dashoffset .6s" }} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center"><b className="text-[28px] leading-none">{pct}%</b><span className="text-xs text-mut">complete</span></div>
    </div>
  );
}
