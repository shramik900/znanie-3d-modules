import os
B = os.path.expanduser("~/everest_app/assets")
html = open(f"{B}/index.html", "r", encoding="utf-8").read()
if 'id="m-hist"' not in html:
    html = html.replace('<div class="d-it" id="m-rec">', '<div class="d-it" id="m-hist">📜 История всех ответов</div>\n  <div class="d-it" id="m-rec">')
    open(f"{B}/index.html", "w", encoding="utf-8").write(html)

js = open(f"{B}/app.js", "r", encoding="utf-8").read()
fn = """
function getSavedHist(){ try{return JSON.parse(localStorage.getItem('ev_full_hist')||'[]');}catch(e){return [];} }
function pushSavedHist(e){ const a=getSavedHist(); a.unshift(e); localStorage.setItem('ev_full_hist',JSON.stringify(a.slice(0,100))); }
function renderSavedReport(title,scV,lenV,totV,stV,logA,onRetry){
  hideAll(); document.getElementById('dip').style.display='block';
  const p=Math.round((scV/lenV)*100);
  document.getElementById('dip-title').innerText=title;
  document.getElementById('scr').innerText='Верно: '+scV+' из '+lenV+' ('+p+'%)';
  document.getElementById('tot-time').innerText='⏱ Общее время: '+fmtSec(totV);
  document.getElementById('strs').innerText=stV;
  const l=document.getElementById('res-list'); l.innerHTML='';
  if(onRetry){ const rb=document.createElement('button'); rb.className='bt'; rb.style.cssText='background:#2563eb;margin-bottom:10px'; rb.innerText='🔄 Пройти этот билет заново'; rb.onclick=onRetry; l.appendChild(rb); }
  (logA||[]).forEach(it=>{
    const r=document.createElement('div'); r.className='res-item '+(it.ok?'r-ok':'r-bad');
    r.innerHTML='<div style="display:flex;justify-content:space-between;font-weight:700"><span>'+(it.ok?'✅ №':'❌ №')+it.num+'</span><span style="color:#0369a1">⏱ '+it.sec+' сек</span></div><div>'+it.q+'</div>'+(it.ok?'<div style="color:#15803d;font-weight:600">Ваш ответ: '+it.u+'</div>':'<div style="color:#b91c1c">Ваш ответ: '+it.u+'</div><div style="color:#15803d;font-weight:700">Правильно: '+it.r+'</div>');
    l.appendChild(r);
  });
}
"""
if "getSavedHist" not in js:
    open(f"{B}/app.js", "w", encoding="utf-8").write(fn + "\n" + js)
print("✅ Блок 1 готов!")
