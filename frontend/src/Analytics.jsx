import { useEffect, useState } from "react";
export default function Analytics(){
  const [data,setData]=useState(null);
  const token=localStorage.getItem("tw_token");
  useEffect(()=>{
    if(!token) return;
    fetch((import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/analytics/summary",{headers:{Authorization:"Bearer "+token}})
      .then(r=>r.ok?r.json():null).then(setData).catch(()=>{});
  },[token]);
  if(!data) return null;
  const total = Object.values(data.byCategory||{}).reduce((a,b)=>a+b,0);
  const cols = ["#A8E6CF","#FFD3B6","#FFAAA5","#FF8B94","#DCEDC1"];
  return (
    <div style={{background:"white",borderRadius:16,padding:16,margin:"12px 0",boxShadow:"0 2px 10px rgba(0,0,0,.06)",border:"2px solid #DCEDC1"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h3 style={{margin:0}}>Smart Analytics</h3>
        <span style={{background:"#FFD3B6",color:"#5a3a2a",padding:"4px 10px",borderRadius:20,fontWeight:700}}>This Month</span>
      </div>
      <div style={{display:"flex",gap:12,marginTop:12,flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:120,background:"#DCEDC1",borderRadius:12,padding:12}}><small>Total Spent</small><div style={{fontSize:22,fontWeight:800}}>Rs {total.toFixed(0)}</div></div>
        <div style={{flex:1,minWidth:120,background:"#A8E6CF",borderRadius:12,padding:12}}><small>Categories</small><div style={{fontSize:22,fontWeight:800}}>{Object.keys(data.byCategory||{}).length}</div></div>
        <div style={{flex:1,minWidth:120,background:(!data.overspendAlerts?.length?"#A8E6CF":"#FFAAA5"),borderRadius:12,padding:12}}><small>Risk</small><div style={{fontSize:18,fontWeight:800}}>{!data.overspendAlerts?.length?"Safe":"! "+data.overspendAlerts.length+" Alerts"}</div></div>
      </div>
      <div style={{marginTop:14,display:"flex",flexWrap:"wrap",gap:8}}>
        {Object.entries(data.byCategory||{}).map(([k,v],i)=>(
          <span key={k} style={{background:cols[i % cols.length],padding:"6px 10px",borderRadius:20,fontSize:13}}>{k} - <b>Rs {v.toFixed(0)}</b> - {total?Math.round(v/total*100):0}%</span>
        ))}
      </div>
      {data.overspendAlerts?.map((a,i)=>(
        <div key={i} style={{marginTop:12,background:"#FFAAA5",padding:12,borderRadius:12}}>
          <b>{a.category} will overshoot</b><br/><small>Spent Rs {a.spent} / Limit Rs {a.limit} - Projected Rs {a.projected} - {a.risk}</small>
          <div style={{height:8,background:"white",borderRadius:99,marginTop:8}}><div style={{width:Math.min(100,Math.round(a.projected/a.limit*100))+"%",height:"100%",background:"#FF8B94",borderRadius:99}} /></div>
        </div>
      ))}
    </div>
  );
}


