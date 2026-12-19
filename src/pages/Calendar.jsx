import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CalendarGrid from "@/components/calendar/CalendarGrid";
import DayDetail from "@/components/calendar/DayDetail";
import { usePlan } from "@/context/PlanContext";

// The selected day lives in the URL (/calendar?day=12) so it can be shared and survives a refresh.
export default function Calendar() {
  const { total, todayN, minSel, dateOf, monthsFromStart } = usePlan();
  const [params, setParams] = useSearchParams();
  const fallback = todayN >= 1 && todayN <= total ? todayN : minSel;
  const sel = Math.min(total, Math.max(minSel, Number(params.get("day")) || fallback));
  const select = (n) => setParams({ day: String(n) }, { replace: true });

  const monthOf = (n) => Math.max(0, monthsFromStart(dateOf(n)));
  const [mOff, setMOff] = useState(() => monthOf(sel));
  useEffect(() => { setMOff(monthOf(sel)); }, [sel]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="grid grid-cols-[1fr_320px] items-start gap-4 tablet:grid-cols-1">
      <CalendarGrid sel={sel} onSelect={select} mOff={mOff} setMOff={setMOff} />
      <DayDetail sel={sel} onSelect={select} />
    </div>
  );
}
