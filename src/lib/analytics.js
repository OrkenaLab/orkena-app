// Google Analytics 4, loaded only when VITE_GA_ID is set (production builds on Vercel).
// Privacy: no user ids, no playlist titles or links, no personal data. Only page paths and a few anonymous counts.
// Respects the browser's Do Not Track setting.
const ID = import.meta.env.VITE_GA_ID;
let ready = false;

const dnt = () => typeof navigator !== "undefined" && (navigator.doNotTrack === "1" || window.doNotTrack === "1");

export function initAnalytics() {
  if (ready || !ID || dnt() || typeof document === "undefined") return;
  ready = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", ID, {
    send_page_view: false, // we send page views ourselves on every route change
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`;
  document.head.appendChild(s);
}

export function trackPage(path) {
  if (ready) window.gtag("event", "page_view", { page_path: path, page_location: window.location.origin + path, page_title: document.title });
}

export function track(name, params) {
  if (ready) window.gtag("event", name, params || {});
}
