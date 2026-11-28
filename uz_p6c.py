import os, subprocess
base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
js = """
function showDip(){
  if(timerId)clearInterval(timerId); document.getElementById('v-quiz').style.display='none'; document.getElementById('v-dip').style.display='block';
  const tot=Math.max(1,Math.round((Date.now()-totalStart)/1000)), p=Math.round((sc/ls.length)*100), stars=p>=85?'⭐⭐⭐':(p>=50?'⭐⭐':'⭐'), eggs=sc*2;
  addEggs(eggs); incDaily(); if(curMode==='ticket')localStorage.setItem('uz50_'+curSubj+'_'+curTicket,stars+' '+sc+'/'+ls.length);
  const hist=getHist(); hist.unshift({title:document.getElementById('v-quiz').dataset.label,sc:sc,len:ls.length,tot:tot,stars:stars,date:new Date().toLocaleString('ru-RU'),log:historyLog}); localStorage.setItem('uz_hist',JSON.stringify(hist.slice(0,80)));
  document.getElementById('d-t').innerText=document.getElementById('v-quiz').dataset.label+' — ГОТОВО!'; document.getElementById('d-st').innerText=stars; document.getElementById('d-sc').innerText='Верно: '+sc+'/'+ls.length+' ('+p+'%) • +'+eggs+' 🥚'; document.getElementById('d-tm').innerText='🕒 Общее время: '+fmtSec(tot);
  const dl=document.getElementById('d-ls'); dl.innerHTML=''; historyLog.forEach(it=>{ const r=document.createElement('div'); r.className='res-item '+(it.ok?'r-ok':'r-bad'); r.innerHTML='<b>'+(it.ok?'✅ №':'❌ №')+it.num+' (⏱ '+it.sec+'с)</b><div>'+it.q+'</div>'+(it.ok?'<div style="color:#15803d">Ответ: '+it.u+'</div>':'<div style="color:#b91c1c">Твой: '+it.u+'</div><div style="color:#15803d">Верно: '+it.r+'</div>'); dl.appendChild(r); });
}
document.getElementById('n-home').onclick=()=>showTab('tab-home'); document.getElementById('n-goals').onclick=()=>showTab('tab-goals'); document.getElementById('n-olymp').onclick=()=>showTab('tab-olymp'); document.getElementById('n-prof').onclick=()=>showTab('tab-prof');
document.getElementById('vt-back').onclick=()=>showTab('tab-home'); document.getElementById('vt-exam').onclick=startExam; document.getElementById('q-ex').onclick=()=>showTab('tab-home'); document.getElementById('d-ok').onclick=()=>showTab('tab-home'); document.getElementById('q-btn').onclick=checkAns;
document.getElementById('btn-tree').onclick=()=>{updStats();document.getElementById('tree-scr').style.display='flex';}; document.getElementById('close-tree').onclick=()=>{document.getElementById('tree-scr').style.display='none';}; document.getElementById('tree-go').onclick=()=>{document.getElementById('tree-scr').style.display='none';showTab('tab-home');};
document.getElementById('g1').onclick=()=>{if(getEggs()>=40){addEggs(-40);alert('🎉 Персонаж: 🐧 Пингвин!');}else alert('Нужно 40 🥚!');}; document.getElementById('g2').onclick=()=>{if(getEggs()>=60){addEggs(-60);alert('🎉 Персонаж: 🦁 Лев!');}else alert('Нужно 60 🥚!');};
document.getElementById('btn-hw').onclick=()=>launch(getPool('all').sort(()=>Math.random()-.5).slice(0,16),'exam','🎯 Общий экзамен'); document.getElementById('btn-znanie').onclick=()=>launch(getPool('all').sort(()=>Math.random()-.5).slice(0,16),'exam','🎒 Домашка • Знание'); document.getElementById('btn-olymp-go').onclick=()=>launch(getPool('all').sort(()=>Math.random()-.5).slice(0,16),'exam','🏆 Олимпиада'); document.getElementById('btn-pet').onclick=()=>{document.getElementById('pet-st').innerText='Гриша рад! +5 🥚';addEggs(5);};
document.getElementById('btn-err').onclick=()=>{const m=getErr();if(!m.length){alert('Ошибок нет!');return;}launch(m.slice(),'mistakes','❌ Ошибки');};
document.getElementById('btn-hist').onclick=()=>{const a=getHist();let h=a.length?'':'<p>История пуста.</p>';a.forEach(it=>{h+='<div style="border:1px solid #cbd5e1;border-radius:10px;padding:8px;margin-bottom:6px"><b>'+it.title+'</b><div>'+it.stars+' '+it.sc+'/'+it.len+' • 🕒 '+fmtSec(it.tot)+'</div></div>';});document.getElementById('m-t').innerText='📜 История (Знание)';document.getElementById('m-b').innerHTML=h;document.getElementById('tab-prof').style.display='none';document.getElementById('v-mod').style.display='block';};
document.getElementById('btn-parent').onclick=()=>{document.getElementById('m-t').innerText='👤 Родителю';document.getElementById('m-b').innerHTML='<p>Ученик: <b>'+(localStorage.getItem('uz_user')||'Ильдар')+'</b></p><button id="p-rst" class="bt-red">🔄 Сбросить все ответы</button>';['tab-home','tab-goals','tab-olymp','tab-prof'].forEach(i=>document.getElementById(i).style.display='none');document.getElementById('v-mod').style.display='block';document.getElementById('p-rst').onclick=()=>{localStorage.clear();alert('Сброшено!');showTab('tab-home');};};
document.getElementById('m-cl').onclick=()=>showTab('tab-home');
const ap=document.getElementById('ico-pick'); ['🐻‍❄️','🦖','🦁','🚀','🤖'].forEach(em=>{const s=document.createElement('span');s.innerText=em;s.onclick=()=>{localStorage.setItem('uz_ava',em);updStats();};ap.appendChild(s);});
document.getElementById('log-btn').onclick=()=>{const v=(document.getElementById('log-in').value||'Ильдар').trim();localStorage.setItem('uz_user',v);document.getElementById('login-scr').style.display='none';updStats();document.getElementById('tree-scr').style.display='flex';};
document.getElementById('btn-out').onclick=()=>{document.getElementById('login-scr').style.display='flex';};
showTab('tab-home');
"""
open(f"{base}/assets/app.js", "a", encoding="utf-8").write(js)

out = "/sdcard/Download/Umka_Znanie.apk"
for p in [f"{base}/build/unaligned.apk", out]:
    if os.path.exists(p): os.remove(p)
subprocess.run(["aapt2", "link", "-I", f"{base}/base.apk", "--manifest", f"{base}/AndroidManifest.xml", "-A", f"{base}/assets", "-o", f"{base}/build/unaligned.apk", f"{base}/build/res.zip", "--java", f"{base}/build/gen"], check=True)
subprocess.run(["zip", "-j", f"{base}/build/unaligned.apk", f"{base}/build/apk/classes.dex"], check=True)
subprocess.run(["apksigner", "sign", "--ks", f"{base}/debug.keystore", "--ks-pass", "pass:android", "--out", out, f"{base}/build/unaligned.apk"], check=True)
print("🎉 ГОТОВО! Устанавливай:", out)
