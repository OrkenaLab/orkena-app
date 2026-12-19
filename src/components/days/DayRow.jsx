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
      className={cn("mb-1.5 flex items-center gap-3.5 rounded-[11px] border bg-card px-3.5 py-3 mobile:mb-2.5 mobile:grid mobile:grid-cols-[1fr_auto] mobile:gap-x-3 mobile:gap-y-2.5 mobile:p-4",
        n === todayN ? "border-acc shadow-[0_0_0_3px_rgba(255,138,31,.12)]" : "border-line hover:border-[#4a382a]", done && "opacity-75")}>
      {/* Phones stack as: day number + tag with the tick in the top-right corner, then the title, then a full-width watch button. */}
      <Tick on={done} onClick={() => toggle(it.id)} label={`Day ${n} complete`} className="mobile:col-start-2 mobile:row-start-1 mobile:justify-self-end" />
      <div className="flex items-center gap-2 mobile:col-start-1 mobile:row-start-1">
        <span className="min-w-[30px] text-xs font-bold text-mut tabular-nums mobile:min-w-0 mobile:text-[13px] mobile:text-acc"><span className="hidden mobile:inline">Day </span>{n}</span>
        <Kind it={it} className="hidden mobile:inline-block" />
      </div>
      <div className="min-w-0 flex-1 mobile:col-span-2 mobile:row-start-2">
        <div className={cn("text-[14.5px] mobile:text-[15px] mobile:leading-snug font-semibold", done && "text-mut line-through decoration-[#5a4636]")}>{it.title}</div>
        <div className="mt-0.5 text-[12.5px] text-mut mobile:mt-1">{dateOf(n).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })} · {it.sub}</div>
      </div>
      <Kind it={it} className="mobile:hidden" />
      <Watch it={it} small stack className="mobile:col-span-2 mobile:row-start-3" />
    </div>
  );
}
