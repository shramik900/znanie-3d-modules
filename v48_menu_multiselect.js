(function(){
  if (window.__v48Loaded) return;
  window.__v48Loaded = true;

  function syncMenuMulti() {
    // Находим заголовок "1. ВЫБОР КЛАССА (1–11)" в боковом меню
    const hdr = Array.from(document.querySelectorAll('div, span, b, p')).find(el => {
      if (!el.offsetParent || el.children.length > 2) return false;
      return /ВЫБОР КЛАССА\s*\(1[–-]11\)/i.test(el.textContent || '');
    });
    if (!hdr) return;

    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    const isMulti = grs.length > 1;

    // 1. Добавляем слово "Мультивыбор" и зажигаем его зелёным при выборе 2+ классов
    let badge = document.getElementById('v48_multi_word');
    if (!badge) {
      hdr.style.display = 'flex';
      hdr.style.justifyContent = 'space-between';
      hdr.style.alignItems = 'center';
      badge = document.createElement('span');
      badge.id = 'v48_multi_word';
      badge.textContent = 'Мультивыбор';
      badge.style.cssText = 'padding:2px 8px;border-radius:8px;font-size:11px;font-weight:900;transition:all 0.2s;';
      hdr.appendChild(badge);
    }
    badge.style.background = isMulti ? '#10b981' : 'rgba(255,255,255,0.16)';
    badge.style.color = '#ffffff';
    badge.style.boxShadow = isMulti ? '0 0 10px #10b981' : 'none';

    // 2. Обновляем подпись "🎓 Класс: ..." на список всех выбранных классов
    const subEl = Array.from(document.querySelectorAll('div, span, p')).find(el => {
      if (!el.offsetParent || el.children.length > 1) return false;
      return /^🎓?\s*Класс(ы)?:/i.test((el.textContent || '').trim());
    });
    if (subEl) {
      const target = (isMulti ? '🎓 Классы: ' : '🎓 Класс: ') + grs.join(', ') + ' класс';
      if (subEl.textContent.trim() !== target) subEl.textContent = target;
    }

    // 3. Перехватываем клики по кнопкам "1 кл." .. "11 кл.", чтобы меню НЕ закрывалось и можно было выбрать несколько
    const selSet = new Set(grs);
    Array.from(document.querySelectorAll('button')).forEach(btn => {
      if (!btn.offsetParent) return;
      const m = (btn.textContent || '').trim().match(/^(\d{1,2})\s*кл\.?/i);
      if (!m) return;
      const g = parseInt(m.at(1), 10);
      if (g < 1 || g > 11) return;

      const on = selSet.has(g);
      btn.textContent = g + ' кл.' + (on ? ' ✓' : '');
      btn.style.background = on ? 'linear-gradient(135deg,#10b981,#059669)' : '';
      btn.style.color = on ? '#ffffff' : '';
      btn.style.border = on ? '2px solid #047857' : '';

      if (!btn.dataset.v48MultiHook) {
        btn.dataset.v48MultiHook = '1';
        btn.addEventListener('click', ev => {
          ev.stopImmediatePropagation();
          ev.preventDefault();
          const cur = new Set(window.v11GetGrades ? v11GetGrades() : Array.of(g));
          if (cur.has(g)) { if (cur.size > 1) cur.delete(g); }
          else cur.add(g);
          const arr = Array.from(cur).sort((a, b) => a - b);
          localStorage.setItem('z3d_multi_grades', JSON.stringify(arr));
          localStorage.setItem('znanie_grade', String(arr.at(0)));
          localStorage.setItem('z3d_parent_grade', String(arr.at(0)));
          syncMenuMulti();
        }, true);
      }
    });
  }

  setInterval(syncMenuMulti, 250);
})();
