import { CalendarDays } from "lucide-react";
import Panel, { PanelTitle } from "@/components/ui/Panel";
import DatePicker from "@/components/ui/DatePicker";
import { usePlan } from "@/context/PlanContext";
import { muted } from "@/lib/kinds";

export default function StartDateCard() {
  const { start, setStart } = usePlan();
  return (
    <Panel data-tour="startdate">
      <PanelTitle icon={CalendarDays}>Start date</PanelTitle>
      <p className={muted}>Every day in the plan is counted from here.</p>
      <DatePicker value={start} onChange={setStart} />
    </Panel>
  );
}
