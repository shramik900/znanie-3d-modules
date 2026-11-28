import os

w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

script_1c = """
<script>
window.addEventListener('DOMContentLoaded', () => {
  const pgP = document.getElementById('pg-prof');
  if (pgP) {
    pgP.innerHTML = '<div class="c-card" style="flex-direction:column;text-align:center"><div id="p-pic" style="font-size:58px">🐻‍❄️</div><h2 style="margin:4px 0">Ильдар Габидуллин</h2><div style="color:#64748b;font-size:13px">3 класс • Школа Умка</div></div>' +
      '<div class="c-card" style="flex-direction:column;align-items:stretch"><b>⚙️ Настройки и инструменты</b>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:8px;background:#f8fafc;border-radius:12px"><span>🔊 Звуковые спецэффекты</span><input type="checkbox" checked onchange="window.muteSnd=!this.checked" style="width:20px;height:20px"></div>' +
      '<button class="u-btn" style="max-width:100%;margin-top:10px;background:#2563eb" onclick="closeU5();triggerDrawerItem(\\'m-err\\')">❌ Работа над ошибками</button>' +
      '<button class="u-btn" style="max-width:100%;margin-top:8px;background:#059669" onclick="closeU5();triggerDrawerItem(\\'m-rec\\')">🏆 Мои рекорды и статистика</button>' +
      '<button class="u-btn" style="max-width:100%;margin-top:8px;background:#7c3aed" onclick="closeU5();triggerDrawerItem(\\'m-cheat\\')">📖 Шпаргалка 3 класса</button>' +
      '<button class="u-btn" style="max-width:100%;margin-top:8px;background:#dc2626" onclick="localStorage.clear();location.reload();">🔄 Сбросить весь прогресс</button></div>' +
      '<div class="c-card" style="color:#dc2626;justify-content:center" onclick="closeU5();document.getElementById(\\'u-login\\').style.display=\\'flex\\'"><b>🚪 Сменить логин</b></div>';
  }
  const navDivs = document.querySelectorAll('.u5-nav > div');
  if (navDivs.length >= 2) navDivs.innerHTML = '<div style="font-size:20px">📚</div>Школа';
});
</script>
"""
html = html.replace("</body></html>", script_1c + "\n</body></html>")
open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Часть 1В готова!")
