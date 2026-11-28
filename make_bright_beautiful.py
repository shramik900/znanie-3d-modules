import os

w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

bright_css_js = """
<style>
  body {
    background: linear-gradient(180deg, #e0f2fe 0%, #f0fdf4 50%, #fef9c3 100%) !important;
    background-attachment: fixed !important;
  }
  .u-card, .u5-card {
    background: rgba(255, 255, 255, 0.96) !important;
    border: 2px solid #bae6fd !important;
    box-shadow: 0 8px 20px rgba(2, 132, 199, 0.14) !important;
    transition: transform 0.15s ease, box-shadow 0.15s ease !important;
  }
  .u-card:active, .u5-card:active {
    transform: scale(0.97) !important;
  }
  .u-btn {
    background: linear-gradient(135deg, #ff416c 0%, #ff4b2b 50%, #f59e0b 100%) !important;
    box-shadow: 0 6px 0 #be123c, 0 10px 20px rgba(244, 63, 94, 0.4) !important;
    text-shadow: 0 1px 2px rgba(0,0,0,0.25) !important;
  }
  .u-btn:active {
    transform: translateY(3px) !important;
    box-shadow: 0 3px 0 #be123c !important;
  }
  .u5-nav {
    background: linear-gradient(90deg, #ffffff, #f0f9ff, #ffffff) !important;
    border-top: 2px solid #7dd3fc !important;
    box-shadow: 0 -4px 16px rgba(14, 165, 233, 0.15) !important;
  }
  .float-egg {
    background: linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6) !important;
    border: 3px solid #fde047 !important;
    animation: pulseEgg 2s infinite ease-in-out !important;
  }
  @keyframes pulseEgg {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1) rotate(5deg); }
  }
  @keyframes confettiFall {
    0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
  .confetti-piece {
    position: fixed;
    top: -10px;
    font-size: 24px;
    z-index: 99999;
    pointer-events: none;
    animation: confettiFall 2.2s linear forwards;
  }
</style>

<script>
function launchCelebration() {
  const icons = ['🎉', '⭐', '✨', '🏆', '🎈', '🌟', '💎', '🦋'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.innerText = icons[i % icons.length];
    el.style.left = Math.random() * 92 + 'vw';
    el.style.animationDelay = (Math.random() * 0.5) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }
}

// Запускаем праздничный салют при нажатии на "Проверить" если ответ верный, и при открытии подарков
document.addEventListener('click', function(e) {
  const txt = (e.target && e.target.innerText) || '';
  if (txt.includes('Открыть') || txt.includes('Войти') || txt.includes('Решать')) {
    launchCelebration();
  }
  setTimeout(() => {
    const okEl = document.querySelector('.ok, .correct, [style*="dcfce7"]');
    if (okEl && okEl.offsetParent !== null && !okEl.dataset.celebrated) {
      okEl.dataset.celebrated = '1';
      launchCelebration();
    }
  }, 150);
});
</script>
"""

if "confettiFall" not in html:
    html = html.replace("</body></html>", bright_css_js + "\n</body></html>")
    open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Яркий дизайн, 3D-кнопки и праздничный салют добавлены!")
