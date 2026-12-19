import { Check, PartyPopper } from "lucide-react";
import Kind from "@/components/ui/Kind";
import Watch from "@/components/ui/Watch";
import VideoList from "@/components/ui/VideoList";
import Ring from "@/components/ui/Ring";
import Button from "@/components/ui/Button";
import { usePlan } from "@/context/PlanContext";
import { eyebrow } from "@/lib/kinds";

export default function TodayCard() {
  const { cur, next, todayN, total, isDone, toggle, pct, doneCount } = usePlan();
  const hero = cur || next;
  return (
    <section data-tour="today" className="grid grid-cols-[1fr_auto] items-center gap-6 rounded-[18px] border border-edge bg-[radial-gradient(120%_140%_at_0%_0%,#3a2210_0%,#1c1511_60%)] p-7 mobile:grid-cols-1">
      <div className="mobile:text-center">
        {hero ? (
          <>
            <div className={eyebrow}>
              {cur ? `Day ${todayN} of ${total} · Today` : todayN < 1 ? `Starts in ${1 - todayN} day${todayN === 0 ? "" : "s"} · First up` : "Up next"}
            </div>
            <h2 className="mb-3 text-[26px] mobile:text-[21px] leading-tight font-bold tracking-[-.02em]">{hero.title}</h2>
            <div className="mb-[18px] flex flex-wrap items-center gap-2.5 text-sm text-mut mobile:justify-center"><Kind it={hero} /><span>{hero.sub}</span></div>
            <VideoList it={hero} />
            <div className="flex flex-wrap items-center gap-2.5 mobile:justify-center">
              <Watch it={hero} />
              <Button variant={isDone(hero) ? "done" : "ghost"} onClick={() => toggle(hero.id)}>
                <Check size={16} strokeWidth={2.5} />{isDone(hero) ? "Completed" : "Mark complete"}
              </Button>
            </div>
          </>
        ) : (
          <div className="grid gap-1.5 text-acc mobile:justify-items-center"><PartyPopper size={36} /><h2 className="text-[26px] font-bold text-ink">All {total} days complete.</h2><p className="text-mut">That is the whole roadmap. Nicely done.</p></div>
        )}
      </div>
      <div className="grid justify-items-center gap-2 text-[13px] text-mut"><Ring pct={pct} /><span>{doneCount} of {total} days</span></div>
    </section>
  );
}
