import { ChevronRight } from "lucide-react";
import Panel, { PanelTitle } from "@/components/ui/Panel";
import { usePlan } from "@/context/PlanContext";
import { muted } from "@/lib/kinds";

export default function UpcomingPanel({ onPick }) {
  const { cur, next, items } = usePlan();
  const hero = cur || next;
  const heroN = hero ? items.indexOf(hero) + 1 : 0;
  const upcoming = hero ? items.slice(heroN, heroN + 5) : [];
  return (
    <Panel>
      <PanelTitle>Coming up</PanelTitle>
      {upcoming.length === 0 && <p className={muted}>Nothing left in the plan.</p>}
      <ul className="grid grid-cols-1 gap-1">
        {upcoming.map((it, i) => (
          <li key={it.id} onClick={() => onPick(heroN + i + 1)} className="flex cursor-pointer items-center gap-3 rounded-[9px] px-2.5 py-[9px] text-mut hover:bg-card2 hover:text-ink">
            <span className="min-w-[34px] rounded-md bg-soft py-[3px] text-center text-xs font-bold text-acc">{heroN + i + 1}</span>
            <span className="flex-1 truncate text-sm text-ink">{it.short}</span>
            <ChevronRight size={16} />
          </li>
        ))}
      </ul>
    </Panel>
  );
}
