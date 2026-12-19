import { VIDEO_IDS, PLAYLIST_ID, ALGO, GAPS, GAP_KEYWORDS } from "./data";

/* ---------- PARSING ---------- */
export function parseRaw(raw) {
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l, i) => {
      const seg = l.split("|").map((s) => s.trim());
      let url = "";
      if (/^https?:\/\//.test(seg[seg.length - 1])) url = seg.pop();
      const mins = seg.length > 1 ? parseInt(seg.pop(), 10) : 60;
      const title = seg.join("|").split("||")[0].trim().replace("(import titles)", "(title not imported yet)");
      return { title, mins: mins > 0 ? mins : 60, n: i + 1, url };
    });
}

/* ---------- TOPIC COVERAGE ---------- */
const norm = (s) => " " + s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";

// { topicName: true } for every algomaster.io topic the playlist titles already teach.
export function coverage(raw) {
  const titles = parseRaw(raw).map((l) => norm(l.title));
  const out = {};
  GAPS.forEach(([name]) => {
    const kws = (GAP_KEYWORDS[name] || []).map(norm);
    out[name] = titles.some((t) => kws.some((k) => t.includes(k)));
  });
  return out;
}

/* ---------- PLAN BUILDER ---------- */
function toUnits(lecs, budget) {
  const units = [];
  lecs.forEach((lec) => {
    const parts = budget ? Math.max(1, Math.ceil(lec.mins / budget)) : lec.mins > 150 ? 3 : lec.mins > 60 ? 2 : 1;
    const len = Math.ceil(lec.mins / parts);
    const num = (lec.title.match(/^Lecture (\d+)/) || [])[1];
    const direct = lec.url || (VIDEO_IDS[num] ? `https://www.youtube.com/watch?v=${VIDEO_IDS[num]}&list=${PLAYLIST_ID}` : "");
    const search = `https://www.youtube.com/results?search_query=${encodeURIComponent("CodeHelp Babbar " + lec.title.replace(/:/g, "") + " DSA Series by Babbar")}`;
    for (let p = 0; p < parts; p++) {
      const a = p * len, b = Math.min(lec.mins, (p + 1) * len);
      units.push({
        lec, p, parts, a, b, mins: b - a, exact: !!direct,
        url: direct ? (p > 0 ? `${direct}${direct.includes("?") ? "&" : "?"}t=${a * 60}s` : direct) : search,
      });
    }
  });
  return units;
}

// Greedy: put consecutive units into one day while they fit the daily minute budget.
function pack(units, budget) {
  const days = [];
  let cur = [], sum = 0;
  units.forEach((u) => {
    if (cur.length && sum + u.mins > budget) { days.push(cur); cur = []; sum = 0; }
    cur.push(u); sum += u.mins;
  });
  if (cur.length) days.push(cur);
  return days;
}

function dayItem(us) {
  const f = us[0];
  const single = us.length === 1;
  const total = us.reduce((t, u) => t + u.mins, 0);
  return {
    url: f.url,
    exact: us.every((u) => u.exact),
    id: `L${f.lec.n}-${f.p}`,
    kind: "video",
    phase: "Playlist",
    title: single ? f.lec.title : `${f.lec.title} + ${us.length - 1} more`,
    sub: single
      ? (f.parts > 1 ? `Part ${f.p + 1} of ${f.parts} · min ${f.a}–${f.b} of ${f.lec.mins}` : `${f.lec.mins} min`)
      : `${us.length} videos · ${total} min`,
    short: single ? (f.parts > 1 ? `${f.lec.title} (${f.p + 1}/${f.parts})` : f.lec.title) : `${f.lec.title} +${us.length - 1}`,
    links: single ? [] : us.map((u) => ({ title: u.parts > 1 ? `${u.lec.title} (${u.p + 1}/${u.parts})` : u.lec.title, url: u.url })),
  };
}

export function buildPlan(raw, days, extra = {}) {
  const lecs = parseRaw(raw);
  const covered = coverage(raw);
  // extra[topic] true/false is the user's choice; otherwise a topic is added when the playlist doesn't cover it.
  const gaps = GAPS.filter((g) => (extra[g[0]] !== undefined ? extra[g[0]] : !covered[g[0]]));
  const gapCount = gaps.length;

  // 1) Relaxed: one video per day (long ones split). 2) If that overshoots, pack videos into bigger days.
  let dayUnits = toUnits(lecs, 0).map((u) => [u]);
  let budget = 0;
  if (dayUnits.length + gapCount > days) {
    const buffer = Math.floor(days * 0.08); // keep a little room for revision when possible
    const tryFit = (limit) => {
      for (let b = 60; b <= 360; b += 15) {
        const d = pack(toUnits(lecs, b), b);
        if (d.length + gapCount <= limit) return { d, b };
      }
      return null;
    };
    const fit = tryFit(days - buffer) || tryFit(days);
    if (fit) { dayUnits = fit.d; budget = fit.b; }
    else { budget = 360; dayUnits = pack(toUnits(lecs, 360), 360); }
  }

  const items = dayUnits.map(dayItem);
  gaps.forEach((g) =>
    items.push({
      id: `G-${g[0]}`,
      url: ALGO,
      exact: true,
      kind: "gap",
      phase: "algomaster.io gap-fill",
      title: g[0],
      sub: `Study on algomaster.io, then solve: ${g[1]}`,
      short: g[0],
      links: [],
    })
  );
  const contentDays = items.length;
  let r = 0;
  while (items.length < days) {
    const g = GAPS[r % GAPS.length][0];
    items.push({
      id: `R${r}`,
      kind: "rev",
      phase: "Revision & practice",
      title: "Revision + practice",
      sub: `Redo 3 problems from ${g}, then 2 new ones without hints`,
      short: "Revision + practice",
      links: [],
    });
    r++;
  }
  return { items, contentDays, budget, covered, gapNames: gaps.map((g) => g[0]), videoCount: lecs.length };
}
