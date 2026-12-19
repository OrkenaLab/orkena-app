import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import Kind from "@/components/ui/Kind";
import Watch from "@/components/ui/Watch";
import VideoList from "@/components/ui/VideoList";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import { usePlan } from "@/context/PlanContext";
import { eyebrow, muted } from "@/lib/kinds";

export default function DayDetail({ sel, onSelect }) {
  const { items, total, minSel, dateOf, isDone, toggle } = usePlan();
  const it = items[sel - 1];
  if (!it) return null;
  return (
    <Panel data-tour="detail" className="sticky top-5 tablet:static">
      <div className={eyebrow}>Day {sel} · {dateOf(sel).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short", year: "numeric" })}</div>
      <h2 className="mb-3 text-[21px] mobile:text-[18px] leading-tight font-bold tracking-[-.02em]">{it.title}</h2>
      <div className="mb-[18px] flex flex-wrap items-center gap-2.5"><Kind it={it} /></div>
      <p className={muted}>{it.sub}</p>
      <VideoList it={it} />
      <div className="flex flex-wrap items-center gap-2.5">
        <Watch it={it} />
        <Button variant={isDone(it) ? "done" : "ghost"} onClick={() => toggle(it.id)}>
          <Check size={16} strokeWidth={2.5} />{isDone(it) ? "Completed" : "Mark complete"}
        </Button>
      </div>
      {!it.exact && <p className="mt-3.5 text-[13px] text-mut">This opens a YouTube search for the lecture. Load your playlist in Setup to get exact video links.</p>}
      <div className="mt-5 flex justify-between border-t border-line pt-4">
        <Button variant="icon" disabled={sel <= minSel} onClick={() => onSelect(sel - 1)}><ChevronLeft size={16} />Prev</Button>
        <Button variant="icon" disabled={sel >= total} onClick={() => onSelect(sel + 1)}>Next<ChevronRight size={16} /></Button>
      </div>
    </Panel>
  );
}
