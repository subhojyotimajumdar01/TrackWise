const KEY = 'trackwise_offline_queue';
const API = import.meta.env.VITE_API_URL || 'http://localhost:8080';
export function queueOffline(tx) { const q = getQueue(); q.push({ ...tx, _offline: true, _ts: Date.now() }); localStorage.setItem(KEY, JSON.stringify(q)); }
export function getQueue() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } }
export async function syncQueue(token) {
  const q = getQueue();
  if (!q.length || !navigator.onLine || !token) return 0;
  const left = [];
  let ok = 0;
  for (const item of q) {
    const { _offline, _ts, ...tx } = item;
    try {
      const r = await fetch(API + '/api/transactions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(tx) });
      if (r.ok) ok++; else left.push(item);
    } catch { left.push(item); }
  }
  if (left.length) localStorage.setItem(KEY, JSON.stringify(left)); else localStorage.removeItem(KEY);
  return ok;
}
export async function saveTxOfflineOrOnline(tx, token) {
  if (!navigator.onLine) { queueOffline(tx); return { offline: true }; }
  try { return await fetch(API + '/api/transactions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(tx) }); }
  catch { queueOffline(tx); return { offline: true }; }
}

