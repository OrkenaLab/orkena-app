import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Button group. With `selectOnPhone`, phones in portrait get a native dropdown instead (easier to tap, never overflows).
export default function Segmented({ options, value, onChange, size = "md", selectOnPhone, label, ...props }) {
  const group = (
    <div className={cn("inline-flex max-w-full rounded-[10px] border border-line bg-card p-[3px] mobile:flex", selectOnPhone && "small:hidden")} {...props}>
      {options.map(([k, text]) => (
        <button key={k} onClick={() => onChange(k)}
          className={cn("rounded-[7px] border-0 text-sm font-semibold whitespace-nowrap mobile:flex-1 mobile:px-1 mobile:text-[13px]", size === "lg" ? "px-[18px] py-2" : "px-4 py-[7px]", value === k ? "bg-soft text-acc" : "bg-transparent text-mut")}>
          {text}
        </button>
      ))}
    </div>
  );
  if (!selectOnPhone) return group;
  return (
    <>
      {group}
      <div className="relative hidden small:block">
        <select
          aria-label={label}
          value={value}
          onChange={(e) => { const o = options.find(([k]) => String(k) === e.target.value); onChange(o ? o[0] : e.target.value); }}
          className="w-full appearance-none rounded-xl border border-white/12 bg-linear-to-br from-acc/15 to-white/5 py-[13px] pr-10 pl-4 text-[15px] font-semibold text-ink outline-none focus:border-acc/60"
        >
          {options.map(([k, text]) => <option key={k} value={k} className="bg-card text-ink">{text}</option>)}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-mut" />
      </div>
    </>
  );
}
