import os
base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
body1 = """
<div id="login-scr" class="ov" style="background:linear-gradient(180deg,#1e1b4b,#0284c7);color:#fff">
  <div style="font-size:56px;margin-bottom:8px">🐻‍❄️</div>
  <h2 style="margin:0 0 6px;color:#fde047">УМКА • ЗНАНИЕ (3 КЛАСС)</h2>
  <p style="margin:0 0 14px;color:#e0f2fe;font-size:14px">Введи логин ученика для входа</p>
  <input id="log-in" type="text" value="Ильдар" style="width:100%;max-width:260px;padding:14px;border-radius:16px;border:2px solid #38bdf8;font-size:18px;font-weight:800;text-align:center;margin-bottom:10px">
  <button id="log-btn" class="bt-red" style="max-width:260px">Войти в Умку 🚀</button>
</div>
<div id="tree-scr" class="ov" style="display:none;background:linear-gradient(180deg,#1e1b4b 0%,#312e81 45%,#0284c7 100%);color:#fff;z-index:80;justify-content:space-between;padding:18px">
  <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
    <button id="close-tree" style="width:38px;height:38px;border-radius:50%;border:none;background:rgba(255,255,255,.2);color:#fff;font-size:20px">✕</button>
    <div style="background:rgba(255,255,255,.2);padding:6px 14px;border-radius:20px;font-weight:800">🥚 <span id="t-eggs">0</span></div>
    <div style="width:38px"></div>
  </div>
  <div><div style="font-size:34px;font-weight:900;text-shadow:0 3px 0 #7e22ce;line-height:1.05">🎄 ЁЛОЧКА<br><span style="color:#fde047">ПРИЗОВ</span></div><p style="margin:8px 0 0;font-size:14px;color:#e0f2fe;font-weight:700">Собирай персонажей и выигрывай призы!</p></div>
  <div style="display:flex;gap:10px;width:100%;max-width:380px">
    <div style="background:rgba(255,255,255,.15);border-radius:18px;padding:12px 8px;flex:1"><div style="font-size:44px">🐑🧶</div><div style="font-size:12px;font-weight:700">Овечка</div></div>
    <div id="g1" style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:14px 8px;flex:1"><div style="font-size:36px;font-weight:900">?</div><div style="background:#fff;color:#1e293b;border-radius:10px;padding:3px 8px;font-size:12px;font-weight:800;margin-top:6px">Открыть</div><div style="font-size:12px;margin-top:5px;color:#fde047;font-weight:800">40 🥚</div></div>
    <div id="g2" style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:14px 8px;flex:1"><div style="font-size:36px;font-weight:900">?</div><div style="background:#fff;color:#1e293b;border-radius:10px;padding:3px 8px;font-size:12px;font-weight:800;margin-top:6px">Открыть</div><div style="font-size:12px;margin-top:5px;color:#fde047;font-weight:800">60 🥚</div></div>
  </div>
  <div style="width:100%;max-width:380px"><button id="tree-go" class="bt-red">Решать 🚀</button></div>
</div>
<div class="top">
  <div class="pill" id="btn-parent">👤 Родителю</div>
  <div class="pill" id="btn-tree" style="background:#fef3c7;border-color:#f59e0b;color:#b45309">🎄 Ёлочка</div>
  <div class="pill" style="background:#f3e8ff;border-color:#d8b4fe;color:#7e22ce">🥚 <span id="top-eggs">0</span> • 💎 14</div>
</div>
<div class="ct">
  <div id="tab-home">
    <div class="league">
      <div style="display:flex;justify-content:space-between"><b style="font-size:18px">Эра роботов</b><span style="font-size:12px;background:rgba(255,255,255,.2);padding:2px 8px;border-radius:10px">Лига Умки</span></div>
      <div class="l-row" style="background:rgba(253,224,71,.3);border:1.5px solid #fde047"><span>1 👑 <span id="u-name">Ильдар</span></span><span id="l-pts">1607 🥚</span></div>
      <div class="l-row"><span>2 🦊 Илья Ч.</span><span>493 🥚</span></div>
      <div class="l-row"><span>3 🐯 Раван А.</span><span>470 🥚</span></div>
    </div>
    <div class="card" style="background:linear-gradient(135deg,#ffedd5,#fed7aa);border:2px solid #fb923c">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:16px;color:#9a3412">🦖 Соберём все призы!</b><div id="d-goal" style="font-size:13px;font-weight:800;color:#c2410c;margin-top:3px">Цель дня: 0 / 10 билетов</div></div>
        <div id="d-streak" style="background:#fff;padding:6px 10px;border-radius:12px;font-weight:800;color:#ea580c;font-size:12px">🔥 0 дн.</div>
      </div>
      <button id="btn-hw" class="bt-red" style="margin-top:10px;padding:11px">Выполнить (Общий экзамен) +10 🥚</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
      <div class="card" id="btn-znanie" style="margin:0;background:linear-gradient(135deg,#7c3aed,#9333ea);color:#fff;text-align:center"><div style="font-size:28px">🎒</div><b>Домашка • Знание</b><div style="font-size:11px;opacity:.9">Все 16 заданий</div></div>
      <div class="card" id="btn-pet" style="margin:0;background:linear-gradient(135deg,#e0f2fe,#bae6fd);text-align:center"><div style="font-size:28px">🦖</div><b style="color:#0369a1">Питомец Гриша</b><div id="pet-st" style="font-size:11px;color:#0284c7;font-weight:700">Пора покормить!</div></div>
    </div>
    <h3 style="margin:6px 0 10px">Предметы (Знание • 3 класс)</h3><div id="main-subjs"></div>
    <h3 style="margin:14px 0 10px">Развивающие курсы</h3><div id="dev-subjs"></div>
  </div>"""
open(f"{base}/assets/index.html", "a", encoding="utf-8").write(body1)
print("✅ Блок 2 готов!")
