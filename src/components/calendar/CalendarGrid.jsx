import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import Panel, { PanelTitle } from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import { Dot } from "@/components/ui/Kind";
import { usePlan } from "@/context/PlanContext";
import { dayDiff, cn } from "@/lib/utils";
import { KIND } from "@/lib/kinds";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const cellBase = "flex min-h-[84px] flex-col gap-1 overflow-hidden rounded-[9px] border border-l-[3px] px-2 py-[7px] text-left mobile:min-h-[60px]";

function Num({ n, today, done }) {
  return (
    <span className="flex items-center justify-between text-xs font-bold">
      <span className={done ? "text-ok" : ""}>{n}</span>
      <span className="flex items-center gap-1.5">
        {today && <i className="size-1.5 rounded-full bg-acc" />}
        {done && <Check size={12} strokeWidth={3} className="text-ok" />}
      </span>
    </span>
  );
}

export default function CalendarGrid({ sel, onSelect, mOff, setMOff }) {
  const { items, total, startD, lastDate, todayN, isDone, monthsFromStart } = usePlan();
  const base = new Date(startD.getFullYear(), startD.getMonth() + mOff, 1);
  const daysIn = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const blanks = base.getDay();
  const lastOff = monthsFromStart(lastDate);

  return (
    <Panel data-tour="calendar">
      <div className="mb-3.5 flex items-center justify-between">
        <Button variant="icon" disabled={mOff <= 0} onClick={() => setMOff(mOff - 1)} aria-label="Previous month"><ChevronLeft size={18} /></Button>
        <PanelTitle large flush>{base.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</PanelTitle>
        <Button variant="icon" disabled={mOff >= lastOff} onClick={() => setMOff(mOff + 1)} aria-label="Next month"><ChevronRight size={18} /></Button>
      </div>
      <div className="grid grid-cols-7 gap-[5px]">
        {DOW.map((d) => <div key={d} className="pt-1 pb-1.5 text-center text-xs font-semibold text-mut">{d}</div>)}
        {Array.from({ length: blanks }).map((_, i) => <div key={"b" + i} />)}
        {Array.from({ length: daysIn }).map((_, i) => {
          const d = new Date(base.getFullYear(), base.getMonth(), i + 1);
          const n = dayDiff(d, startD) + 1;
          const it = n >= 1 && n <= total ? items[n - 1] : null;
          if (!it) return <div key={i} className={cn(cellBase, "border-transparent text-xs font-bold opacity-30")}>{i + 1}</div>;
          const done = isDone(it);
          if (n < todayN) return (
            <div key={i} title="Past days can't be selected" aria-disabled="true"
              className={cn(cellBase, "cursor-not-allowed justify-between border-transparent border-l-line bg-white/2 opacity-70")}>
              <Num n={i + 1} done={done} />
              {!done && <span className="text-[22px] leading-none" role="img" aria-label="missed day">😢</span>}
            </div>
          );
          return (
            <button key={i} onClick={() => onSelect(n)}
              className={cn(cellBase, sel === n ? "border-acc bg-[#33231a]" : cn("border-transparent", done ? "bg-[#17251c]" : "bg-card2 hover:bg-hover"), KIND[it.kind].edge)}>
              <Num n={i + 1} done={done} today={n === todayN} />
              <span className="line-clamp-2 text-[11.5px] leading-[1.3] text-mut mobile:hidden">{it.short}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex gap-3.5 border-t border-line pt-3.5 text-[12.5px] text-mut">
        <span><Dot kind="video" className="mr-1.5" />Playlist</span><span><Dot kind="gap" className="mr-1.5" />Gap-fill</span><span><Dot kind="rev" className="mr-1.5" />Revision</span>
      </div>
    </Panel>
  );
}
