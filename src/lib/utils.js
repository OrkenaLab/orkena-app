// Progress is saved in this browser only (localStorage). Every visitor gets their own copy.
export const store = {
  async get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  async set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};

/* ---------- DATE HELPERS ---------- */
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
export const dayDiff = (a, b) => Math.round((Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 86400000);
export const fmt = (d) => d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });


/* ---------- CLASS HELPER ---------- */
export const cn = (...a) => a.filter(Boolean).join(" ");
