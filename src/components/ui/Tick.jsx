import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Tick({ on, onClick, label, className }) {
  return (
    <button onClick={onClick} aria-label={label} aria-pressed={on}
      className={cn("grid size-6 flex-none place-items-center rounded-full border-2 p-0 transition hover:border-acc mobile:size-7",
        on ? "animate-pop border-acc bg-acc text-[#1a120b]" : "border-[#5a4636] bg-transparent text-transparent", className)}>
      <Check size={14} strokeWidth={3} />
    </button>
  );
}
