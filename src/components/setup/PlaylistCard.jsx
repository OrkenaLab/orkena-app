import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link2, ListVideo, Loader2, RefreshCw } from "lucide-react";
import Panel, { PanelTitle } from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import Segmented from "@/components/ui/Segmented";
import { muted } from "@/lib/kinds";
import { usePlan } from "@/context/PlanContext";
import { DAY_OPTIONS, DEFAULT_RAW } from "@/lib/data";
import { track } from "@/lib/analytics";
import { parsePlaylistId, loadPlaylist, toRaw, describeError } from "@/lib/playlist";

export default function PlaylistCard() {
  const { plan, playlist, days, setDays, hasProgress, switchPlaylist } = usePlan();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [pending, setPending] = useState(null);

  const fetchPl = async (force = false) => {
    const id = parsePlaylistId(input);
    setErr(""); setPending(null);
    if (!id) { setErr(describeError({ code: "invalid_playlist" })); return; }
    setBusy(true);
    try { const pl = await loadPlaylist(id, { force }); setPending(pl); track("playlist_loaded", { videos: pl.videos.length }); }
    catch (e) { setErr(describeError(e)); track("playlist_error", { code: (e && e.code) || "unknown" }); }
    setBusy(false);
  };
  const confirmReset = () => !hasProgress || window.confirm("Switching playlists clears your current checkmarks because the days change. Continue?");
  const apply = () => {
    if (!pending || !confirmReset()) return;
    const d = pending.data;
    switchPlaylist(toRaw(d), { id: d.id, title: d.title, count: d.videos.length });
    setPending(null); setInput("");
    navigate("/dashboard");
  };
  const useDefault = () => {
    if (!confirmReset()) return;
    switchPlaylist(DEFAULT_RAW, null); setPending(null); setErr("");
  };

  return (
    <Panel wide data-tour="playlist">
      <PanelTitle icon={ListVideo}>Your playlist</PanelTitle>
      <p className={muted}>
        Studying from a YouTube playlist? Paste its link and we'll build your calendar from its videos. Currently using:{" "}
        <b style={{ color: "var(--ink)" }}>{playlist ? playlist.title : "CodeHelp Java DSA series (default)"}</b> · {plan.videoCount} videos.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <div className="flex min-w-[260px] flex-1 items-center gap-2.5 rounded-[10px] border border-line bg-field px-3.5 text-mut focus-within:outline-2 focus-within:outline-acc">
          <Link2 size={16} />
          <input type="text" className="flex-1 border-0 bg-transparent py-3 text-sm text-ink outline-none" placeholder="https://www.youtube.com/playlist?list=…" value={input} spellCheck={false}
            onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !busy && fetchPl()} />
        </div>
        <Button variant="primary" disabled={busy || !input.trim()} onClick={() => fetchPl()}>
          {busy ? <><Loader2 size={16} className="animate-spin" />Loading…</> : "Load playlist"}
        </Button>
      </div>
      {err && <Alert>{err}</Alert>}
      {pending && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3.5 rounded-xl border border-edge bg-linear-to-br from-acc/12 to-white/2 p-4">
          <div>
            <b>{pending.data.title}</b>
            <div className="mt-1 text-[13px] text-mut">
              {pending.data.videos.length} videos · {Math.round(pending.data.videos.reduce((t, v) => t + v.mins, 0) / 60)}h total ·{" "}
              {pending.source === "network" ? "just fetched" : `saved in your browser ${new Date(pending.at).toLocaleDateString()}`}
            </div>
            {pending.note && <Alert soft>{pending.note} Using your saved copy.</Alert>}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {pending.source !== "network" && <Button disabled={busy} onClick={() => fetchPl(true)}><RefreshCw size={15} />Refresh</Button>}
            <Button variant="primary" onClick={apply}>Use this playlist</Button>
          </div>
        </div>
      )}
      {playlist && <button className="mt-3 border-0 bg-transparent p-0 text-[13px] text-mut underline hover:text-acc" onClick={useDefault}>Go back to the default CodeHelp playlist</button>}

      <h4 className="mt-[22px] mb-2.5 text-sm font-semibold">Finish it in</h4>
      <div data-tour="pace" className="inline-block mobile:block small:block">
        <Segmented size="lg" selectOnPhone label="Days to finish in" options={DAY_OPTIONS.map((d) => [d, `${d} days`])} value={days} onChange={setDays} />
      </div>
      <p className="mt-3 text-[13px] leading-normal text-mut">
        {plan.contentDays} study days + {Math.max(0, days - plan.contentDays)} revision days.{" "}
        {plan.budget ? `Short videos are grouped to fit, about ${plan.budget} min of video a day at most.` : "One video a day; long lectures are split over 2–3 days."}
        {" "}Changing the number of days rearranges your calendar, so a few checkmarks may move.
      </p>
    </Panel>
  );
}
