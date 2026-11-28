import os
base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
js = """
function openTickets(sid){
  curSubj=sid; ['tab-home','tab-goals','tab-olymp','tab-prof','v-quiz','v-dip','v-mod'].forEach(i=>document.getElementById(i).style.display='none');
  document.getElementById('v-tickets').style.display='block'; const sObj=[...MAIN_SUBJS,...DEV_SUBJS].find(x=>x.id===sid)||MAIN_SUBJS;
  document.getElementById('vt-title').innerText=sObj.ico+' '+sObj.name; document.getElementById('vt-exam').innerText='🎯 ЭКЗАМЕН: '+sObj.name+' (16 случайных)';
  const g=document.getElementById('vt-grid'); g.innerHTML=''; const maxT=Math.max(1,Math.floor(getPool(sid).length/16));
  for(let i=0;i<maxT;i++){ const sv=localStorage.getItem('uz50_'+sid+'_'+i), b=document.createElement('div'); b.className='t-btn'; b.innerHTML='Билет №'+(i+1)+'<div style="font-size:11px;color:'+(sv?'#16a34a':'#64748b')+';margin-top:3px">'+(sv||'16 вопросов')+'</div>'; b.onclick=()=>startTicket(i); g.appendChild(b); }
}
function launch(qs,m,l){ curMode=m; ls=qs; ix=0; sc=0; historyLog=[]; totalStart=Date.now(); ['tab-home','tab-goals','tab-olymp','tab-prof','v-tickets','v-dip','v-mod'].forEach(i=>document.getElementById(i).style.display='none'); document.getElementById('v-quiz').style.display='block'; document.getElementById('v-quiz').dataset.label=l; renderQ(); }
function startTicket(ti){ curTicket=ti; launch(getPool(curSubj).slice(ti*16,ti*16+16),'ticket','Билет №'+(ti+1)); }
function startExam(){ launch(getPool(curSubj).sort(()=>Math.random()-.5).slice(0,16),'exam','🎯 Экзамен'); }
"""
open(f"{base}/assets/app.js", "a", encoding="utf-8").write(js)
print("✅ Часть 6А готова!")
