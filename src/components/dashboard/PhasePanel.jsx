import Panel, { PanelTitle } from "@/components/ui/Panel";
import Bar from "@/components/ui/Bar";
import { Dot } from "@/components/ui/Kind";
import { usePlan } from "@/context/PlanContext";

export default function PhasePanel() {
  const { phases } = usePlan();
  return (
    <Panel>
      <PanelTitle>Progress by phase</PanelTitle>
      <div className="grid grid-cols-1 gap-4">
        {phases.map((x) => (
          <div key={x.p}>
            <div className="mb-[7px] flex items-center justify-between gap-2.5 text-sm">
              <span><Dot kind={x.kind} className="mr-2" />{x.p}</span><em className="text-[13px] text-mut not-italic">{x.d}/{x.n}</em>
            </div>
            <Bar kind={x.kind} pct={x.n ? (x.d / x.n) * 100 : 0} />
          </div>
        ))}
      </div>
    </Panel>
  );
}
