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

// Desktop: full sidebar. Tablet (821-1000px): icon-only rail. Phone (<=820px): slim top bar + fixed bottom tab bar.
const item = "flex items-center gap-[11px] rounded-[9px] border-0 px-3 py-2.5 text-left text-[14.5px] font-medium no-underline rail:justify-center rail:px-0 mobile:flex-col mobile:gap-1 mobile:px-1 mobile:py-2 mobile:text-[11px]";
const idle = "bg-transparent text-mut hover:bg-card hover:text-ink";
const active = "bg-soft text-acc shadow-[inset_0_0_0_1px_var(--color-edge)]";
const small = "text-[13.5px] mobile:p-2.5 mobile:text-[13.5px]";

export default function Sidebar({ onTour }) {
  const { doneCount, total, pct } = usePlan();
  const navigate = useNavigate();
  return (
    <aside className="sticky top-0 flex h-screen flex-col gap-[26px] overflow-y-auto border-r border-line bg-side px-3.5 py-[22px] rail:items-center rail:px-2 mobile:static mobile:h-auto mobile:flex-row mobile:items-center mobile:justify-between mobile:gap-2 mobile:overflow-visible mobile:border-r-0 mobile:border-b mobile:px-4 mobile:py-3">
      <div className="px-2 mobile:px-0"><span className="rail:hidden"><Logo size={30} /></span><span className="hidden rail:inline"><Logo size={30} text={false} /></span></div>

      <nav
        data-tour="nav"
        aria-label="Main"
        className="grid gap-1 rail:w-full mobile:fixed mobile:inset-x-0 mobile:bottom-0 mobile:z-40 mobile:grid-cols-4 mobile:gap-0 mobile:border-t mobile:border-line mobile:bg-side mobile:px-1.5 mobile:pt-1.5 mobile:pb-[max(6px,env(safe-area-inset-bottom))]"
      >
        {NAV.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} title={label} className={({ isActive }) => cn(item, isActive ? active : idle)}>
            <Icon size={18} strokeWidth={1.9} /><span className="rail:hidden">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto grid gap-2.5 rail:w-full mobile:m-0 mobile:flex mobile:gap-1">
        <div className="rounded-[10px] border border-line bg-card p-3 text-[13px] text-mut rail:hidden mobile:hidden">
          <div className="mb-2 flex items-center justify-between"><span>{doneCount}/{total} days</span><b className="text-acc">{pct}%</b></div>
          <Bar pct={pct} />
        </div>
        <button className={cn(item, idle, small, "mobile:flex-row")} onClick={onTour} title="Take the tour" aria-label="Take the tour"><HelpCircle size={16} /><span className="rail:hidden mobile:hidden">Take the tour</span></button>
        <button className={cn(item, idle, small, "mobile:flex-row")} onClick={() => navigate("/")} title="Home" aria-label="Home"><Home size={16} /><span className="rail:hidden mobile:hidden">Home</span></button>
      </div>
    </aside>
  );
}
