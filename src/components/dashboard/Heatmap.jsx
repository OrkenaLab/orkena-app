import Panel, { PanelTitle } from "@/components/ui/Panel";
import { usePlan } from "@/context/PlanContext";
import { cn } from "@/lib/utils";

const sq = "inline-block aspect-square rounded";
const off = "bg-[#2a2019]";

export default function Heatmap({ onPick }) {
  const { items, total, isDone, todayN } = usePlan();
  return (
    <Panel data-tour="glance">
      <div className="flex items-center justify-between mobile:flex-col mobile:items-start">
        <PanelTitle>All {total} days at a glance</PanelTitle>
        <div className="flex gap-3.5 text-[12.5px] whitespace-nowrap text-mut mobile:-mt-1.5">
          <span className="flex items-center gap-1.5"><i className={cn(sq, off, "w-[11px]")} />To do</span>
          <span className="flex items-center gap-1.5"><i className={cn(sq, "w-[11px] bg-acc")} />Done</span>
          <span className="flex items-center gap-1.5"><i className={cn(sq, off, "w-[11px] outline-2 outline-ink")} />Today</span>
        </div>
      </div>
      <div className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(16px,1fr))] gap-[5px]">
        {items.map((it, i) => (
          <button key={it.id} title={`Day ${i + 1}: ${it.title}`} aria-label={`Day ${i + 1}`} onClick={() => onPick(i + 1)}
            className={cn(sq, "w-full border-0 p-0", isDone(it) ? "bg-acc" : off, i + 1 === todayN ? "outline-2 outline-offset-1 outline-ink" : "hover:outline-2 hover:outline-[#6b5340]")} />
        ))}
      </div>
    </Panel>
  );
}
