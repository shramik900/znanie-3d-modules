import os
p = os.path.expanduser("~/everest_app/assets/app.js")
js = open(p, "r", encoding="utf-8").read()

old_st = "function startTicket(ti){ curTicket=ti; launch(pickUnique16(curSubj, ti*16),'ticket','Билет №'+(ti+1)); }"
new_st = """function startTicket(ti){
  curTicket=ti; const dk='ev50_log_'+curSubj+'_'+ti; const sd=localStorage.getItem(dk);
  if(sd){ try{ const d=JSON.parse(sd); renderSavedReport('Билет №'+(ti+1)+' (Сохранённый)',d.sc,d.len,d.tot,d.stars,d.log,()=>{localStorage.removeItem(dk);localStorage.removeItem('ev50_prog_'+curSubj+'_'+ti);startTicket(ti);}); return; }catch(e){} }
  const qs=pickUnique16(curSubj,ti*16); launch(qs,'ticket','Билет №'+(ti+1));
  const sp=localStorage.getItem('ev50_prog_'+curSubj+'_'+ti);
  if(sp){ try{ const pr=JSON.parse(sp); if(pr.ix>0&&pr.ix<qs.length){ix=pr.ix;sc=pr.sc;historyLog=pr.log||[];renderQ();} }catch(e){} }
}"""

old_push = "historyLog.push({num:ix+1,q:it.q,ok:ok,sec:spent,u:uAns,r:rAns});"
new_push = old_push + "\n  if(curMode==='ticket')localStorage.setItem('ev50_prog_'+curSubj+'_'+curTicket,JSON.stringify({ix:ix+1,sc:sc,log:historyLog}));"

old_end = "if(curMode==='ticket')localStorage.setItem('ev50_'+curSubj+'_'+curTicket,stars+' '+sc+'/16');"
new_end = """const sObjN=SUBJS.find(x=>x.id===curSubj);
  const fTitle=(sObjN?sObjN.name+' • ':'')+document.getElementById('quiz').dataset.label;
  if(curMode==='ticket'){ localStorage.setItem('ev50_'+curSubj+'_'+curTicket,stars+' '+sc+'/16'); localStorage.setItem('ev50_log_'+curSubj+'_'+curTicket,JSON.stringify({sc:sc,len:ls.length,tot:totalSec,stars:stars,log:historyLog})); localStorage.removeItem('ev50_prog_'+curSubj+'_'+curTicket); }
  pushSavedHist({title:fTitle,sc:sc,len:ls.length,tot:totalSec,stars:stars,date:new Date().toLocaleString('ru-RU'),log:historyLog});"""

if old_st in js: js = js.replace(old_st, new_st)
if "ev50_prog_" not in js and old_push in js: js = js.replace(old_push, new_push)
if "ev50_log_" not in js and old_end in js: js = js.replace(old_end, new_end)
open(p, "w", encoding="utf-8").write(js)
print("✅ Блок 2 готов!")
