import os
w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

part1 = """
<style>
  body { background: linear-gradient(180deg, #e0f2fe 0%, #f0fdf4 50%, #fef9c3 100%) !important; padding-bottom: 76px !important; }
  .u-ov { position:fixed; inset:0; z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px; text-align:center; font-family:sans-serif; }
  .u-btn { width:100%; max-width:280px; padding:15px; border:none; border-radius:18px; background:linear-gradient(135deg,#ff416c,#ff4b2b,#f59e0b); color:#fff; font-size:17px; font-weight:800; margin-top:10px; box-shadow:0 6px 0 #be123c, 0 10px 20px rgba(244,63,94,.4); }
  .u-card { background:rgba(255,255,255,.96); border:2px solid #bae6fd; border-radius:20px; padding:13px; margin:10px; box-shadow:0 6px 16px rgba(2,132,199,.12); font-family:sans-serif; }
  .u5-nav { position:fixed; bottom:0; left:0; right:0; background:#fff; border-top:2px solid #7dd3fc; display:grid; grid-template-columns:repeat(5,1fr); padding:6px 0 8px; z-index:9500; text-align:center; font-size:10px; font-weight:800; color:#475569; }
  .u5-page { position:fixed; inset:0 0 64px 0; background:#f1f5f9; z-index:8500; overflow-y:auto; padding:14px; display:none; font-family:sans-serif; }
  .float-egg { position:fixed; right:14px; bottom:78px; width:54px; height:54px; border-radius:18px; background:linear-gradient(135deg,#ec4899,#8b5cf6,#3b82f6); border:3px solid #fde047; color:#fff; display:flex; align-items:center; justify-content:center; font-size:28px; box-shadow:0 6px 16px rgba(139,92,246,.45); z-index:9200; animation:pulseE 2s infinite; }
  @keyframes pulseE { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1) rotate(5deg)} }
  @keyframes cfFall { 0%{transform:translateY(-20px) rotate(0);opacity:1} 100%{transform:translateY(100vh) rotate(720deg);opacity:0} }
  .cf-p { position:fixed; top:-10px; font-size:24px; z-index:99999; pointer-events:none; animation:cfFall 2.2s linear forwards; }
</style>
<div id="u-login" class="u-ov" style="background:linear-gradient(180deg,#1e1b4b,#0284c7);color:#fff">
  <div style="font-size:62px;margin-bottom:8px">🐻‍❄️</div>
  <h2 style="margin:0 0 6px;color:#fde047">УМКА • 3 КЛАСС</h2>
  <p style="margin:0 0 14px;color:#e0f2fe;font-size:14px">Вход по логину (без пароля)</p>
  <input id="u-in" type="text" value="Ильдар" style="width:100%;max-width:270px;padding:14px;border-radius:16px;border:2px solid #38bdf8;font-size:18px;font-weight:800;text-align:center">
  <button class="u-btn" onclick="localStorage.setItem('u_nm',document.getElementById('u-in').value||'Ильдар');document.getElementById('u-nm-lbl').innerText=localStorage.getItem('u_nm');document.getElementById('u-login').style.display='none';document.getElementById('u-tree').style.display='flex';boom();">Войти в Умку 🚀</button>
</div>
<div id="u-tree" class="u-ov" style="display:none;background:linear-gradient(180deg,#1e1b4b 0%,#312e81 45%,#0284c7 100%);color:#fff;justify-content:space-between">
  <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
    <button onclick="document.getElementById('u-tree').style.display='none'" style="width:38px;height:38px;border-radius:50%;border:none;background:rgba(255,255,255,.2);color:#fff;font-size:20px">✕</button>
    <div style="background:rgba(255,255,255,.2);padding:6px 14px;border-radius:20px;font-weight:800">🥚 1607 • Умка</div>
    <div style="width:38px"></div>
  </div>
  <div><div style="font-size:34px;font-weight:900;text-shadow:0 3px 0 #7e22ce;line-height:1.05">🎄 ЁЛОЧКА<br><span style="color:#fde047">ПРИЗОВ</span></div><p style="margin:8px 0 0;font-size:14px;color:#e0f2fe;font-weight:700">100 билетов • Озвучка • Все предметы</p></div>
  <div style="display:flex;gap:10px;width:100%;max-width:360px">
    <div style="background:rgba(255,255,255,.15);border-radius:18px;padding:12px 6px;flex:1"><div style="font-size:40px">🐑🧶</div><div style="font-size:12px;font-weight:700">Овечка</div></div>
    <div onclick="boom();alert('🎉 Карточка открыта: 🐧 Пингвин!')" style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:12px 6px;flex:1"><div style="font-size:34px;font-weight:900">?</div><div style="background:#fff;color:#1e293b;border-radius:10px;padding:3px 6px;font-size:11px;font-weight:800;margin-top:6px">Открыть 40🥚</div></div>
    <div onclick="boom();alert('🎉 Карточка открыта: 🦁 Лев!')" style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:12px 6px;flex:1"><div style="font-size:34px;font-weight:900">?</div><div style="background:#fff;color:#1e293b;border-radius:10px;padding:3px 6px;font-size:11px;font-weight:800;margin-top:6px">Открыть 60🥚</div></div>
  </div>
  <button class="u-btn" onclick="document.getElementById('u-tree').style.display='none';boom();">Решать билеты 🚀</button>
</div>
"""
html = html.replace("<body>", "<body>\n" + part1)
html = html.replace("Эверест 3 класс", "Умка").replace("Знание", "Умка")
open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Часть 2А готова!")
