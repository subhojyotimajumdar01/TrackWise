const KEY='trackwise_offline_queue';
export function queueOffline(tx){ const q=JSON.parse(localStorage.getItem(KEY)||'[]'); q.push({...tx, _offline:true, _ts:Date.now()}); localStorage.setItem(KEY, JSON.stringify(q)); }
export function getQueue(){ return JSON.parse(localStorage.getItem(KEY)||'[]'); }
export async function syncQueue(token){
  const q=getQueue(); if(!q.length) return 0;
  if(!navigator.onLine) return 0;
  let ok=0;
  for(const item of q){
    try{ const r=await fetch('http://localhost:8080/api/transactions',{method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token}, body:JSON.stringify(item)}); if(r.ok) ok++; }catch(e){}
  }
  if(ok===q.length) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, JSON.stringify(q.slice(ok)));
  return ok;
}
export function saveTxOfflineOrOnline(tx, token){
  if(!navigator.onLine){ queueOffline(tx); return {offline:true}; }
  return fetch('http://localhost:8080/api/transactions',{method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token}, body:JSON.stringify(tx)});
}
window.addEventListener('online', ()=>{ const t=localStorage.getItem('token'); if(t) syncQueue(t).then(n=>console.log('Synced '+n+' offline tx')); });
