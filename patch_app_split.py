import os

app_path = os.path.expanduser("~/everest_app/assets/app.js")
js = open(app_path, "r", encoding="utf-8").read()

old_open = """function openTickets(subj) {
  curSubj = subj; hideAll(); document.getElementById('tickets').style.display = 'block';
  document.getElementById('subj-title').innerText = subj === 'ruslit' ? '📚 Русский и Литература' : '🌍 Окружающий мир';
  const grid = document.getElementById('t-grid'); grid.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const saved = localStorage.getItem('ev16_' + subj + '_t' + i);
    const btn = document.createElement('div'); btn.className = 't-btn';
    btn.innerHTML = 'Билет № ' + (i + 1) + '<div class="t-sub">' + (saved || '16 вопросов') + '</div>';
    btn.onclick = function() { startTicket(i); };
    grid.appendChild(btn);
  }
}"""

new_open = """function openTickets(subj) {
  curSubj = subj; hideAll();
  document.body.className = (subj === 'ruslit' ? 'theme-rl' : 'theme-env');
  document.getElementById('tickets').style.display = 'block';
  const isRL = (subj === 'ruslit');
  document.getElementById('subj-title').innerText = isRL ? '✍️ Русский и Литература' : '🌿 Окружающий мир';
  const exBtn = document.getElementById('exam-btn');
  exBtn.style.background = isRL ? 'linear-gradient(90deg,#e11d48,#f97316)' : 'linear-gradient(90deg,#059669,#0284c7)';
  exBtn.innerText = isRL ? '🎯 ЭКЗАМЕН: Русский и Литература (16 вопр.)' : '🎯 ЭКЗАМЕН: Окружающий мир (16 вопр.)';
  const grid = document.getElementById('t-grid'); grid.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const saved = localStorage.getItem('ev16_' + subj + '_t' + i);
    const btn = document.createElement('div');
    btn.className = 't-btn ' + (isRL ? 'rl-card' : 'env-card');
    btn.innerHTML = '<div style="font-size:11px;opacity:.85;margin-bottom:2px">' + (isRL ? '✍️ Рус + Лит' : '🌍 Окр. мир') + '</div>' +
      'Билет № ' + (i + 1) + '<div class="t-sub">' + (saved || '16 вопросов') + '</div>';
    btn.onclick = function() { startTicket(i); };
    grid.appendChild(btn);
  }
}"""

if old_open in js:
    js = js.replace(old_open, new_open)

js = js.replace("document.getElementById('menu').style.display = 'block';", "document.body.className = ''; document.getElementById('menu').style.display = 'block';")
open(app_path, "w", encoding="utf-8").write(js)
print("✅ Разделение экранов и цветов настроено!")
