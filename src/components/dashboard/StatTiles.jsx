import { Flame, Target, Hourglass, CalendarClock } from "lucide-react";
import { usePlan } from "@/context/PlanContext";

function Tile({ icon: Icon, value, label }) {
  return (
    <div className="grid gap-0.5 rounded-[14px] border border-line bg-card p-4">
      <Icon size={18} className="mb-2 text-acc" />
      <b className="text-[26px] mobile:text-[22px] leading-[1.1] tracking-[-.02em]">{value}</b>
      <span className="text-[13px] text-mut">{label}</span>
    </div>
  );
}

export default function StatTiles() {
  const { streak, todayN, behind, total, doneCount } = usePlan();
  return (
    <section data-tour="stats" className="grid grid-cols-4 gap-3 mobile:grid-cols-2">
      <Tile icon={Flame} value={streak} label="day streak" />
      <Tile icon={Target} value={todayN < 1 ? "Not started" : behind > 0 ? behind : "On track"} label={behind > 0 ? "days behind schedule" : "against the calendar"} />
      <Tile icon={Hourglass} value={total - doneCount} label="days left" />
      <Tile icon={CalendarClock} value={todayN < 1 ? -todayN + 1 : Math.max(0, total - todayN + 1)} label={todayN < 1 ? "days until start" : "calendar days left"} />
    </section>
  );
}
