import {
  CalendarDays, Layers, Flame, Lock, CalendarCheck, ArrowRight, Check, Link2, ListVideo, ScanSearch, Gauge,
  PartyPopper, Plus, ClipboardPaste, Rocket, Compass,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "@/components/ui/Logo";
import Lifecycle from "@/components/landing/Lifecycle";
import { cn } from "@/lib/utils";
import { GAPS, ALGO, DAY_OPTIONS } from "@/lib/data";

const STATS = [
  ["Any", "YouTube playlist"],
  [`${DAY_OPTIONS[0]}–${DAY_OPTIONS[DAY_OPTIONS.length - 1]}`, "days, you pick the pace"],
  [GAPS.length, "core DSA topics checked"],
  ["0", "logins or sign-ups"],
];

const STEPS = [
  { icon: ClipboardPaste, title: "Paste a playlist", text: "Any public YouTube playlist that you want to learn from." },
  { icon: Gauge, title: "Choose your pace", text: "Finish in 120, 150, 180 or 200 days. Your calendar adjusts." },
  { icon: ScanSearch, title: "Review the gaps", text: "See which topics your playlist skips and fill them from algomaster.io." },
  { icon: Rocket, title: "Start grinding", text: "One focused task a day, with streaks, progress and revision built in." },
];

const Ico = ({ I }) => (
  <span className="inline-grid size-10 place-items-center rounded-[10px] border border-edge bg-soft text-acc"><I size={20} strokeWidth={1.75} /></span>
);

const wrap = "mx-auto max-w-[1080px] px-5";
const ctaBtn = "inline-flex items-center gap-2 rounded-[10px] border-0 bg-linear-to-br from-[#ff7a10] to-[#ffa94d] px-[26px] py-[13px] text-base font-bold text-[#1a120b] shadow-[0_8px_30px_rgba(255,106,0,.25)] transition-transform hover:-translate-y-0.5";
const SPAN = { 2: "col-span-2", 3: "col-span-3", 4: "col-span-4" };

function Card({ span = 2, className, children }) {
  return <div className={cn("rounded-2xl border border-line bg-card p-[22px] transition-colors hover:border-[#6b4524] mobile:col-span-6", SPAN[span], className)}>{children}</div>;
}
const H3 = ({ children, spacing = "mt-4 mb-1.5" }) => <h3 className={cn("text-[17px] font-semibold mobile:text-base", spacing)}>{children}</h3>;
const P = ({ children }) => <p className="text-[14.5px] mobile:text-sm leading-[1.55] text-mut">{children}</p>;

const MOCK_TOPICS = [
  ["Sliding Window", "in", false],
  ["Linked Lists", "in", false],
  ["Graphs: BFS & DFS", "miss", true],
  ["Heaps / Priority Queue", "miss", true],
  ["Tries", "miss", false],
  ["Dynamic Programming", "miss", true],
];

export default function Landing() {
  const navigate = useNavigate();
  // First visit goes to Setup (paste a playlist); returning visitors go to the dashboard.
  const start = (target) => {
    let first = true;
    try { first = !localStorage.getItem("dsa200_entered"); localStorage.setItem("dsa200_entered", "1"); } catch (e) {}
    navigate(typeof target === "string" ? target : first ? "/setup" : "/dashboard");
  };
  // Opens the planner on Setup and starts the guided tour, even if it was seen before.
  const tour = () => {
    try { localStorage.setItem("dsa200_entered", "1"); } catch (e) {}
    navigate("/setup", { state: { tour: true } });
  };
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg text-ink">
      <nav className={cn(wrap, "flex items-center justify-between py-5")}>
        <Logo size={34} />
        <button className="rounded-lg border border-line bg-transparent px-3.5 py-2 text-ink hover:border-acc hover:text-acc" onClick={() => start()}>Open planner</button>
      </nav>

      <header className={cn(wrap, "relative pt-14 pb-10 text-center")}>
        <div className="pointer-events-none absolute top-[-40px] left-1/2 h-[460px] w-[760px] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,106,0,.28),transparent)]" />
        <span className="relative inline-block rounded-full border border-edge bg-soft px-3.5 py-[5px] text-[13px] text-[#ffb066]">Free · No login · Turns YouTube playlists into study plans</span>
        <h1 className="relative mt-[22px] mb-[18px] text-[clamp(34px,6vw,62px)] leading-[1.08] font-extrabold tracking-[-.03em]">
          Any playlist.<br />Your pace. <em className="bg-linear-to-r from-[#ff6a00] to-[#ffc16b] bg-clip-text text-transparent not-italic">No gaps.</em>
        </h1>
        <p className="relative mx-auto mb-7 max-w-[560px] text-lg leading-[1.55] text-mut">Paste a YouTube playlist, choose how many days you have, and get a calendar you can actually finish. Anything your playlist skips is filled in from algomaster.io.</p>
        <div className="relative flex flex-wrap justify-center gap-3">
          <button className={ctaBtn} onClick={() => start()}>Build my roadmap <ArrowRight size={18} /></button>
          <button className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-white/4 px-[22px] py-[13px] text-base font-semibold text-ink backdrop-blur-sm transition-colors hover:border-acc hover:text-acc" onClick={tour}>
            <Compass size={18} />Take the tour
          </button>
        </div>

        <div aria-hidden="true" className="relative mx-auto mt-14 max-w-[560px] rounded-[14px] border border-line bg-card p-[22px] text-left shadow-[0_30px_80px_rgba(0,0,0,.5)]">
          <div className="flex items-center gap-2.5 rounded-xl border border-line bg-field py-1.5 pr-1.5 pl-3.5 text-sm text-mut">
            <Link2 size={16} /><span className="flex-1 truncate">youtube.com/playlist?list=PLxxxxxxxx</span>
            <b className="rounded-lg bg-linear-to-br from-[#ff7a10] to-[#ffa94d] px-4 py-[9px] text-sm text-[#1a120b]">Load</b>
          </div>
          <div className="mt-[18px] mb-2 text-xs font-bold tracking-[.08em] text-mut uppercase">Finish it in</div>
          <div className="flex gap-1.5 rounded-xl border border-line bg-field p-1">
            {DAY_OPTIONS.map((d) => (
              <span key={d} className={cn("flex-1 rounded-lg px-1 py-[9px] text-center text-sm font-semibold whitespace-nowrap mobile:text-[13px]", d === 150 ? "bg-soft text-acc shadow-[inset_0_0_0_1px_var(--color-edge)]" : "text-mut")}>{d}<span className="mobile:hidden"> days</span><span className="hidden mobile:inline">d</span></span>
            ))}
          </div>
          <div className="mt-[18px] flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-edge bg-linear-to-br from-acc/14 to-white/2 p-3.5">
            <div><b className="block text-[15px]">138 videos · 53h</b><small className="text-[13px] text-mut">fits in 150 days</small></div>
            <span className="rounded-full bg-[#2e2610] px-[11px] py-[5px] text-[12.5px] font-bold text-gap">+17 topics from algomaster.io</span>
          </div>
        </div>
      </header>

      <section className={cn(wrap, "grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3 py-6")}>
        {STATS.map(([n, l]) => (
          <div key={l} className="rounded-xl border border-line bg-card px-2.5 py-[22px] text-center">
            <b className="block text-[38px] tracking-[-.02em] whitespace-nowrap text-acc mobile:text-[32px]">{n}</b><span className="text-sm text-mut">{l}</span>
          </div>
        ))}
      </section>

      <section className={cn(wrap, "pt-16 pb-2")}>
        <h2 className="mb-8 text-center text-[clamp(26px,4vw,36px)] font-bold tracking-[-.02em]">Built around your playlist, not ours</h2>
        <div className="grid grid-cols-6 gap-3.5">
          <Card span={3}>
            <Ico I={ListVideo} />
            <H3>Bring any playlist</H3>
            <P>Paste a link and we read every title and duration. Playlists you load are remembered in your browser, so reopening is instant.</P>
            <div className="mt-[18px] flex items-center gap-2.5 rounded-[10px] border border-line bg-field px-3.5 py-[11px] text-[13.5px] text-mut"><Link2 size={15} /><span className="truncate">youtube.com/playlist?list=PL…</span></div>
          </Card>
          <Card span={3}>
            <Ico I={ScanSearch} />
            <H3>We find what's missing</H3>
            <P>Every topic is checked against your playlist. Missing ones are added for you, and you can add or remove any topic.</P>
            <div className="mt-[18px] flex flex-wrap gap-2">
              {MOCK_TOPICS.map(([t, k, on]) => (
                <span key={t} className={cn("inline-flex items-center gap-1.5 rounded-full border px-[11px] py-1.5 text-[13px]", on ? "border-deep bg-soft text-acc" : "border-line text-mut")}>
                  {on ? <Check size={12} strokeWidth={3} /> : <Plus size={12} />}{t}
                  <em className={cn("rounded-lg px-[7px] py-px text-[10.5px] font-bold not-italic", k === "in" ? "bg-[#0f2a28] text-rev" : "bg-[#2e2610] text-gap")}>{k === "in" ? "in playlist" : "missing"}</em>
                </span>
              ))}
            </div>
          </Card>
          <Card>
            <Ico I={CalendarDays} />
            <H3>A plan for every day</H3>
            <P>Short videos are grouped, long ones split, so each day fits your pace.</P>
          </Card>
          <Card className="flex flex-col">
            <Ico I={Flame} />
            <div className="mt-[18px] text-[64px] mobile:text-5xl leading-none font-extrabold tracking-[-.04em]">12<small className="ml-2 text-sm font-medium tracking-normal text-mut">day streak</small></div>
            <H3 spacing="mt-3 mb-1.5">Streaks and pace</H3>
            <P>See if you're ahead of or behind the calendar.</P>
          </Card>
          <Card>
            <Ico I={PartyPopper} />
            <H3>Celebrate every win</H3>
            <P>Confetti and a little chime each time you finish a day.</P>
          </Card>
          <Card>
            <Ico I={Layers} />
            <H3>Revision built in</H3>
            <P>Spare days rotate through every topic so nothing fades.</P>
          </Card>
          <Card span={4} className="flex items-center gap-[18px]">
            <Ico I={Lock} />
            <div><H3 spacing="mb-1">Private by design</H3><P>No account. Your progress and playlists stay in your browser, and you can export a backup any time. We only count anonymous page views.</P></div>
          </Card>
        </div>
      </section>

      <section className={cn(wrap, "pt-16 pb-12")}>
        <h2 className="mb-8 text-center text-[clamp(26px,4vw,36px)] font-bold tracking-[-.02em]">From link to calendar in a minute</h2>
        <Lifecycle steps={STEPS} />
      </section>

      <div className="px-5">
        <section className="mx-auto mt-[72px] max-w-[1080px] rounded-[18px] border border-edge bg-[radial-gradient(ellipse_at_top,#3a2210,#1c1511_70%)] px-5 py-14 text-center">
          <h2 className="mb-2 text-[clamp(26px,4vw,36px)] font-bold tracking-[-.02em]">Day 1 starts with a link.</h2>
          <p className="mb-[22px] text-mut">Paste a playlist and see your roadmap in seconds.</p>
          <button className={ctaBtn} onClick={() => start("/setup")}>Paste your playlist <ArrowRight size={18} /></button>
        </section>
      </div>

      <footer className={cn(wrap, "py-10 text-center text-[13px] text-mut")}>
        © Orkena · Works with any public YouTube playlist · missing topics from <a href={ALGO} target="_blank" rel="noreferrer" className="text-acc">algomaster.io</a>
      </footer>
    </div>
  );
}
