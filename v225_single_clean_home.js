(function(){
  if (window.__v225SingleHome) return;
  window.__v225SingleHome = true;

  setInterval(() => {
    // 1. Синхронизируем выбранный класс в красной шапке и плашке ученика Amft (X кл.)
    let grades = [];
    try { grades = JSON.parse(localStorage.getItem('z3d_multi_grades') || '[]'); } catch (_) {}
    if (!grades.length) grades = [parseInt(localStorage.getItem('znanie_grade') || '3', 10) || 3];
    const mainG = grades || 3;
    const lbl = grades.length > 1 ? `${grades.join(', ')} кл.` : `${mainG} класс`;

    Array.from(document.querySelectorAll('div, span')).forEach(el => {
      if (el.children.length === 0) {
        const t = (el.textContent || '').trim();
        if (/^\d{1,2}\s*(класс|кл\.)\s*•\s*📚/i.test(t)) {
          const want = `${lbl} • 📚 Школа • Главная`;
          if (t !== want) el.textContent = want;
        }
        if (/\(\d{1,2}\s*кл\.\)/.test(t)) {
          const upd = t.replace(/\(\d{1,2}\s*кл\.\)/, `(${mainG} кл.)`);
          if (t !== upd) el.textContent = upd;
        }
      }
    });

    // 2. Убираем дублирующий второй блок предметов (оставляем только один чистый список)
    const allLists = Array.from(document.querySelectorAll('div')).filter(d => {
      const txt = d.textContent || '';
      return txt.includes('Математика') && txt.includes('Русский язык') && txt.includes('Окружающий мир') && d.clientHeight > 350 && d.clientHeight < 1800 && d.children.length >= 6;
    });
    if (allLists.length > 1) {
      allLists.slice(1).forEach(dup => {
        if (!dup.closest('#v11_modal_ov')) dup.style.setProperty('display', 'none', 'important');
      });
    }

    // 3. Скрываем лишнюю кнопку "Классы (мультивыбор)" и "Поиск..." на главном экране
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (el.closest('#v11_drawer') || el.closest('#v11_modal_ov')) return;
      const t = (el.textContent || '').trim();
      if (/^🎓?\s*Классы\s*\(мультивыбор\)/i.test(t) && el.clientHeight > 25 && el.clientHeight < 85) {
        el.style.setProperty('display', 'none', 'important');
      }
      if (/^🔍?\s*Поиск\.\.\.$/i.test(t) && el.getBoundingClientRect().top > 400) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  }, 220);
})();
