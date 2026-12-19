import { cn } from "@/lib/utils";

export default function Segmented({ options, value, onChange, size = "md", ...props }) {
  return (
    <div className="inline-flex max-w-full rounded-[10px] border border-line bg-card p-[3px] mobile:flex" {...props}>
      {options.map(([k, label]) => (
        <button key={k} onClick={() => onChange(k)}
          className={cn("rounded-[7px] border-0 text-sm font-semibold whitespace-nowrap mobile:flex-1 mobile:px-1 mobile:text-[13px]", size === "lg" ? "px-[18px] py-2" : "px-4 py-[7px]", value === k ? "bg-soft text-acc" : "bg-transparent text-mut")}>
          {label}
        </button>
      ))}
    </div>
  );
}
