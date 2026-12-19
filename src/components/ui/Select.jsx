import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Glass dropdown that matches the date picker. Options are [value, label] pairs.
export default function Select({ options, value, onChange, label, className }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const ref = useRef(null);
  const idx = Math.max(0, options.findIndex(([k]) => k === value));

  useEffect(() => {
    if (!open) return;
    setHi(idx);
    const down = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("touchstart", down);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("touchstart", down); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (k) => { onChange(k); setOpen(false); };
  const key = (e) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); if (!open) setOpen(true); else setHi((h) => (h + 1) % options.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (!open) setOpen(true); else setHi((h) => (h - 1 + options.length) % options.length); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); choose(options[hi][0]); }
  };

  return (
    <div ref={ref} className={cn("relative", className)} onKeyDown={key}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/12 bg-linear-to-br from-acc/15 to-white/5 px-4 py-[13px] text-[15px] font-semibold text-ink backdrop-blur-[10px] hover:border-acc/60">
        <span>{options[idx][1]}</span>
        <ChevronDown size={16} className={cn("text-mut transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul role="listbox" aria-label={label}
          className="absolute top-[calc(100%+8px)] right-0 left-0 z-60 m-0 animate-dpin list-none overflow-hidden rounded-2xl border border-white/15 bg-linear-to-br from-[#3a2210] via-[#261a12] to-[#1c1511] p-1.5 shadow-[0_24px_70px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.14)] backdrop-blur-xl">
          {options.map(([k, text], i) => (
            <li key={String(k)} role="option" aria-selected={k === value} onMouseEnter={() => setHi(i)} onClick={() => choose(k)}
              className={cn("flex cursor-pointer items-center justify-between rounded-[10px] px-3.5 py-3 text-[15px] font-medium", i === hi ? "bg-white/10" : "", k === value ? "font-bold text-acc" : "text-ink")}>
              {text}{k === value && <Check size={16} strokeWidth={2.5} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
