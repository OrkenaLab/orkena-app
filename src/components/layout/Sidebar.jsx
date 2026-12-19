import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarDays, ListChecks, Settings2, Home, HelpCircle } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Bar from "@/components/ui/Bar";
import { usePlan } from "@/context/PlanContext";
import { cn } from "@/lib/utils";

export const NAV = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/calendar", "Calendar", CalendarDays],
  ["/all-days", "All days", ListChecks],
  ["/setup", "Setup", Settings2],
];

const item = "flex items-center gap-[11px] rounded-[9px] border-0 px-3 py-2.5 text-left text-[14.5px] font-medium no-underline";
const idle = "bg-transparent text-mut hover:bg-card hover:text-ink";
const active = "bg-soft text-acc shadow-[inset_0_0_0_1px_var(--color-edge)]";

export default function Sidebar({ onTour }) {
  const { doneCount, total, pct } = usePlan();
  const navigate = useNavigate();
  return (
    <aside className="sticky top-0 flex h-screen flex-col gap-[26px] border-r border-line bg-side px-3.5 py-[22px] mobile:static mobile:h-auto mobile:flex-row mobile:flex-wrap mobile:items-center mobile:gap-2.5 mobile:border-r-0 mobile:border-b">
      <div className="px-2"><Logo size={30} /></div>
      <nav className="grid gap-1 mobile:order-3 mobile:flex mobile:w-full mobile:overflow-x-auto" data-tour="nav">
        {NAV.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => cn(item, isActive ? active : idle)}>
            <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto grid gap-2.5 mobile:m-0 mobile:ml-auto">
        <div className="rounded-[10px] border border-line bg-card p-3 text-[13px] text-mut mobile:hidden">
          <div className="mb-2 flex items-center justify-between"><span>{doneCount}/{total} days</span><b className="text-acc">{pct}%</b></div>
          <Bar pct={pct} />
        </div>
        <button className={cn(item, idle, "text-[13.5px]")} onClick={onTour}><HelpCircle size={16} />Take the tour</button>
        <button className={cn(item, idle, "text-[13.5px]")} onClick={() => navigate("/")}><Home size={16} />Home</button>
      </div>
    </aside>
  );
}
