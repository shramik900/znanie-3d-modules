import os, subprocess
p = os.path.expanduser("~/everest_app/assets/app.js")
js = open(p, "r", encoding="utf-8").read()

h_code = """
const hb=document.getElementById('m-hist');
if(hb)hb.onclick=()=>{
  dr.style.display='none'; const a=getSavedHist();
  if(!a.length){showExtra('📜 История ответов','<div style="text-align:center;padding:16px">Пока нет завершённых билетов. Пройди первый билет, и ответы сохранятся здесь!</div>');return;}
  let h='<div style="max-height:360px;overflow-y:auto">';
  a.forEach((it,i)=>{ h+='<div id="hr-'+i+'" style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:11px;margin-bottom:8px"><b style="color:#1e3a8a;font-size:14px">'+it.title+'</b><div style="font-size:13px;font-weight:700;color:#059669">'+it.stars+' Верно: '+it.sc+'/'+it.len+' • ⏱ '+fmtSec(it.tot)+'</div><div style="font-size:11px;color:#64748b">'+it.date+' (нажми для просмотра)</div></div>'; });
  showExtra('📜 История всех ответов',h+'</div>');
  a.forEach((it,i)=>{ const el=document.getElementById('hr-'+i); if(el)el.onclick=()=>renderSavedReport(it.title,it.sc,it.len,it.tot,it.stars,it.log,null); });
};
"""
if "m-hist" not in js:
    js = js.replace("renderMain();", h_code + "\nrenderMain();")
    open(p, "w", encoding="utf-8").write(js)

base = os.path.expanduser("~/everest_app")
out = "/sdcard/Download/Everest_3klass.apk"
for f in [f"{base}/build/unaligned.apk", out]:
    if os.path.exists(f): os.remove(f)
subprocess.run(["aapt2", "link", "-I", f"{base}/base.apk", "--manifest", f"{base}/AndroidManifest.xml", "-A", f"{base}/assets", "-o", f"{base}/build/unaligned.apk", f"{base}/build/res.zip", "--java", f"{base}/build/gen"], check=True)
subprocess.run(["zip", "-j", f"{base}/build/unaligned.apk", f"{base}/build/apk/classes.dex"], check=True)
subprocess.run(["apksigner", "sign", "--ks", f"{base}/debug.keystore", "--ks-pass", "pass:android", "--out", out, f"{base}/build/unaligned.apk"], check=True)
print("🎉 ГОТОВО! Устанавливай:", out)
