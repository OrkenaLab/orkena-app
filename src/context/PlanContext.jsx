import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_RAW } from "@/lib/data";
import { buildPlan } from "@/lib/plan";
import { track } from "@/lib/analytics";
import { celebrate } from "@/lib/celebrate";
import { store, iso, parseISO, dayDiff } from "@/lib/utils";

const PlanContext = createContext(null);
export const usePlan = () => useContext(PlanContext);

const STORAGE_KEY = "dsa200";

/**
 * Single source of truth for the learner's roadmap: persisted settings (playlist, pace, start date,
 * topic choices, checkmarks) plus everything derived from them (items, streak, today, ...).
 */
export function PlanProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState({});
  const [days, setDays] = useState(200);
  const [extra, setExtra] = useState({}); // per-topic override: true = add, false = drop
  const [playlist, setPlaylist] = useState(null); // null = built-in default playlist
  const [raw, setRaw] = useState(DEFAULT_RAW);
  const [start, setStart] = useState(iso(new Date()));

  useEffect(() => {
    (async () => {
      const s = await store.get(STORAGE_KEY);
      if (s) {
        try {
          const o = JSON.parse(s);
          const stale = !o.raw || /title not imported yet|import titles/.test(o.raw);
          if (!stale) {
            o.done && setDone(o.done);
            setRaw(o.raw);
            o.days && setDays(o.days);
            o.extra && setExtra(o.extra);
            o.playlist && setPlaylist(o.playlist);
          }
          o.start && setStart(o.start);
        } catch (e) {}
      }
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (ready) store.set(STORAGE_KEY, JSON.stringify({ done, raw, start, days, playlist, extra }));
  }, [ready, done, raw, start, days, playlist, extra]);

  const plan = useMemo(() => buildPlan(raw, days, extra), [raw, days, extra]);
  const { items, contentDays } = plan;
  const total = items.length;
  const startD = parseISO(start);
  const todayN = dayDiff(new Date(), startD) + 1;
  const isDone = (it) => !!done[it.id];
  const toggle = (id) => { if (!done[id]) { celebrate(); track("day_completed", { done_count: doneCount + 1 }); } setDone((d) => ({ ...d, [id]: !d[id] })); };

  const doneCount = items.filter(isDone).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const phases = ["Playlist", "algomaster.io gap-fill", "Revision & practice"].map((p, i) => {
    const list = items.filter((x) => x.phase === p);
    return { p, kind: ["video", "gap", "rev"][i], n: list.length, d: list.filter(isDone).length };
  });
  const expected = Math.max(0, Math.min(total, todayN - 1));
  const behind = expected - items.slice(0, expected).filter(isDone).length;

  let streak = 0;
  for (let n = Math.min(todayN, total); n >= 1; n--) {
    if (isDone(items[n - 1])) streak++;
    else if (n === todayN) continue;
    else break;
  }

  const cur = todayN >= 1 && todayN <= total ? items[todayN - 1] : null;
  const next = items.find((i) => !isDone(i));
  const lastDate = new Date(startD.getFullYear(), startD.getMonth(), startD.getDate() + total - 1);
  const dateOf = (n) => new Date(startD.getFullYear(), startD.getMonth(), startD.getDate() + n - 1);
  const monthsFromStart = (d) => (d.getFullYear() - startD.getFullYear()) * 12 + d.getMonth() - startD.getMonth();
  const minSel = todayN > 1 ? Math.min(todayN, total) : 1; // past days cannot be selected

  const snapshot = { done, raw, start, days, playlist, extra };
  const restore = (o) => {
    o.done && setDone(o.done);
    o.days && setDays(o.days);
    setPlaylist(o.playlist || null);
    setExtra(o.extra || {});
    if (o.raw) setRaw(o.raw);
    o.start && setStart(o.start);
  };
  const switchPlaylist = (rawText, meta) => { track("playlist_used", { source: meta ? "youtube" : "default" }); setDone({}); setExtra({}); setRaw(rawText); setPlaylist(meta); };
  const hasProgress = Object.values(done).some(Boolean);

  const value = {
    ready, plan, items, contentDays, total, days, setDays, extra, setExtra, playlist, start, setStart, startD, lastDate,
    todayN, done, setDone, isDone, toggle, doneCount, pct, phases, behind, streak, cur, next, dateOf, monthsFromStart,
    minSel, snapshot, restore, switchPlaylist, hasProgress,
  };
  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}
