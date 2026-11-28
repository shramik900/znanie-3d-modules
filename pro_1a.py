import os

w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

old_g1 = """<div onclick="boom();alert('🎉 Карточка открыта: 🐧 Пингвин!')" style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:12px 6px;flex:1"><div style="font-size:34px;font-weight:900">?</div><div style="background:#fff;color:#1e293b;border-radius:10px;padding:3px 6px;font-size:11px;font-weight:800;margin-top:6px">Открыть 40🥚</div></div>"""
new_g1 = """<div id="card-g1" onclick="revealGift('card-g1','🐧','Кибер-Пингвин')" style="background:linear-gradient(135deg,#9333ea,#4f46e5);border:3px solid #facc15;border-radius:20px;padding:12px 6px;flex:1;box-shadow:0 8px 18px rgba(0,0,0,.35);transition:.4s"><div style="font-size:38px;font-weight:900">❓</div><div style="background:#fde047;color:#0f172a;border-radius:10px;padding:4px 6px;font-size:11px;font-weight:900;margin-top:6px">Открыть 40🥚</div></div>"""

old_g2 = """<div onclick="boom();alert('🎉 Карточка открыта: 🦁 Лев!')" style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:12px 6px;flex:1"><div style="font-size:34px;font-weight:900">?</div><div style="background:#fff;color:#1e293b;border-radius:10px;padding:3px 6px;font-size:11px;font-weight:800;margin-top:6px">Открыть 60🥚</div></div>"""
new_g2 = """<div id="card-g2" onclick="revealGift('card-g2','🦁','Золотой Лев')" style="background:linear-gradient(135deg,#db2777,#9333ea);border:3px solid #facc15;border-radius:20px;padding:12px 6px;flex:1;box-shadow:0 8px 18px rgba(0,0,0,.35);transition:.4s"><div style="font-size:38px;font-weight:900">❓</div><div style="background:#fde047;color:#0f172a;border-radius:10px;padding:4px 6px;font-size:11px;font-weight:900;margin-top:6px">Открыть 60🥚</div></div>"""

html = html.replace(old_g1, new_g1).replace(old_g2, new_g2)

head_css = """
<style>
  #open-drawer, .drawer-btn, [id*="settings"], [class*="drawer-btn"] { display: none !important; }
  .svg3d-box { width: 58px; height: 58px; border-radius: 18px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 8px 16px rgba(15,23,42,.18), inset 0 2px 4px rgba(255,255,255,.8); }
</style>
<script>
function revealGift(id, emoji, title) {
  const el = document.getElementById(id);
  if (!el || el.dataset.opened) return;
  el.dataset.opened = '1';
  el.style.transform = 'perspective(600px) rotateY(360deg) scale(1.06)';
  el.style.background = 'linear-gradient(135deg, #16a34a, #059669)';
  el.innerHTML = '<div style="font-size:44px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.4))">' + emoji + '</div><div style="background:#fff;color:#065f46;border-radius:10px;padding:4px 6px;font-size:11px;font-weight:900;margin-top:6px">✅ ' + title + '</div>';
  if (typeof superMegaBoom === 'function') superMegaBoom();
}
const SVG_3D = {
  rus: '<svg width="42" height="42" viewBox="0 0 64 64"><rect x="10" y="8" width="44" height="48" rx="10" fill="#e11d48"/><rect x="16" y="14" width="32" height="36" rx="6" fill="#fff"/><text x="32" y="39" font-size="22" font-weight="900" text-anchor="middle" fill="#e11d48">АБ</text></svg>',
  math: '<svg width="42" height="42" viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#0284c7"/><text x="32" y="39" font-size="20" font-weight="900" text-anchor="middle" fill="#fff">123</text></svg>',
  env: '<svg width="42" height="42" viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#0284c7"/><path d="M18 26 Q28 16 38 24 T48 38 Q34 50 20 40 Z" fill="#22c55e"/></svg>',
  eng: '<svg width="42" height="42" viewBox="0 0 64 64"><rect x="8" y="12" width="48" height="40" rx="12" fill="#d97706"/><text x="32" y="39" font-size="20" font-weight="900" text-anchor="middle" fill="#fff">ABC</text></svg>',
  tat: '<svg width="42" height="42" viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#0f766e"/><path d="M32 14 C40 24 44 34 32 48 C20 34 24 24 32 14 Z" fill="#fde047"/></svg>'
};
</script>
"""
html = html.replace("</body></html>", head_css + "\n</body></html>")
open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Часть 1А готова!")
