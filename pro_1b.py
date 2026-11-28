import os

w = os.path.expanduser("~/umka_final_work")
idx_p = f"{w}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

script_1b = """
<script>
window.addEventListener('DOMContentLoaded', () => {
  const pgC = document.getElementById('pg-courses');
  if (pgC) {
    pgC.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-size:20px;color:#0f172a">📚 Школьная программа (3 класс)</b><button onclick="closeU5()" style="background:#fff;border:2px solid #cbd5e1;border-radius:14px;padding:6px 12px;font-weight:800">← Назад</button></div>' +
      '<div class="c-card" onclick="closeU5();openSubjByText(\\'Русский\\')"><div class="svg3d-box" style="background:#fee2e2">' + SVG_3D.rus + '</div><div><b>Русский язык и Литература</b><div style="font-size:12px;color:#64748b">100 уникальных билетов • Орфограммы</div></div></div>' +
      '<div class="c-card" onclick="closeU5();openSubjByText(\\'Математика\\')"><div class="svg3d-box" style="background:#e0f2fe">' + SVG_3D.math + '</div><div><b>Математика (3 класс)</b><div style="font-size:12px;color:#64748b">100 билетов • Задачи и черновик</div></div></div>' +
      '<div class="c-card" onclick="closeU5();openSubjByText(\\'Окружающий\\')"><div class="svg3d-box" style="background:#dcfce7">' + SVG_3D.env + '</div><div><b>Окружающий мир</b><div style="font-size:12px;color:#64748b">100 билетов • Природа и космос</div></div></div>' +
      '<div class="c-card" onclick="closeU5();openSubjByText(\\'Английский\\')"><div class="svg3d-box" style="background:#fef3c7">' + SVG_3D.eng + '</div><div><b>Английский язык</b><div style="font-size:12px;color:#64748b">100 билетов • Слова и фразы</div></div></div>' +
      '<div class="c-card" onclick="closeU5();openSubjByText(\\'Татарский\\')"><div class="svg3d-box" style="background:#ccfbf1">' + SVG_3D.tat + '</div><div><b>Татарский язык</b><div style="font-size:12px;color:#64748b">100 билетов • Татар теле</div></div></div>';
  }
  const pgO = document.getElementById('pg-olymp');
  if (pgO) {
    pgO.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-size:20px;color:#0f172a">🏆 Олимпиады и Турниры</b><button onclick="closeU5()" style="background:#fff;border:2px solid #cbd5e1;border-radius:14px;padding:6px 12px;font-weight:800">← Назад</button></div>' +
      '<div class="c-card" style="background:linear-gradient(135deg,#db2777,#7c3aed);color:#fff;border:none" onclick="closeU5();triggerDrawerItem(\\'m-mega-exam\\')"><div style="font-size:38px">🎯</div><div><b style="font-size:16px">Главный олимпиадный тур</b><div style="font-size:12px;opacity:.9">16 случайных заданий по всем предметам</div></div></div>' +
      '<div class="c-card" style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border:none" onclick="closeU5();triggerDrawerItem(\\'m-blitz\\')"><div style="font-size:38px">⚡</div><div><b style="font-size:16px">Блиц-турнир на скорость</b><div style="font-size:12px;opacity:.9">5 экспресс-вопросов на время</div></div></div>' +
      '<div class="c-card" onclick="closeU5();triggerDrawerItem(\\'ex-math\\')"><div class="svg3d-box" style="background:#e0f2fe">' + SVG_3D.math + '</div><div><b>Олимпиада по Математике</b><div style="font-size:12px;color:#64748b">Экзаменационный тур (16 вопр.)</div></div></div>' +
      '<div class="c-card" onclick="closeU5();triggerDrawerItem(\\'ex-ruslit\\')"><div class="svg3d-box" style="background:#fee2e2">' + SVG_3D.rus + '</div><div><b>Олимпиада по Русскому и Литературе</b><div style="font-size:12px;color:#64748b">Экзаменационный тур (16 вопр.)</div></div></div>' +
      '<div class="c-card" onclick="closeU5();triggerDrawerItem(\\'ex-tat\\')"><div class="svg3d-box" style="background:#ccfbf1">' + SVG_3D.tat + '</div><div><b>Олимпиада по Татарскому языку</b><div style="font-size:12px;color:#64748b">Экзаменационный тур (16 вопр.)</div></div></div>';
  }
});
function triggerDrawerItem(id) { const el = document.getElementById(id); if (el) el.click(); }
function openSubjByText(txt) { for (let c of document.querySelectorAll('.subj-cd,.s-row,[onclick]')) if (c.innerText && c.innerText.includes(txt)) { c.click(); return; } }
</script>
"""
html = html.replace("</body></html>", script_1b + "\n</body></html>")
open(idx_p, "w", encoding="utf-8").write(html)
print("✅ Часть 1Б готова!")
