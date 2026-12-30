import { syncQueue, queueOffline } from "./offline.js";
const API = import.meta.env.VITE_API_URL || "http://localhost:8080";
function headers(token, extra = {}) {
  const h = { ...extra, "Content-Type": "application/json" };
  if (token) h.Authorization = "Bearer " + token;
  return h;
}
export async function apiFetch(path, opts = {}) {
  let token = localStorage.getItem("tw_token");
  let res = await fetch(API + path, { ...opts, headers: headers(token, opts.headers) });
  if ((res.status === 401 || res.status === 403) && !path.includes("/api/auth/")) {
    const rt = localStorage.getItem("refreshToken");
    if (rt) {
      const r2 = await fetch(API + "/api/auth/refresh", { method: "POST", headers: headers(null), body: JSON.stringify({ refreshToken: rt }) });
      if (r2.ok) {
        const d = await r2.json();
        localStorage.setItem("tw_token", d.token);
        if (d.refreshToken) localStorage.setItem("refreshToken", d.refreshToken);
        res = await fetch(API + path, { ...opts, headers: headers(d.token, opts.headers) });
      } else {
        localStorage.removeItem("tw_token");
        localStorage.removeItem("refreshToken");
      }
    }
  }
  return res;
}
export async function getPage(path) {
  try {
    const r = await apiFetch(path);
    if (!r.ok) return { content: [], totalPages: 0 };
    const j = await r.json();
    return Array.isArray(j) ? { content: j, totalPages: 1 } : j;
  } catch { return { content: [], totalPages: 0 }; }
}
export async function saveTx(tx) {
  if (!navigator.onLine) { queueOffline(tx); return { offline: true }; }
  try { return await apiFetch("/api/transactions", { method: "POST", body: JSON.stringify(tx) }); }
  catch { queueOffline(tx); return { offline: true }; }
}
window.addEventListener("online", () => { const t = localStorage.getItem("tw_token"); if (t) syncQueue(t); });

