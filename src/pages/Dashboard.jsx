import { useNavigate } from "react-router-dom";
import TodayCard from "@/components/dashboard/TodayCard";
import StatTiles from "@/components/dashboard/StatTiles";
import PhasePanel from "@/components/dashboard/PhasePanel";
import UpcomingPanel from "@/components/dashboard/UpcomingPanel";
import Heatmap from "@/components/dashboard/Heatmap";
import { usePlan } from "@/context/PlanContext";

export default function Dashboard() {
  const { minSel } = usePlan();
  const navigate = useNavigate();
  const openDay = (n) => navigate(`/calendar?day=${Math.max(n, minSel)}`);
  return (
    <div className="grid grid-cols-1 gap-4">
      <TodayCard />
      <StatTiles />
      <div className="grid grid-cols-2 gap-4 mobile:grid-cols-1">
        <PhasePanel />
        <UpcomingPanel onPick={openDay} />
      </div>
      <Heatmap onPick={openDay} />
    </div>
  );
}
