import os

B = os.path.expanduser("~/everest_app/assets")
os.makedirs(B, exist_ok=True)

html = """<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>
*{box-sizing:border-box;font-family:sans-serif;-webkit-tap-highlight-color:transparent}
body{margin:0;min-height:100vh;background:linear-gradient(180deg,#0f172a 0%,#1e293b 50%,#334155 100%);color:#fff;display:flex;flex-direction:column;align-items:center;transition:background .3s}
body.th-rus{background:linear-gradient(180deg,#4c0519 0%,#881337 50%,#be123c 100%)}
body.th-lit{background:linear-gradient(180deg,#2e1065 0%,#4c1d95 50%,#6d28d9 100%)}
body.th-math{background:linear-gradient(180deg,#0c4a6e 0%,#0369a1 50%,#0284c7 100%)}
body.th-env{background:linear-gradient(180deg,#064e3b 0%,#047857 50%,#059669 100%)}
body.th-eng{background:linear-gradient(180deg,#7c2d12 0%,#b45309 50%,#d97706 100%)}
body.th-art{background:linear-gradient(180deg,#134e4a 0%,#0f766e 50%,#0d9488 100%)}
.hd{width:100%;padding:10px 14px;background:rgba(0,0,0,.35);border-bottom:1px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:20}
.burger{width:42px;height:42px;border-radius:12px;background:#f59e0b;border:none;color:#fff;font-size:22px;font-weight:900}
.hd-t{text-align:center;flex:1}.hd-t h1{margin:0;font-size:18px;color:#ffd700}.hd-t p{margin:2px 0 0;font-size:11px;color:#e2e8f0}
.dr-bg{position:fixed;inset:0;background:rgba(0,0,0,.65);display:none;z-index:50}
.dr{position:fixed;top:0;left:0;bottom:0;width:280px;max-width:82vw;background:#0f172a;border-right:2px solid #f59e0b;padding:16px;display:flex;flex-direction:column;gap:9px;overflow-y:auto}
.d-it{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:12px;font-size:14px;font-weight:700;color:#fff}
.ct{width:100%;max-width:480px;padding:14px}
.subj-cd{border-radius:20px;padding:14px;display:flex;align-items:center;gap:14px;border:1.5px solid rgba(255,255,255,.28);margin-bottom:11px;box-shadow:0 6px 16px rgba(0,0,0,.25)}
.subj-cd:active{transform:scale(.97)}
.s-ico{width:54px;height:54px;border-radius:15px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0}
.t-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px;max-height:66vh;overflow-y:auto;padding-right:2px}
.t-btn{background:rgba(255,255,255,.16);border:1.5px solid rgba(255,255,255,.28);border-radius:15px;padding:12px 8px;text-align:center;color:#fff;font-weight:700;font-size:14px}
.t-sub{font-size:11px;color:#fde047;margin-top:3px}
.bx{background:#fff;color:#1e293b;border-radius:24px;padding:16px;display:none;box-shadow:0 14px 32px rgba(0,0,0,.4)}
.pw{background:#e2e8f0;height:9px;border-radius:99px;overflow:hidden;margin-bottom:10px}
.pb{height:100%;background:linear-gradient(90deg,#38bdf8,#2563eb);width:0%}
.q-art{width:100%;height:88px;border-radius:16px;margin-bottom:10px;overflow:hidden;border:2px solid #e0f2fe}
.bg{display:inline-block;background:#dbeafe;color:#1d4ed8;font-size:11px;font-weight:700;padding:4px 10px;border-radius:12px;margin-bottom:6px}
.qt{font-size:16px;font-weight:700;line-height:1.38;margin-bottom:12px;color:#0f172a}
.op{width:100%;text-align:left;padding:12px 14px;margin-bottom:8px;border-radius:14px;border:2px solid #e2e8f0;background:#f8fafc;font-size:15px;font-weight:600;color:#1e293b}
.op.sel{border-color:#2563eb;background:#eff6ff;color:#1d4ed8}
.op.ok{border-color:#16a34a;background:#dcfce7;color:#15803d}
.op.bad{border-color:#dc2626;background:#fee2e2;color:#b91c1c}
.in{width:100%;padding:13px;border-radius:14px;border:2px solid #94a3b8;font-size:16px;margin-bottom:10px}
.cubes-ans{min-height:48px;background:#f1f5f9;border:2px dashed #94a3b8;border-radius:14px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.cubes-pool{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px}
.cube{background:linear-gradient(135deg,#3b82f6,#1d4ed8);color:#fff;padding:9px 13px;border-radius:12px;font-weight:800;font-size:15px;box-shadow:0 3px 6px rgba(0,0,0,.2)}
.cube.used{opacity:.3}
.cube.ans-c{background:linear-gradient(135deg,#f59e0b,#d97706)}
.bt{width:100%;padding:14px;border:none;border-radius:15px;background:linear-gradient(90deg,#f59e0b,#ea580c);color:#fff;font-size:16px;font-weight:700;margin-top:6px}
.ht{font-size:13px;padding:10px;border-radius:13px;margin-top:10px;display:none;line-height:1.35}
.dp{display:none;background:#fff;color:#1e293b;border-radius:24px;padding:16px;border:4px solid #f59e0b}
.res-list{max-height:320px;overflow-y:auto;margin-top:8px}
.res-item{padding:9px;border-radius:11px;margin-bottom:7px;font-size:12.5px;border-left:5px solid #ccc;background:#f8fafc}
.r-ok{border-left-color:#16a34a;background:#f0fdf4}.r-bad{border-left-color:#dc2626;background:#fef2f2}
</style></head><body>

<div class="hd">
  <button class="burger" id="open-drawer">☰</button>
  <div class="hd-t"><h1>🏔 ЭВЕРЕСТ • 3 КЛАСС</h1><p>Все предметы • 50 билетов × 16 вопросов</p></div>
  <div style="width:42px"></div>
</div>

<div class="dr-bg" id="dr-bg"><div class="dr">
  <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:8px">
    <b style="color:#ffd700;font-size:17px">🏔 Меню Эвереста</b><span id="close-dr" style="font-size:20px;padding:4px 8px">✕</span>
  </div>
  <div class="d-it" id="m-home">🏠 Все предметы (Главная)</div>
  <div class="d-it" id="m-mega-exam" style="background:linear-gradient(90deg,#db2777,#7c3aed)">🎯 Общий экзамен (все предметы)</div>
  <div class="d-it" id="m-blitz">⚡ Блиц-турнир (5 вопросов)</div>
  <div class="d-it" id="m-err">❌ Работа над ошибками (<span id="err-cnt">0</span>)</div>
  <div class="d-it" id="m-rec">🏆 Мои рекорды и звание</div>
  <div class="d-it" id="m-cheat">📖 Шпаргалка 3 класса</div>
  <div class="d-it" id="m-reset" style="margin-top:auto;color:#fca5a5">🔄 Сбросить прогресс</div>
</div></div>

<div class="ct">
  <div id="menu">
    <div style="background:rgba(255,255,255,.12);border-radius:18px;padding:12px;margin-bottom:12px;text-align:center;font-size:13px;font-weight:700">
      Выбери школьный предмет (в каждом 50 билетов по 16 вопросов):
    </div>
    <div id="subj-list"></div>
  </div>

  <div id="tickets" style="display:none">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <b id="subj-title" style="font-size:16px;color:#ffd700"></b>
      <span id="back-main" style="background:rgba(255,255,255,.2);padding:6px 12px;border-radius:12px;font-size:13px;font-weight:700">← Предметы</span>
    </div>
    <div id="exam-btn" style="background:linear-gradient(90deg,#ec4899,#8b5cf6);border-radius:16px;padding:14px;margin-bottom:8px;text-align:center;font-weight:800;font-size:15px">🎯 ЭКЗАМЕН по предмету (16 случайных)</div>
    <div id="t-grid" class="t-grid"></div>
  </div>

  <div id="quiz" class="bx">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <span id="cnt" style="font-size:12px;font-weight:700;color:#64748b"></span>
      <span id="timer-lbl" style="font-size:12px;font-weight:700;color:#0284c7;background:#e0f2fe;padding:2px 8px;border-radius:10px">⏱ 0 сек</span>
      <span id="btn-exit" style="font-size:12px;color:#ef4444;font-weight:700">✕ Выйти</span>
    </div>
    <div class="pw"><div id="pb" class="pb"></div></div>
    <div id="q-art" class="q-art"></div>
    <div id="bg" class="bg"></div>
    <div id="qt" class="qt"></div>
    <div id="ops"></div>
    <div id="ht" class="ht"></div>
    <button id="cb" class="bt">Проверить ответ</button>
  </div>

  <div id="dip" class="dp">
    <div style="text-align:center"><div style="font-size:38px">🏆</div><h2 id="dip-title" style="margin:4px 0;color:#b45309;font-size:18px"></h2><div id="strs" style="font-size:32px"></div></div>
    <div style="background:#eff6ff;border-radius:14px;padding:10px;margin:8px 0;text-align:center">
      <div id="scr" style="font-size:17px;font-weight:800;color:#1e3a8a"></div>
      <div id="tot-time" style="font-size:13px;font-weight:700;color:#0369a1;margin-top:3px"></div>
    </div>
    <div style="font-size:12px;font-weight:700;color:#475569">Разбор каждого вопроса и время:</div>
    <div id="res-list" class="res-list"></div>
    <button id="btn-home" class="bt">Продолжить</button>
  </div>

  <div id="extra-box" class="bx">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <b id="extra-title" style="font-size:17px;color:#1e3a8a"></b>
      <span id="close-extra" style="font-size:14px;color:#ef4444;font-weight:700">✕ Закрыть</span>
    </div>
    <div id="extra-body"></div>
  </div>
</div>
<script src="db.js"></script><script src="app.js"></script></body></html>
"""

with open(f"{B}/index.html", "w", encoding="utf-8") as f:
    f.write(html)
print("✅ Шаг 1 выполнен (index.html готов)!")
