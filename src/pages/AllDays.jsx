import { useSearchParams } from "react-router-dom";
import { Crosshair } from "lucide-react";
import DayRow from "@/components/days/DayRow";
import Segmented from "@/components/ui/Segmented";
import Button from "@/components/ui/Button";
import Bar from "@/components/ui/Bar";
import Panel from "@/components/ui/Panel";
import { usePlan } from "@/context/PlanContext";
import { fmt } from "@/lib/utils";

const FILTERS = [["all", "All"], ["today", "Today"], ["todo", "To do"], ["done", "Done"]];

// The filter lives in the URL (/all-days?filter=todo).
export default function AllDays() {
  const { items, total, todayN, startD, isDone, dateOf } = usePlan();
  const [params, setParams] = useSearchParams();
  const filter = FILTERS.some(([k]) => k === params.get("filter")) ? params.get("filter") : "all";
  const setFilter = (f) => setParams(f === "all" ? {} : { filter: f }, { replace: true });
  const inPlan = todayN >= 1 && todayN <= total;

  const keep = (it, n) => filter === "all" || (filter === "today" ? n === todayN : filter === "done" ? isDone(it) : !isDone(it));

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 mobile:flex-col mobile:items-stretch mobile:gap-3" data-tour="filters">
        <Segmented roomy options={FILTERS} value={filter} onChange={setFilter} />
        {inPlan && (
          <Button className="mobile:w-full mobile:justify-center" onClick={() => { setFilter("all"); setTimeout(() => document.getElementById(`day-${todayN}`)?.scrollIntoView({ block: "center", behavior: "smooth" }), 60); }}>
            <Crosshair size={16} />Jump to today
          </Button>
        )}
      </div>
      {filter === "today" && !inPlan && (
        <Panel><p className="text-sm text-mut">{todayN < 1 ? `Nothing scheduled yet. Your plan starts on ${fmt(startD)}.` : "Your plan has ended. Nothing is scheduled for today."}</p></Panel>
      )}
      <div>
        {Array.from({ length: Math.ceil(total / 7) }).map((_, w) => {
          const slice = items.slice(w * 7, w * 7 + 7);
          const wd = slice.filter(isDone).length;
          const rows = slice.map((it, j) => ({ it, n: w * 7 + j + 1 })).filter(({ it, n }) => keep(it, n));
          if (!rows.length) return null;
          return (
            <section key={w} className="mb-[18px]" data-tour={w === 0 ? "rows" : undefined}>
              <div className="mb-1.5 flex items-center gap-2.5 px-1 text-sm">
                <span className="font-bold">Week {w + 1}</span><em className="text-[13px] text-mut not-italic">from {fmt(dateOf(w * 7 + 1))}</em>
                <Bar className="ml-auto h-[5px] max-w-[160px] flex-1" pct={(wd / slice.length) * 100} />
                <b className="text-[13px] font-semibold text-mut">{wd}/{slice.length}</b>
              </div>
              {rows.map(({ it, n }) => <DayRow key={it.id} it={it} n={n} />)}
            </section>
          );
        })}
      </div>
    </>
  );
}
