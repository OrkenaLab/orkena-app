import { useState, useRef, useEffect } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { iso, parseISO, cn } from "@/lib/utils";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const same = (a, b) => iso(a) === iso(b);

export default function DatePicker({ value, onChange }) {
  const sel = parseISO(value);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(new Date(sel.getFullYear(), sel.getMonth(), 1));
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const down = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === "Escape") setOpen(false); };
    // Bring the whole popup on screen (clear of the phone tab bar) when it opens.
    ref.current?.querySelector("[role=dialog]")?.scrollIntoView({ block: "nearest", behavior: "auto" });
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const toggle = () => { if (!open) setView(new Date(sel.getFullYear(), sel.getMonth(), 1)); setOpen(!open); };
  const startOfToday = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  const isPast = (d) => d < startOfToday;
  const pick = (d) => { if (isPast(d)) return; onChange(iso(d)); setOpen(false); };
  const shift = (n) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1));

  const today = new Date();
  const lead = view.getDay();
  const cells = Array.from({ length: 42 }, (_, i) => new Date(view.getFullYear(), view.getMonth(), 1 - lead + i));
  const dayFromToday = (n) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);
  const nextMon = dayFromToday(((8 - today.getDay()) % 7) || 7);
  const presets = [["Today", dayFromToday(0)], ["Tomorrow", dayFromToday(1)], ["Next Monday", nextMon]];

  const glassBtn = "border border-white/15 bg-white/6 text-ink hover:border-acc/60 hover:bg-acc/25";
  return (
    <div className="relative inline-block mobile:block" ref={ref}>
      <button type="button" onClick={toggle} aria-haspopup="dialog" aria-expanded={open}
        className="flex min-w-[300px] items-center gap-3 rounded-xl border border-white/12 bg-linear-to-br from-acc/15 to-white/5 px-4 py-[13px] text-[15px] font-semibold text-ink backdrop-blur-[10px] hover:border-acc/60 mobile:w-full mobile:min-w-0">
        <CalendarDays size={18} className="text-acc" />
        <span className="flex-1 text-left">{sel.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}</span>
        <ChevronDown size={16} className="text-mut" />
      </button>

      {open && (
        <div role="dialog" aria-label="Choose start date"
          className="absolute top-[calc(100%+10px)] left-0 z-60 w-[372px] max-w-[calc(100vw-32px)] animate-dpin scroll-mb-24 rounded-[20px] mobile:w-full mobile:max-w-[420px] border border-white/15 bg-linear-to-br from-acc/20 via-[rgba(48,34,25,.62)_45%] to-[rgba(28,21,17,.7)] p-5 mobile:p-3.5 shadow-[0_24px_70px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.14)] backdrop-blur-xl backdrop-saturate-[170%]">
          <div className="mb-4 flex items-center justify-between">
            <button type="button" onClick={() => shift(-1)} aria-label="Previous month" className={cn("grid size-[38px] place-items-center rounded-[10px]", glassBtn)}><ChevronLeft size={18} /></button>
            <b className="text-[17px] tracking-[-.01em]">{view.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</b>
            <button type="button" onClick={() => shift(1)} aria-label="Next month" className={cn("grid size-[38px] place-items-center rounded-[10px]", glassBtn)}><ChevronRight size={18} /></button>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {DOW.map((d) => <span key={d} className="pt-1 pb-2 text-center text-xs font-semibold text-mut">{d}</span>)}
            {cells.map((d) => {
              const past = isPast(d), out = d.getMonth() !== view.getMonth(), on = same(d, sel);
              return (
                <button type="button" key={iso(d)} onClick={() => pick(d)} disabled={past} title={past ? "Past dates can't be selected" : undefined}
                  className={cn("aspect-square rounded-xl border text-[15px] font-medium",
                    on ? "border-transparent bg-linear-to-br from-[#ff7a10] to-[#ffa94d] font-extrabold text-[#1a120b] shadow-[0_6px_18px_rgba(255,106,0,.4)]"
                       : same(d, today) ? "border-white/35 bg-transparent" : "border-transparent bg-transparent",
                    !on && !past && "hover:bg-white/10",
                    past ? "cursor-not-allowed text-mut/35" : out ? "text-mut/40" : !on && "text-ink")}>
                  {past && !out && !on ? <span className="text-[17px] opacity-75" role="img" aria-label="past date">😢</span> : d.getDate()}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex gap-2 border-t border-white/12 pt-4">
            {presets.map(([l, d]) => <button type="button" key={l} onClick={() => pick(d)} className={cn("flex-1 rounded-[10px] px-1.5 py-[9px] text-[13px] font-semibold", glassBtn)}>{l}</button>)}
          </div>
        </div>
      )}
    </div>
  );
}
