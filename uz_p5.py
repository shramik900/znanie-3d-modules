import os
base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
js1 = """const MAIN_SUBJS = [
  {id:'ruslit', name:'Русский язык и Литература', ico:'📚', bg:'#fee2e2'},
  {id:'rus', name:'Русский язык', ico:'✍️', bg:'#ffe4e6'},
  {id:'lit', name:'Литература', ico:'📖', bg:'#ede9fe'},
  {id:'math', name:'Математика', ico:'🔢', bg:'#e0f2fe'},
  {id:'env', name:'Окружающий мир', ico:'🌍', bg:'#dcfce7'},
  {id:'eng', name:'Английский язык', ico:'🇬🇧', bg:'#fef3c7'},
  {id:'tat', name:'Татарский язык', ico:'🌷', bg:'#ccfbf1'}
];
const DEV_SUBJS = [
  {id:'races', name:'Математические гонки', ico:'🏎️', bg:'#fee2e2'},
  {id:'beasts', name:'Английский со зверятами', ico:'🦊', bg:'#fef3c7'},
  {id:'keepers', name:'Хранители слов', ico:'🧙‍♂️', bg:'#ede9fe'},
  {id:'chess', name:'Шахматы', ico:'♟️', bg:'#dcfce7'},
  {id:'fin', name:'Финансовая грамотность', ico:'💳', bg:'#e0f2fe'},
  {id:'prog', name:'Программирование', ico:'💻', bg:'#f3e8ff'},
  {id:'logic', name:'Логика и смекалка', ico:'🧠', bg:'#fef9c3'}
];
let curSubj='ruslit', curMode='ticket', curTicket=0, ls=[], ix=0, sc=0, sl=[], cubeOrder=[], ck=false, qStart=0, totalStart=0, timerId=null, historyLog=[];
function todayKey(){ return 'uz_day_' + new Date().toISOString().slice(0,10); }
function getEggs(){ return Number(localStorage.getItem('uz_eggs') || 1607); }
function addEggs(n){ localStorage.setItem('uz_eggs', getEggs() + n); updStats(); }
function getDaily(){ return Number(localStorage.getItem(todayKey()) || 0); }
function incDaily(){ const n=getDaily()+1; localStorage.setItem(todayKey(),n); if(n===1)localStorage.setItem('uz_st',Number(localStorage.getItem('uz_st')||0)+1); updStats(); }
function getErr(){ try{return JSON.parse(localStorage.getItem('uz_err')||'[]');}catch(e){return [];} }
function saveErr(a){ localStorage.setItem('uz_err',JSON.stringify(a)); }
function getHist(){ try{return JSON.parse(localStorage.getItem('uz_hist')||'[]');}catch(e){return [];} }
function fmtSec(s){ return s<60 ? s+' сек' : Math.floor(s/60)+' мин '+(s%60)+' сек'; }
function updStats(){
  const e=getEggs(), d=getDaily(), st=Number(localStorage.getItem('uz_st')||0), nm=localStorage.getItem('uz_user')||'Ильдар';
  document.getElementById('top-eggs').innerText=e; document.getElementById('t-eggs').innerText=e; document.getElementById('l-pts').innerText=e+' 🥚';
  document.getElementById('d-goal').innerText='Цель дня: '+d+' / 10 билетов'; document.getElementById('d-streak').innerText='🔥 '+st+' дн.';
  document.getElementById('err-c').innerText=getErr().length; document.getElementById('u-name').innerText=nm; document.getElementById('p-title').innerText=nm;
  document.getElementById('p-ava').innerText=localStorage.getItem('uz_ava')||'🐻‍❄️';
}
function getPool(sid){
  let raw=[];
  if(sid==='ruslit'){ const r=(window.DB&&window.DB.rus)||(window.DB&&window.DB.ruslit)||[], l=(window.DB&&window.DB.lit)||[], mx=Math.max(r.length,l.length); for(let i=0;i<mx;i++){if(r[i])raw.push(r[i]);if(l[i])raw.push(l[i]);} }
  else if(sid==='all'){ ['ruslit','rus','lit','math','env','eng','tat'].forEach(k=>{if(window.DB&&window.DB[k])raw=raw.concat(window.DB[k]);}); }
  else { raw=((window.DB&&window.DB[sid])||[]).slice(); }
  const seen=new Set(); return raw.filter(q=>{const k=(q.q||'').replace(/\\s*\\(№\\d+\\)/g,'').trim();if(!k||seen.has(k))return false;seen.add(k);return true;});
}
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
    const maxT=Math.max(1,Math.floor(getPool(s.id).length/16)); let slv=0; for(let i=0;i<maxT;i++)if(localStorage.getItem('uz50_'+s.id+'_'+i))slv++;
    const pct=Math.min(100,Math.round((slv/maxT)*100)), row=document.createElement('div'); row.className='s-row';
    row.innerHTML='<div class="s-ico" style="background:'+s.bg+'">'+s.ico+'</div><div style="flex:1"><b style="font-size:16px">'+s.name+'</b><div class="p-bar"><div class="p-fill" style="width:'+pct+'%"></div><div class="p-txt">'+slv+' / '+maxT+' билетов</div></div></div>';
    row.onclick=()=>openTickets(s.id); box.appendChild(row);
  });
}
function renderGoals(){ const d=getDaily(); document.getElementById('m-prog').innerText='Выполнено сегодня: '+d+' / 10 билетов'; document.getElementById('q-list').innerHTML='<div class="card"><b>🎯 Решить 10 билетов за день</b><div style="color:#0284c7;margin-top:4px">Прогресс: '+d+' / 10 • Награда: +50 🥚</div></div><div class="card"><b>🏎️ Пройти Математические гонки</b><div style="color:#16a34a;margin-top:4px">Награда: +15 🥚</div></div>'; }
function renderOlymp(){ const st=['📚','🔢','🌍','🇬🇧','🌷','♟️']; let g=0,h=''; ['ruslit','math','env','eng','tat','chess'].forEach((s,i)=>{const ok=localStorage.getItem('uz50_'+s+'_0');if(ok)g++;h+='<span style="opacity:'+(ok?'1':'.25')+'">'+st[i]+'</span>';}); document.getElementById('st-cnt').innerText=g+' / 6 печатей получено'; document.getElementById('st-row').innerHTML=h; }
"""
open(f"{base}/assets/app.js", "w", encoding="utf-8").write(js1)
print("✅ Блок 5 готов!")
