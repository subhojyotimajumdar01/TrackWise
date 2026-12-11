let ctx = null;
function getCtx(){
  if(!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if(ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function playClick(){
  try{
    const ac = getCtx();
    const t = ac.currentTime;
    // Soft pleasant pop - 2 notes, low volume
    const o1 = ac.createOscillator();
    const g1 = ac.createGain();
    o1.type = "sine";
    o1.frequency.setValueAtTime(880, t);
    o1.frequency.exponentialRampToValueAtTime(1320, t + 0.08);
    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o1.connect(g1); g1.connect(ac.destination);
    o1.start(t); o1.stop(t + 0.16);
    const o2 = ac.createOscillator();
    const g2 = ac.createGain();
    o2.type = "sine";
    o2.frequency.setValueAtTime(1760, t);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.05, t + 0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o2.connect(g2); g2.connect(ac.destination);
    o2.start(t); o2.stop(t + 0.13);
  }catch(e){}
}
export function playSuccess(){
  try{
    const ac = getCtx();
    const t = ac.currentTime;
    [523.25, 659.25, 783.99].forEach((f,i)=>{
      const o = ac.createOscillator(); const g = ac.createGain();
      o.type = "sine"; o.frequency.value = f;
      const st = t + i*0.08;
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.1, st + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.25);
      o.connect(g); g.connect(ac.destination); o.start(st); o.stop(st + 0.26);
    });
  }catch(e){}
}
// Auto-attach to ALL clicks - buttons, tabs, icons
if(typeof window !== "undefined" && !window.__tw_sound){
  window.__tw_sound = true;
  document.addEventListener("click", (e)=>{
    const el = e.target.closest("button, a, select, input[type=submit], .row, .tab");
    if(el) playClick();
    const addBtn = e.target.closest("button[type=submit]");
    if(addBtn) setTimeout(playSuccess, 120);
  });
}
