import Select from "@/components/ui/Select";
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
      <Select className="hidden small:block" label={label} options={options} value={value} onChange={onChange} />
    </>
  );
}
