# Orkena: DSA Roadmap Planner

A study planner built on CodeHelp's **Java DSA Series** (Love Babbar), with gaps filled from algomaster.io.
Dashboard, calendar, a full day-by-day list and checkmarks for tracking progress.

## Run locally

```bash
npm install
npm run dev
```

## Build and host

```bash
npm run build   # outputs to dist/
```

- **Vercel (recommended):** import the repo. Build command `npm run build`, output `dist`. `vercel.json` rewrites every non-API path to `index.html` so deep links like `/calendar?day=12` work after a refresh. `api/` is deployed as serverless functions.
- Clean URLs need a host that can rewrite to `index.html` (Vercel, Netlify with a `_redirects` rule). GitHub Pages is not supported.

## Routes

| URL | Page |
| --- | --- |
| `/` | Landing page |
| `/dashboard` | Today's task, stats, progress |
| `/calendar?day=12` | Month view; the selected day is in the URL |
| `/all-days?filter=todo` | Full list; filter is `all`, `today`, `todo` or `done` |
| `/setup` | Playlist, pace, topics, start date, backup |

First-time visitors land on `/setup` and get a guided tour (`src/components/tour/steps.js`). It can be replayed from the sidebar.

## Project structure

```
api/                    Serverless YouTube playlist proxy
src/
  main.jsx              Router + providers
  App.jsx               Route table
  context/PlanContext   Persisted state + everything derived from it (streak, today, ...)
  lib/                  Pure logic: data, plan builder, playlist client, utils, celebrate
  pages/                One file per route
  components/
    layout/             AppShell, Sidebar
    ui/                 Small reusable pieces (Logo, Tick, Ring, DatePicker, ...)
    dashboard/ calendar/ days/ setup/   Page-specific pieces
    tour/               Joyride tour and its steps
  styles/index.css      Tailwind import + design tokens (@theme)
```

Imports use the `@/` alias for `src/`.

## Styling

Tailwind CSS v4 (`@tailwindcss/vite`). Colours, fonts and animations are tokens in `src/styles/index.css` (`bg-card`, `text-mut`, `border-line`, `text-acc`, `font-display`, ...). Day-type colours live in `src/lib/kinds.js`. Shared primitives (`Button`, `Panel`, `Bar`, `Segmented`, `Alert`) are in `src/components/ui/`. When merging classes, avoid conflicting utilities in one list (for example `text-mut` and `text-acc`): pick one with a ternary, because Tailwind's CSS order, not class order, decides which wins.

## How it works

- Everyone who opens the site gets their own progress, stored in their browser (`localStorage`). There is no server or login.
- Settings > Back up your progress exports and imports a JSON file to move progress between devices.
- Edit `src/data.js` to change the default playlist, the algomaster.io topics (`GAPS`) or the keywords used to detect which topics a playlist already covers (`GAP_KEYWORDS`).
- `VIDEO_IDS` in `src/data.js` maps lecture numbers to YouTube video IDs. Lectures without an ID open a YouTube search for the lecture title. The Setup page has a console snippet that grabs exact links for the whole playlist.

## Bring your own playlist (YouTube API proxy)

Users paste any public YouTube playlist link in Setup and choose 120, 150, 180 or 200 days. Topics the playlist doesn't cover are added automatically from algomaster.io and can't be removed.

The browser can't read playlists directly, so `api/playlist.js` (a Vercel serverless function) does it with your YouTube Data API key.

1. In Google Cloud Console create a project, enable **YouTube Data API v3**, and create an **API key**.
2. Add it as the environment variable `YT_API_KEY` (Vercel: Project Settings > Environment Variables; local: copy `.env.example` to `.env.local`).
3. `npm run dev` serves the function locally too.

Free quota is 10,000 units/day per project (resets at midnight Pacific). One playlist of ~140 videos costs about 6 units.

- **Quota exhausted:** the app tells the user and says when it resets ("in about 3h 12m" or "tomorrow around ..."). Playlists already loaded keep working.
- **Rate limit:** 10 requests/minute per IP (in-memory, so it is best effort per serverless instance).
- **Caching:** results are cached in the server instance, on Vercel's CDN (`s-maxage` 6h, shared by all users) and in each user's browser for 3 days.
- Hosts without serverless functions (GitHub Pages) can't run the proxy.

## Analytics (optional)

Set `VITE_GA_ID` (a GA4 measurement ID like `G-XXXXXXXXXX`) in `.env.local` or in Vercel's environment variables and redeploy. Without it, nothing is loaded.
Tracked: page views and a few anonymous events (`playlist_loaded`, `playlist_error`, `playlist_used`, `day_completed`, `tour_started`, `tour_ended`). No playlist links or titles, no user ids, Google signals and ad personalisation are off, and Do Not Track is respected.
