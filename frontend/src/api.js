import { syncQueue, queueOffline } from "./offline.js";
const API="http://localhost:8080";
export async function apiFetch(path, opts={}){
  let token=localStorage.getItem("token");
  let res=await fetch(API+path,{...opts, headers:{...(opts.headers||{}), "Content-Type":"application/json", Authorization:"Bearer "+token}});
  if(res.status===401 || res.status===403){
    const rt=localStorage.getItem("refreshToken");
    if(rt){
      const r2=await fetch(API+"/api/auth/refresh",{method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({refreshToken:rt})});
      if(r2.ok){ const d=await r2.json(); localStorage.setItem("token", d.token); token=d.token;
        res=await fetch(API+path,{...opts, headers:{...(opts.headers||{}), "Content-Type":"application/json", Authorization:"Bearer "+token}});
      }
    }
  }
  return res;
}
export async function getPage(path){
  const r=await apiFetch(path); if(!r.ok) return {content:[], totalPages:0};
  const j=await r.json(); return Array.isArray(j)?{content:j, totalPages:1}:j;
}
export async function saveTx(tx){
  if(!navigator.onLine){ queueOffline(tx); return {offline:true}; }
  return apiFetch("/api/transactions",{method:"POST", body:JSON.stringify(tx)});
}
window.addEventListener("online", ()=>{ const t=localStorage.getItem("token"); if(t) syncQueue(t); });
