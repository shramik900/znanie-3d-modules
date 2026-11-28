import os

w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

hero_code = """
<style>
  @keyframes neonGlow {
    0%, 100% { box-shadow: 0 0 12px rgba(56,189,248,0.6), 0 8px 0 #1d4ed8; }
    50% { box-shadow: 0 0 24px rgba(250,204,21,0.9), 0 8px 0 #1d4ed8; }
  }
  @keyframes rocketFly {
    0% { transform: translateY(100vh) scale(0.7) rotate(-15deg); opacity: 1; }
    100% { transform: translateY(-20vh) scale(1.4) rotate(15deg); opacity: 0; }
  }
  @keyframes comboShake {
    0%, 100% { transform: scale(1) rotate(0deg); }
    25% { transform: scale(1.06) rotate(-2deg); }
    75% { transform: scale(1.06) rotate(2deg); }
  }
  .hero-hud {
    background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%) !important;
    border: 2px solid #38bdf8 !important;
    border-bottom: 6px solid #0284c7 !important;
    color: #fff !important;
    border-radius: 22px !important;
    padding: 12px 14px !important;
    margin: 10px !important;
    box-shadow: 0 10px 25px rgba(15,23,42,0.35) !important;
    font-family: sans-serif !important;
  }
  .combo-badge {
    display: inline-block;
    background: linear-gradient(90deg, #f97316, #ef4444, #eab308);
    color: #fff;
    padding: 4px 12px;
    border-radius: 14px;
    font-weight: 900;
    font-size: 13px;
    text-shadow: 0 1px 2px rgba(0,0,0,0.4);
    animation: comboShake 0.8s infinite;
  }
  .rocket-fx {
    position: fixed;
    bottom: 0;
    font-size: 38px;
    z-index: 99999;
    pointer-events: none;
    animation: rocketFly 1.8s ease-out forwards;
    filter: drop-shadow(0 6px 10px rgba(249,115,22,0.6));
  }
  .u-btn, .bt-red, .bt-blue {
    animation: neonGlow 2.5s infinite ease-in-out !important;
  }
</style>

<div class="hero-hud">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <div>
      <div style="font-size:11px;color:#38bdf8;font-weight:800;letter-spacing:1px">⚡ КИБЕР-ГЕРОЙ • УРОВЕНЬ <span id="h-lvl">1</span></div>
      <div id="h-rank" style="font-size:16px;font-weight:900;color:#fde047;margin-top:2px">🚀 Космический Рейнджер</div>
    </div>
    <div id="h-combo" class="combo-badge">🔥 КОМБО ×1</div>
  </div>
  <div style="background:rgba(255,255,255,0.15);height:12px;border-radius:99px;overflow:hidden;margin-top:9px;border:1px solid #38bdf8">
    <div id="h-xp-bar" style="background:linear-gradient(90deg,#22c55e,#eab308,#f97316);height:100%;width:25%;transition:0.4s"></div>
  </div>
</div>

<script>
let comboCnt = 1, heroXp = Number(localStorage.getItem('hero_xp') || 25);

function playHeroSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    if (type === 'win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.09);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.18);
      osc.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.27);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start(); osc.stop(ctx.currentTime + 0.5);
      if (navigator.vibrate) navigator.vibrate([40, 30, 80]);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(620, ctx.currentTime + 0.07);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.start(); osc.stop(ctx.currentTime + 0.08);
    }
  } catch(e) {}
}

function superMegaBoom() {
  playHeroSound('win');
  comboCnt++;
  heroXp += 15;
  localStorage.setItem('hero_xp', heroXp);
  const lvl = Math.floor(heroXp / 100) + 1;
  const ranks = ['🚀 Космический Рейнджер', '🤖 Кибер-Рыцарь', '🦖 Повелитель Динозавров', '⚡ Мастер Молний', '👑 Чемпион Галактики'];
  const lEl = document.getElementById('h-lvl'), rEl = document.getElementById('h-rank'), cEl = document.getElementById('h-combo'), bEl = document.getElementById('h-xp-bar');
  if (lEl) lEl.innerText = lvl;
  if (rEl) rEl.innerText = ranks[Math.min(ranks.length - 1, lvl - 1)];
  if (cEl) cEl.innerText = '🔥 КОМБО ×' + comboCnt;
  if (bEl) bEl.style.width = (heroXp % 100) + '%';

  const items = ['🚀', '⚡', '🦖', '🏆', '💎', '🔥', '🛸', '⭐'];
  for (let i = 0; i < 24; i++) {
    const el = document.createElement('div');
    el.className = 'rocket-fx';
    el.innerText = items[i % items.length];
    el.style.left = (Math.random() * 88 + 4) + 'vw';
    el.style.animationDelay = (Math.random() * 0.35) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }
}

window.boom = superMegaBoom;
document.addEventListener('click', (e) => {
  if (e.target && (e.target.tagName === 'BUTTON' || e.target.closest('.c-card,.c-tbtn,.c-opt'))) {
    playHeroSound('tap');
  }
});
</script>
"""

if "hero-hud" not in html:
    html = html.replace("</body></html>", hero_code + "\n</body></html>")
    open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Супер-режим для мальчика (звук, вибро, ракеты, комбо и звания) добавлен!")
