import { Check, Layers, Plus, RefreshCw } from "lucide-react";
import Panel, { PanelTitle } from "@/components/ui/Panel";
import { usePlan } from "@/context/PlanContext";
import { muted } from "@/lib/kinds";
import { cn } from "@/lib/utils";
import { ALGO, GAPS } from "@/lib/data";

export default function TopicsCard() {
  const { plan, extra, setExtra } = usePlan();
  const included = (g) => plan.gapNames.includes(g[0]);
  const customised = GAPS.some((g) => extra[g[0]] !== undefined && extra[g[0]] !== !plan.covered[g[0]]);
  const set = (name, value) => setExtra((x) => ({ ...x, [name]: value }));
  const Tag = ({ g }) => (
    <em className={cn("ml-0.5 rounded-lg px-[7px] py-px text-[11px] font-normal not-italic", plan.covered[g] ? "bg-[#0f2a28] text-rev" : "bg-[#2e2610] text-gap")}>
      {plan.covered[g] ? "in your playlist" : "missing from playlist"}
    </em>
  );
  const topic = "inline-flex items-center gap-1.5 rounded-full border px-[13px] py-[7px] text-[13.5px]";
  const gtitle = "mt-3.5 mb-2.5 flex items-center gap-1.5 text-[12.5px] font-bold tracking-[.06em] text-mut uppercase";

  return (
    <Panel wide data-tour="topics">
      <div>
      <PanelTitle icon={Layers}>Topics from <a href={ALGO} target="_blank" rel="noreferrer" className="text-acc">algomaster.io</a></PanelTitle>
      <p className={muted}>
        We checked your playlist's video titles: it is <b style={{ color: "var(--k-gap)" }}>missing {GAPS.filter((g) => !plan.covered[g[0]]).length}</b> of these {GAPS.length} topics, and those were selected for you. Click any topic to add or remove it.
      </p>
      </div>
      {customised && <button className="mb-1 border-0 bg-transparent p-0 text-[13px] text-mut underline hover:text-acc" onClick={() => setExtra({})}><RefreshCw size={12} style={{ verticalAlign: -1, marginRight: 4 }} />Reset to recommended</button>}
      <div className={gtitle}><Check size={13} />In your roadmap ({plan.gapNames.length})</div>
      <div className="flex flex-wrap gap-2">
        {GAPS.filter(included).map((g) => (
          <button key={g[0]} className={cn(topic, "border-deep bg-soft text-acc")} aria-pressed="true" title="Click to remove" onClick={() => set(g[0], false)}>
            <Check size={13} strokeWidth={3} />{g[0]}<Tag g={g[0]} />
          </button>
        ))}
        {!plan.gapNames.length && <span className="text-sm text-mut">No topics selected.</span>}
      </div>
      <div className={gtitle}><Plus size={13} />Not included ({GAPS.length - plan.gapNames.length})</div>
      <div className="flex flex-wrap gap-2">
        {GAPS.filter((g) => !included(g)).map((g) => (
          <button key={g[0]} className={cn(topic, "border-line bg-transparent text-mut opacity-80 hover:border-acc hover:text-acc hover:opacity-100")} aria-pressed="false"
            title={plan.covered[g[0]] ? "Your playlist already covers this. Click to add it anyway." : "Your playlist is missing this. Click to add it back."}
            onClick={() => set(g[0], true)}>
            <Plus size={13} />{g[0]}<Tag g={g[0]} />
          </button>
        ))}
      </div>
    </Panel>
  );
}
