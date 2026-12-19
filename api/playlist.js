// Vercel serverless function: GET /api/playlist?list=<playlistId>
// Reads the playlist through the YouTube Data API v3 using YT_API_KEY (kept server-side).
//
// Quota cost per playlist: 1 unit per 50 videos for the list + 1 per 50 for durations (+1 for the title).
// The free allowance is 10,000 units per Google Cloud project per day, resetting at midnight Pacific Time.
//
// Protection layers:
//   1. Rate limit per IP (in-memory, best effort: each serverless instance keeps its own counter).
//   2. Result cache (in-memory per instance + CDN via Cache-Control s-maxage, which is shared across users).
//   3. Quota memo: after YouTube reports the quota is gone we stop calling it until the reset time.

const YT = "https://www.googleapis.com/youtube/v3";
const ID_RE = /^[A-Za-z0-9_-]{10,64}$/;
const MAX_VIDEOS = 600;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const RATE_LIMIT = 10;          // requests
const RATE_WINDOW_MS = 60_000;  // per minute, per IP

const cache = new Map();   // playlistId -> { at, data }
const hits = new Map();    // ip -> [timestamps]
let quotaBlockedUntil = 0;

class ApiError extends Error {
  constructor(status, code, extra = {}) { super(code); this.status = status; this.code = code; this.extra = extra; }
}

// Seconds until the next midnight in Pacific Time, when YouTube's daily quota resets.
function secondsUntilQuotaReset(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" })
    .formatToParts(now).reduce((o, p) => ({ ...o, [p.type]: Number(p.value) }), {});
  return 86400 - (parts.hour * 3600 + parts.minute * 60 + parts.second);
}

function quotaError() {
  const retryAfterSec = secondsUntilQuotaReset();
  const resetAt = new Date(Date.now() + retryAfterSec * 1000).toISOString();
  quotaBlockedUntil = Date.now() + retryAfterSec * 1000;
  return new ApiError(429, "quota_exceeded", { resetAt, retryAfterSec });
}

async function yt(path, params, key) {
  const url = `${YT}/${path}?${new URLSearchParams({ ...params, key })}`;
  let res;
  try { res = await fetch(url); } catch (e) { throw new ApiError(502, "upstream_unreachable"); }
  if (res.ok) return res.json();
  let body = {};
  try { body = await res.json(); } catch (e) {}
  const err = body.error || {};
  const reason = (err.errors && err.errors[0] && err.errors[0].reason) || "";
  if (["quotaExceeded", "dailyLimitExceeded", "rateLimitExceeded", "userRateLimitExceeded"].includes(reason)) throw quotaError();
  if (reason === "playlistNotFound" || res.status === 404) throw new ApiError(404, "not_found");
  if (reason === "playlistForbidden" || reason === "forbidden") throw new ApiError(403, "private");
  if (reason === "keyInvalid" || /API key/i.test(err.message || "")) throw new ApiError(500, "bad_key");
  if (reason === "accessNotConfigured") throw new ApiError(500, "bad_key");
  throw new ApiError(502, "upstream_error", { detail: err.message || `HTTP ${res.status}` });
}

function isoDurationToMinutes(d) {
  const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(d || "");
  if (!m) return 1;
  const [, dd = 0, h = 0, mi = 0, s = 0] = m.map((x) => (x === undefined ? undefined : Number(x)));
  return Math.max(1, Math.round((dd * 1440 + h * 60 + mi + s / 60)));
}

async function loadPlaylist(id, key) {
  const meta = await yt("playlists", { part: "snippet", id }, key);
  if (!meta.items || !meta.items.length) throw new ApiError(404, "not_found");
  const title = meta.items[0].snippet.title;

  const vids = [];
  let pageToken = "";
  do {
    const page = await yt("playlistItems", { part: "snippet,contentDetails", playlistId: id, maxResults: "50", ...(pageToken && { pageToken }) }, key);
    for (const it of page.items || []) {
      const t = it.snippet && it.snippet.title;
      if (!it.contentDetails || !it.contentDetails.videoId || t === "Private video" || t === "Deleted video") continue;
      vids.push({ id: it.contentDetails.videoId, title: t });
    }
    pageToken = page.nextPageToken || "";
  } while (pageToken && vids.length < MAX_VIDEOS);

  if (!vids.length) throw new ApiError(404, "empty");
  const durations = {};
  for (let i = 0; i < vids.length; i += 50) {
    const chunk = vids.slice(i, i + 50);
    const r = await yt("videos", { part: "contentDetails", id: chunk.map((v) => v.id).join(",") }, key);
    for (const v of r.items || []) durations[v.id] = isoDurationToMinutes(v.contentDetails.duration);
  }
  return {
    id, title, fetchedAt: new Date().toISOString(),
    videos: vids.map((v) => ({ id: v.id, title: v.title, mins: durations[v.id] || 1 })),
  };
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  return list.length > RATE_LIMIT ? Math.ceil((RATE_WINDOW_MS - (now - list[0])) / 1000) : 0;
}

export default async function handler(req, res) {
  const send = (status, body, headers = {}) => {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    Object.entries(headers).forEach(([k, v]) => res.setHeader(k, v));
    res.end(JSON.stringify(body));
  };
  const fail = (e) => {
    const h = { "Cache-Control": "no-store" };
    if (e.extra && e.extra.retryAfterSec) h["Retry-After"] = String(e.extra.retryAfterSec);
    send(e.status, { error: e.code, ...e.extra }, h);
  };

  try {
    if (req.method !== "GET") return send(405, { error: "method_not_allowed" }, { Allow: "GET" });

    const ip = String(req.headers["x-forwarded-for"] || (req.socket && req.socket.remoteAddress) || "unknown").split(",")[0].trim();
    const wait = rateLimited(ip);
    if (wait) throw new ApiError(429, "rate_limited", { retryAfterSec: wait });

    const id = String((req.query && req.query.list) || new URL(req.url, "http://x").searchParams.get("list") || "");
    if (!ID_RE.test(id)) throw new ApiError(400, "invalid_playlist");

    const key = process.env.YT_API_KEY;
    if (!key) throw new ApiError(500, "not_configured");

    const hit = cache.get(id);
    if (hit && Date.now() - hit.at < CACHE_TTL_MS) {
      return send(200, hit.data, { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400", "X-Cache": "HIT" });
    }

    if (quotaBlockedUntil > Date.now()) {
      const retryAfterSec = Math.ceil((quotaBlockedUntil - Date.now()) / 1000);
      throw new ApiError(429, "quota_exceeded", { retryAfterSec, resetAt: new Date(quotaBlockedUntil).toISOString() });
    }

    const data = await loadPlaylist(id, key);
    cache.set(id, { at: Date.now(), data });
    if (cache.size > 500) cache.delete(cache.keys().next().value);
    return send(200, data, { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400", "X-Cache": "MISS" });
  } catch (e) {
    if (e instanceof ApiError) return fail(e);
    return fail(new ApiError(500, "server_error"));
  }
}
