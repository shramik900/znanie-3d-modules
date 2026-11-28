import os
base = os.path.expanduser("~/olymp_app")
js = """
function launch(qs,m,l){ curMode=m; ls=qs; ix=0; sc=0; historyLog=[]; totalStart=Date.now(); ['tab-home','tab-goals','tab-olymp','tab-prof','v-tickets','v-dip','v-mod'].forEach(i=>document.getElementById(i).style.display='none'); document.getElementById('v-quiz').style.display='block'; document.getElementById('v-quiz').dataset.label=l; renderQ(); }
function startTicket(ti){ curTicket=ti; launch(build100Pool(curSubj).slice(ti*16,ti*16+16),'ticket','Билет №'+(ti+1)); }
function startExam(){ launch(build100Pool(curSubj).sort(()=>Math.random()-.5).slice(0,16),'exam','🎯 Экзамен'); }
function renderQ(){
  ck=false; sl=[]; cubeOrder=[]; qStart=Date.now(); if(timerId)clearInterval(timerId);
  function uT(){ const qS=Math.floor((Date.now()-qStart)/1000),tS=Math.floor((Date.now()-totalStart)/1000); document.getElementById('q-tm').innerText='⏱ '+qS+'с | 🕒 '+String(Math.floor(tS/60)).padStart(2,'0')+':'+String(tS%60).padStart(2,'0'); }
  uT(); timerId=setInterval(()=>{if(!ck)uT();},500); const it=ls[ix];
  document.getElementById('q-cnt').innerText=document.getElementById('v-quiz').dataset.label+' • '+(ix+1)+'/'+ls.length;
  document.getElementById('q-pb').style.width=((ix/ls.length)*100)+'%';
  document.getElementById('q-art').innerHTML=it.art==='pic'?'<div style="background:'+(it.bg||'#fef3c7')+';height:100%;display:flex;align-items:center;justify-content:center;gap:12px"><span style="font-size:46px">'+(it.ico||'🎯')+'</span><b style="font-size:22px">'+(it.lbl||'')+'</b></div>':'<div style="background:#e0f2fe;height:100%;display:flex;align-items:center;justify-content:center;gap:10px"><span style="font-size:40px">'+(it.art==='math'?'🧮':'🏔️')+'</span><b style="font-size:14px">'+(it.b||'')+'</b></div>';
  document.getElementById('q-bg').innerText=it.b||'Задание'; document.getElementById('q-txt').innerText=it.q; document.getElementById('q-ht').style.display='none'; document.getElementById('q-btn').innerText='Проверить ответ';
  const ar=document.getElementById('q-ops'); ar.innerHTML='';
  const dB=document.createElement('button'); dB.type='button'; dB.innerText='📝 Черновик для решения'; dB.style.cssText='width:100%;padding:7px;border-radius:10px;border:1.5px dashed #3b82f6;background:#eff6ff;color:#1d4ed8;font-weight:700;font-size:12px;margin-bottom:8px';
  const dA=document.createElement('textarea'); dA.rows=2; dA.placeholder='Запиши действия...'; dA.style.cssText='display:none;width:100%;padding:8px;border-radius:10px;border:1.5px solid #93c5fd;margin-bottom:8px';
  dB.onclick=()=>{dA.style.display=dA.style.display==='block'?'none':'block';}; ar.appendChild(dB); ar.appendChild(dA);
  if(it.t==='s'||it.t==='m'){ it.o.split('|').forEach((tx,i)=>{ const b=document.createElement('button'); b.className='op'; b.innerText=tx; b.onclick=()=>{if(ck)return;sl=[String(i)];document.querySelectorAll('.op').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');}; ar.appendChild(b); }); }
  else if(it.t==='c'){ const aB=document.createElement('div');aB.className='c-ans';const pB=document.createElement('div');pB.className='c-pool';const items=it.o.split('|'); function dC(){aB.innerHTML='';pB.innerHTML='';cubeOrder.forEach((idx,pos)=>{const c=document.createElement('div');c.className='cube ans-c';c.innerText=items[idx];c.onclick=()=>{if(ck)return;cubeOrder.splice(pos,1);dC();};aB.appendChild(c);});items.forEach((txt,idx)=>{const c=document.createElement('div');c.className='cube'+(cubeOrder.includes(idx)?' used':'');c.innerText=txt;c.onclick=()=>{if(ck||cubeOrder.includes(idx))return;cubeOrder.push(idx);dC();};pB.appendChild(c);});} ar.appendChild(aB);ar.appendChild(pB);dC(); }
  else { const ip=document.createElement('input'); ip.id='ut'; ip.className='in'; ip.placeholder='Напиши ответ...'; ar.appendChild(ip); }
}
function checkAns(){
  if(ck){ ix++; ix<ls.length?renderQ():showDip(); return; }
  const it=ls[ix]; let ok=false,uA='',rA=''; const rk=String(it.a!==undefined?it.a:(it.k||'0'));
  if(it.t==='s'){if(!sl.length)return;ok=(String(sl)===rk);const o=it.o.split('|');uA=o[Number(String(sl))];rA=o[Number(rk)];}
  else if(it.t==='c'){const o=it.o.split('|');if(cubeOrder.length<o.length)return;uA=cubeOrder.map(i=>o[i]).join(' ');rA=rk;ok=(uA===rA);}
  else {const raw=(document.getElementById('ut').value||'').trim(),v=raw.toLowerCase().replace(/ё/g,'е');if(!v)return;ok=rk.split('|').some(x=>x.trim().toLowerCase().replace(/ё/g,'е')===v);uA=raw;rA=rk.split('|');}
  ck=true; if(timerId)clearInterval(timerId); const sp=Math.max(1,Math.round((Date.now()-qStart)/1000));
  if(ok){sc++;if(curMode==='mistakes')saveErr(getErr().filter(x=>x.q!==it.q));}else{const m=getErr();if(!m.some(x=>x.q===it.q)){m.push(it);saveErr(m);}}
  historyLog.push({num:ix+1,q:it.q,ok:ok,sec:sp,u:uA,r:rA});
  if(it.t==='s')document.querySelectorAll('.op').forEach((b,i)=>{const s=String(i);if(s===rk)b.classList.add('ok');else if(sl.includes(s))b.classList.add('bad');});
  const h=document.getElementById('q-ht'); h.style.display='block'; h.style.background=ok?'#dcfce7':'#fee2e2'; h.style.color=ok?'#166534':'#991b1b'; h.innerHTML='<b>'+(ok?'✅ Верно! ('+sp+'с)':'❌ Ошибка ('+sp+'с).')+'</b> '+(it.e||'');
  document.getElementById('q-btn').innerText=(ix+1<ls.length)?'Следующий ➔':'Итоги 🏆';
}
"""
open(f"{base}/assets/app.js", "a", encoding="utf-8").write(js)
print("✅ Часть 3Б готова!")
