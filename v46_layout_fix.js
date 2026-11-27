(function(){
  if (window.__v46Loaded) return;
  window.__v46Loaded = true;

  setInterval(() => {
    const hub = document.getElementById('v11_hub');
    if (!hub) return;

    // 1. Находим карточку "Цель дня: 0 / 10 билета" и ставим блок #v11_hub строго ПОД ней (а не выше красной шапки!)
    const goalCard = Array.from(document.querySelectorAll('div')).find(d => {
      if (!d.offsetParent || d.id === 'v11_hub' || d.contains(hub)) return false;
      const t = (d.textContent || '').trim();
      return /^🎯?\s*Цель дня/i.test(t) && d.clientHeight > 30 && d.clientHeight < 110;
    });

    if (goalCard && goalCard.parentNode && goalCard.nextElementSibling !== hub) {
      goalCard.parentNode.insertBefore(hub, goalCard.nextSibling);
      hub.style.margin = '10px 0';
    }

    // 2. Обновляем содержимое блока #v11_hub (убираем старые кнопки "Квест дня / Физика / Химия" из этого блока)
    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    const grTxt = grs.join(',') + ' кл.';
    const lDone = localStorage.getItem('z3d_lesson10_' + new Date().toLocaleDateString()) ? ' ✅' : '';
    const sig = grTxt + lDone;

    if (hub.dataset.v46Sig !== sig || /Квест дня/i.test(hub.textContent || '')) {
      hub.dataset.v46Sig = sig;
      hub.innerHTML = `
        <div class="v11_tile" onclick="v11OpenSchool('hw')" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">🏫 Школа • Фото-ДЗ</div>
        <div class="v11_tile" onclick="v11OpenSchool('bag')" style="background:linear-gradient(135deg,#d97706,#b45309);">🎒 Рюкзак и Таймер</div>
        <div class="v11_tile" onclick="v16OpenDailyLesson()" style="background:linear-gradient(135deg,#ec4899,#be185d);">📚 Урок дня (10 карт.)${lDone}</div>
        <div class="v11_tile" onclick="v11OpenTasks()" style="background:linear-gradient(135deg,#10b981,#047857);">📋 Задачи дня</div>
        <div class="v11_tile" onclick="v11OpenGrades()" style="grid-column:span 2;background:linear-gradient(135deg,#8b5cf6,#6d28d9);">🎓 Классы (мультивыбор): ${grTxt}</div>
      `;
    }
  }, 300);
})();
