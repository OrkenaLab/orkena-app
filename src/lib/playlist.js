// Client side of the playlist loader: link parsing, browser cache, friendly errors.
const KEY = (id) => `dsa200_pl_${id}`;
const FRESH_MS = 3 * 24 * 3600 * 1000; // reuse a saved copy for 3 days before asking the server again

export class PlaylistError extends Error {
  constructor(code, message, extra = {}) { super(message); this.code = code; Object.assign(this, extra); }
}

export function parsePlaylistId(input) {
  const s = (input || "").trim();
  if (!s) return "";
  const m = s.match(/[?&]list=([A-Za-z0-9_-]+)/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{10,64}$/.test(s) ? s : "";
}

const read = (id) => { try { const o = JSON.parse(localStorage.getItem(KEY(id))); return o && o.data ? o : null; } catch (e) { return null; } };
const write = (id, data) => { try { localStorage.setItem(KEY(id), JSON.stringify({ at: Date.now(), data })); } catch (e) {} };

// "in about 3h 12m (around 1:30 PM)" or "tomorrow around 1:30 AM"
export function whenText(resetAt, retryAfterSec) {
  const t = resetAt ? new Date(resetAt) : new Date(Date.now() + (retryAfterSec || 0) * 1000);
  const ms = Math.max(0, t - Date.now());
  const mins = Math.max(1, Math.round(ms / 60000));
  const clock = t.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  if (t.toDateString() !== new Date().toDateString()) return `tomorrow around ${clock}`;
  if (mins < 60) return `in about ${mins} minute${mins === 1 ? "" : "s"}`;
  return `in about ${Math.floor(mins / 60)}h ${mins % 60}m (around ${clock})`;
}

export function describeError(e) {
  switch (e.code) {
    case "quota_exceeded": return `The YouTube API quota for today is used up, so new playlists can't be fetched right now. Try again ${whenText(e.resetAt, e.retryAfterSec)}. Playlists you already loaded still work.`;
    case "rate_limited": return `Too many requests. Please wait ${e.retryAfterSec || 60} seconds and try again.`;
    case "not_found": return "We couldn't find that playlist. Check the link and make sure the playlist exists.";
    case "empty": return "That playlist has no public videos.";
    case "private": return "That playlist is private. Set it to Public or Unlisted on YouTube, then try again.";
    case "invalid_playlist": return "That doesn't look like a YouTube playlist link. Paste a link containing list=… or the playlist ID.";
    case "not_configured": return "The playlist service isn't set up yet: the server is missing its YouTube API key (YT_API_KEY).";
    case "bad_key": return "The server's YouTube API key was rejected. The site owner needs to check it.";
    case "api_unavailable": return "The playlist service can't be reached. When running locally, start the app with npm run dev and set YT_API_KEY in .env.local.";
    default: return "Something went wrong while loading the playlist. Please try again in a moment.";
  }
}

// Returns { data, source: "network" | "cache" | "stale", at }.
export async function loadPlaylist(id, { force = false } = {}) {
  const saved = read(id);
  if (saved && !force && Date.now() - saved.at < FRESH_MS) return { data: saved.data, source: "cache", at: saved.at };
  try {
    let res;
    try { res = await fetch(`/api/playlist?list=${encodeURIComponent(id)}`); }
    catch (e) { throw new PlaylistError("network", "network"); }
    let body = null;
    try { body = await res.json(); } catch (e) {}
    if (!res.ok || !body || body.error) {
      if (!body) throw new PlaylistError("api_unavailable", "api_unavailable");
      throw new PlaylistError(body.error || "server_error", body.error, { resetAt: body.resetAt, retryAfterSec: body.retryAfterSec });
    }
    write(id, body);
    return { data: body, source: "network", at: Date.now() };
  } catch (e) {
    // If we already have a copy, a quota/network problem should not stop the user.
    if (saved && ["quota_exceeded", "rate_limited", "network", "api_unavailable", "server_error", "upstream_error", "upstream_unreachable"].includes(e.code)) {
      return { data: saved.data, source: "stale", at: saved.at, note: describeError(e) };
    }
    throw e;
  }
}

// Convert fetched videos to the "title | minutes | url" text the plan builder reads.
export const toRaw = (data) =>
  data.videos.map((v) => `${v.title.replace(/\|/g, "/").replace(/\s+/g, " ").trim()} | ${v.mins} | https://www.youtube.com/watch?v=${v.id}&list=${data.id}`).join("\n");
