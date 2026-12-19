import Tick from "@/components/ui/Tick";
import Kind from "@/components/ui/Kind";
import Watch from "@/components/ui/Watch";
import { usePlan } from "@/context/PlanContext";
import { cn } from "@/lib/utils";

export default function DayRow({ it, n }) {
  const { isDone, toggle, dateOf, todayN } = usePlan();
  const done = isDone(it);
  return (
    <div id={`day-${n}`}
      className={cn("mb-1.5 flex items-center gap-3.5 rounded-[11px] border bg-card px-3.5 py-3",
        n === todayN ? "border-acc shadow-[0_0_0_3px_rgba(255,138,31,.12)]" : "border-line hover:border-[#4a382a]", done && "opacity-75")}>
      <Tick on={done} onClick={() => toggle(it.id)} label={`Day ${n} complete`} />
      <span className="min-w-[30px] text-xs font-bold text-mut tabular-nums">{n}</span>
      <div className="min-w-0 flex-1">
        <div className={cn("text-[14.5px] mobile:text-sm font-semibold", done && "text-mut line-through decoration-[#5a4636]")}>{it.title}</div>
        <div className="mt-0.5 text-[12.5px] text-mut">{dateOf(n).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })} · {it.sub}</div>
      </div>
      <Kind it={it} className="mobile:hidden" />
      <Watch it={it} small />
    </div>
  );
}
