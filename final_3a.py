import os
base = os.path.expanduser("~/olymp_app")
js = """
function showTab(t){
  ['tab-home','tab-goals','tab-olymp','tab-prof','v-tickets','v-quiz','v-dip','v-mod'].forEach(i=>document.getElementById(i).style.display='none');
  ['n-home','n-goals','n-olymp','n-prof'].forEach(i=>document.getElementById(i).classList.remove('act'));
  document.getElementById(t).style.display='block';
  const m={'tab-home':'n-home','tab-goals':'n-goals','tab-olymp':'n-olymp','tab-prof':'n-prof'}; if(m[t])document.getElementById(m[t]).classList.add('act');
  updStats(); if(t==='tab-home'){renderList(MAIN_SUBJS,'main-subjs');renderList(DEV_SUBJS,'dev-subjs');} if(t==='tab-goals')renderGoals(); if(t==='tab-olymp')renderOlymp();
}
function renderList(arr,cid){
  const box=document.getElementById(cid); box.innerHTML='';
  arr.forEach(s=>{
    const maxT=100; let slv=0; for(let i=0;i<maxT;i++)if(localStorage.getItem('uz50_'+s.id+'_'+i))slv++;
    const pct=Math.min(100,Math.round((slv/maxT)*100)), row=document.createElement('div'); row.className='s-row';
    row.innerHTML='<div class="s-ico" style="background:'+s.bg+'">'+s.ico+'</div><div style="flex:1"><b style="font-size:16px">'+s.name+'</b><div class="p-bar"><div class="p-fill" style="width:'+pct+'%"></div><div class="p-txt">'+slv+' / 100 билетов</div></div></div>';
    row.onclick=()=>openTickets(s.id); box.appendChild(row);
  });
}
function renderGoals(){ const d=getDaily(); document.getElementById('m-prog').innerText='Выполнено сегодня: '+d+' / 10 билетов'; document.getElementById('q-list').innerHTML='<div class="card"><b>🎯 Решить 10 билетов за день</b><div style="color:#0284c7;margin-top:4px">Прогресс: '+d+' / 10 • Награда: +50 🥚</div></div><div class="card"><b>🏎️ Пройти Математические гонки</b><div style="color:#16a34a;margin-top:4px">Награда: +15 🥚</div></div>'; }
function renderOlymp(){ const st=['📚','🔢','🌍','🇬🇧','🌷','♟️']; let g=0,h=''; ['ruslit','math','env','eng','tat','chess'].forEach((s,i)=>{const ok=localStorage.getItem('uz50_'+s+'_0');if(ok)g++;h+='<span style="opacity:'+(ok?'1':'.25')+'">'+st[i]+'</span>';}); document.getElementById('st-cnt').innerText=g+' / 6 печатей получено'; document.getElementById('st-row').innerHTML=h; }
function openTickets(sid){
  curSubj=sid; ['tab-home','tab-goals','tab-olymp','tab-prof','v-quiz','v-dip','v-mod'].forEach(i=>document.getElementById(i).style.display='none');
  document.getElementById('v-tickets').style.display='block'; const sObj=[...MAIN_SUBJS,...DEV_SUBJS].find(x=>x.id===sid)||MAIN_SUBJS;
  document.getElementById('vt-title').innerText=sObj.ico+' '+sObj.name; document.getElementById('vt-exam').innerText='🎯 ЭКЗАМЕН: '+sObj.name+' (16 случайных)';
  const g=document.getElementById('vt-grid'); g.innerHTML='';
  for(let i=0;i<100;i++){ const sv=localStorage.getItem('uz50_'+sid+'_'+i), b=document.createElement('div'); b.className='t-btn'; b.innerHTML='Билет №'+(i+1)+'<div style="font-size:11px;color:'+(sv?'#16a34a':'#64748b')+';margin-top:3px">'+(sv||'16 вопросов')+'</div>'; b.onclick=()=>startTicket(i); g.appendChild(b); }
}
"""
open(f"{base}/assets/app.js", "a", encoding="utf-8").write(js)
print("✅ Часть 3А готова!")
