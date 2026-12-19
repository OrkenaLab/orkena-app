// "How it works" as a winding path of linked circles. Desktop: one SVG ribbon with the circles on it, labels
// alternating above/below. Mobile: a plain vertical list (the winding layout needs width).
const W = 1000, H = 480, R = 52, RING = 16, UP = 200, DOWN = 296;

export default function Lifecycle({ steps }) {
  const pts = steps.map((s, i) => ({ ...s, x: ((i + 0.5) * W) / steps.length, y: i % 2 === 0 ? UP : DOWN, top: i % 2 === 0 }));
  // Smooth S-curve through every circle centre.
  const d = pts.map((p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const q = pts[i - 1], mx = (q.x + p.x) / 2;
    return `C${mx},${q.y} ${mx},${p.y} ${p.x},${p.y}`;
  }).join(" ");

  return (
    <>
      {/* Desktop */}
      <div className="relative mx-auto w-full max-w-[800px] mobile:hidden" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <linearGradient id="lc-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
              <stop offset="0" stopColor="#ff6a00" /><stop offset="1" stopColor="#ffc16b" />
            </linearGradient>
          </defs>
          <path d={d} fill="none" stroke="url(#lc-g)" strokeWidth={RING} strokeLinecap="round" />
          {pts.map((p) => (
            <g key={p.title}>
              <circle cx={p.x} cy={p.y} r={R} fill="url(#lc-g)" />
              <circle cx={p.x} cy={p.y} r={R - RING} fill="#1c1511" />
            </g>
          ))}
        </svg>

        {pts.map((p, i) => {
          const Icon = p.icon;
          const label = (
            <div className="flex w-[25%] flex-col items-center text-center" style={{ position: "absolute", left: `${(p.x / W) * 100}%`, transform: "translateX(-50%)", ...(p.top ? { bottom: `${100 - ((p.y - R - 10) / H) * 100}%` } : { top: `${((p.y + R + 10) / H) * 100}%` }) }}>
              {!p.top && <span className="mb-1.5 h-3.5 border-l-2 border-dotted border-acc/45" />}
              <span className="text-[22px] leading-none font-extrabold text-acc/55">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 text-[15px] font-semibold">{p.title}</h3>
              <p className="mt-1 text-[12.5px] leading-snug text-mut">{p.text}</p>
              {p.top && <span className="mt-1.5 h-3.5 border-l-2 border-dotted border-acc/45" />}
            </div>
          );
          return (
            <div key={p.title}>
              <span className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center text-acc" style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}>
                <Icon size={30} strokeWidth={1.6} />
              </span>
              {label}
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <ol className="hidden mobile:block">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.title} className="relative flex gap-4 pb-8 last:pb-0">
              {i < steps.length - 1 && <span className="absolute top-14 bottom-0 left-[27px] w-1 rounded bg-linear-to-b from-[#ff6a00] to-[#ffc16b]" />}
              <span className="grid size-14 flex-none place-items-center rounded-full border-[6px] border-acc bg-card text-acc"><Icon size={22} strokeWidth={1.75} /></span>
              <div>
                <span className="text-xs font-bold tracking-[.08em] text-acc/70">STEP {String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[17px] font-semibold">{s.title}</h3>
                <p className="mt-0.5 text-[14.5px] mobile:text-sm leading-normal text-mut">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
