import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CalendarCheck } from "lucide-react";
import Sidebar from "./Sidebar";
import AppTour, { TOUR_KEY } from "@/components/tour/AppTour";
import { usePlan } from "@/context/PlanContext";
import { fmt } from "@/lib/utils";

const TITLES = { "/dashboard": "Dashboard", "/calendar": "Calendar", "/all-days": "All days", "/setup": "Setup" };

export default function AppShell() {
  const { startD, lastDate, total, todayN, contentDays, days, ready } = usePlan();
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const [tour, setTour] = useState(false);

  // "Take the tour" from the landing page: start it now, then clear the flag so a refresh does not replay it.
  useEffect(() => {
    if (state && state.tour) { setTour(true); navigate(pathname, { replace: true, state: null }); }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  // First-time visitors arrive on /setup from the landing page: offer the tour once, there.
  // Deep links (e.g. a shared /calendar?day=3) are never interrupted.
  useEffect(() => {
    if (!ready || pathname !== "/setup") return;
    try { if (!localStorage.getItem(TOUR_KEY)) setTour(true); } catch (e) {}
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="grid min-h-screen grid-cols-[236px_minmax(0,1fr)] rail:grid-cols-[72px_minmax(0,1fr)] mobile:grid-cols-1">
      <Sidebar onTour={() => setTour(true)} />
      <main className="w-full max-w-[1120px] px-8 pt-7 pb-[60px] tablet:px-6 mobile:px-4 mobile:pt-5 mobile:pb-28">
        <header className="mb-[22px] flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[28px] font-bold mobile:text-2xl tracking-[-.02em]">{TITLES[pathname] || "Orkena"}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-mut">{fmt(startD)} <ArrowRight size={13} /> {fmt(lastDate)} · {total} days</p>
          </div>
          {todayN >= 1 && todayN <= total && <span className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-soft px-3 py-1.5 text-[13px] font-semibold text-acc"><CalendarCheck size={14} />Day {todayN} today</span>}
        </header>

        {contentDays > days && (
          <div className="mb-4 rounded-[10px] border border-[#8a6420] bg-[#3a2a10] px-3.5 py-2.5 text-sm text-[#ffe2a8]">
            Your playlist plus the missing topics need {contentDays} days, which is {contentDays - days} over your {days}-day goal. Choose more days in Setup.
          </div>
        )}

        <Outlet />
      </main>
      <AppTour run={tour} onClose={() => setTour(false)} />
    </div>
  );
}
