import os
w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

part2 = """
<div class="u-card" style="background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;border:none">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <b>🏆 Эра роботов • 1 👑 <span id="u-nm-lbl">Ильдар</span></b>
    <span style="background:rgba(255,255,255,.22);padding:4px 10px;border-radius:12px;font-weight:800;font-size:12px" id="u-tot-tm">🕒 00:00</span>
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <div style="flex:1;background:#fff;color:#0f172a;padding:7px 10px;border-radius:12px;font-weight:800;font-size:12px">🎯 Цель дня: 0 / 10 билетов</div>
    <div style="background:#fef3c7;color:#b45309;padding:7px 10px;border-radius:12px;font-weight:800;font-size:12px">🔥 Серия: 1 дн.</div>
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <button onclick="document.getElementById('u-tree').style.display='flex'" style="flex:1;padding:8px;border:none;border-radius:12px;background:#fde047;color:#0f172a;font-weight:800;font-size:12px">🎄 Ёлочка призов</button>
    <button onclick="const d=document.getElementById('u-draft');d.style.display=d.style.display==='block'?'none':'block'" style="flex:1;padding:8px;border:none;border-radius:12px;background:#fff;color:#1d4ed8;font-weight:800;font-size:12px">📝 Черновик</button>
  </div>
  <textarea id="u-draft" rows="2" placeholder="Черновик для решения задач..." style="display:none;width:100%;margin-top:8px;padding:8px;border-radius:10px;border:none;font-size:14px;color:#0f172a"></textarea>
</div>
<div class="float-egg" onclick="document.getElementById('u-tree').style.display='flex'">🥚</div>
<div id="pg-courses" class="u5-page">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-size:20px">🎮 Курсы Учи.ру (13 игр)</b><button onclick="closeU5()" style="background:#e2e8f0;border:none;border-radius:14px;padding:6px 12px;font-weight:800">← Назад</button></div>
  <div class="u-card" onclick="closeU5()"><b>👩‍🌾 Чумовая ферма • ♟️ Шахматы (92%) • 🦊 Английский со зверятами</b></div>
  <div class="u-card" onclick="closeU5()"><b>📖 Чтение (81%) • 🪄 Магическая математика • 🦖 Математика Плюс (100%)</b></div>
  <div class="u-card" onclick="closeU5()"><b>🤖 Арена звёзд • 🐶 Словесная битва • 🦉 Чудеса русского языка</b></div>
  <div class="u-card" onclick="closeU5()"><b>💳 Финансовая грамотность (100%) • 🐰 Музыкальная битва • 🧙‍♂️ Хранители слов</b></div>
</div>
<div id="pg-goals" class="u5-page">
  <div style="background:linear-gradient(135deg,#0284c7,#38bdf8);color:#fff;border-radius:22px;padding:16px;margin-bottom:12px"><b>🕒 ОСТАЛОСЬ 19 ДНЕЙ • Цель марафона</b><h2 style="margin:4px 0">Выполни все задания — получи 100 яиц</h2><div style="font-size:22px;margin-top:8px">🐦✅ 🅰️✅ 🌿✅ 🇬🇧✅ 🌷✅ 🐱0/4 ♟️0/5</div></div>
  <div class="u-card" onclick="closeU5()"><b>🎯 Цель дня: Решить 10 билетов (+50 🥚)</b></div>
  <div class="u-card" onclick="closeU5()"><b>📖 Решить 3 урока по чтению (+9 🥚)</b></div>
  <div class="u-card" onclick="closeU5()"><b>🔢 Решить 3 карточки по математике (+3 🥚)</b></div>
</div>
<div id="pg-olymp" class="u5-page">
  <h2>🏆 Дневник олимпиадника</h2>
  <div class="u-card"><b>6 / 6 печатей получено</b><div style="font-size:26px;margin:10px 0">🌐✅ 🏳️✅ 🗼✅ 💻✅ 🅰️✅ 🏃✅</div><button class="u-btn" onclick="closeU5()">Открыть дневник и решать</button></div>
  <div class="u-card" style="background:#fbcfe8"><b>Олимпиада «Москва — моя столица»</b></div>
  <div class="u-card" style="background:#ddd6fe"><b>Олимпиада «Ближе к Дальнему»</b></div>
  <div class="u-card" style="background:#a5f3fc"><b>Олимпиада «Безопасный интернет»</b></div>
</div>
<div id="pg-prof" class="u5-page">
  <div class="u-card" style="text-align:center"><div id="p-pic" style="font-size:54px">🐻‍❄️</div><h2>Ильдар Габидуллин</h2><div>id 92860268 • 3 класс</div></div>
  <div class="u-card"><b>🎮 Иконки:</b> <span style="font-size:28px" onclick="document.getElementById('p-pic').innerText='🐻‍❄️'">🐻‍❄️</span> <span style="font-size:28px" onclick="document.getElementById('p-pic').innerText='🦖'">🦖</span> <span style="font-size:28px" onclick="document.getElementById('p-pic').innerText='👑'">👑</span> <span style="font-size:28px" onclick="document.getElementById('p-pic').innerText='🚀'">🚀</span></div>
  <div class="u-card" style="color:#dc2626" onclick="closeU5();document.getElementById('u-login').style.display='flex'"><b>🚪 Выйти</b></div>
</div>
<div class="u5-nav">
  <div onclick="closeU5()"><div style="font-size:20px">🏠</div>Главная</div>
  <div onclick="openU5('pg-courses')"><div style="font-size:20px">🎮</div>Курсы (9)</div>
  <div onclick="openU5('pg-goals')"><div style="font-size:20px">🎯</div>Цели</div>
  <div onclick="openU5('pg-olymp')"><div style="font-size:20px">🏆</div>Олимпиады</div>
  <div onclick="openU5('pg-prof')"><div style="font-size:20px">👦</div>Профиль</div>
</div>
<script>
let uSec=0; setInterval(()=>{ uSec++; const m=String(Math.floor(uSec/60)).padStart(2,'0'), s=String(uSec%60).padStart(2,'0'); const el=document.getElementById('u-tot-tm'); if(el)el.innerText='🕒 '+m+':'+s; },1000);
function closeU5(){ ['pg-courses','pg-goals','pg-olymp','pg-prof'].forEach(i=>{const e=document.getElementById(i);if(e)e.style.display='none';}); }
function openU5(i){ closeU5(); const e=document.getElementById(i); if(e)e.style.display='block'; }
function boom(){ const ic=['🎉','⭐','✨','🏆','🎈','💎']; for(let i=0;i<20;i++){ const d=document.createElement('div'); d.className='cf-p'; d.innerText=ic[i%ic.length]; d.style.left=Math.random()*92+'vw'; document.body.appendChild(d); setTimeout(()=>d.remove(),2400); } }
document.addEventListener('click',()=>{ setTimeout(()=>{ const ok=document.querySelector('.correct,.ok,[style*="dcfce7"]'); if(ok&&ok.offsetParent!==null&&!ok.dataset.b){ok.dataset.b='1';boom();} },150); });
</script>
"""
html = html.replace("</body></html>", part2 + "\n</body></html>")
open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Часть 2Б готова!")
