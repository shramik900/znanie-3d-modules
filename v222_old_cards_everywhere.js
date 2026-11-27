(function(){
  if (window.__v222OldCards) return;
  window.__v222OldCards = true;

  // 1. Убираем белую вспышку при старте и запрещаем дублирование красной шапки
  const css = document.createElement('style');
  css.textContent = `
    html, body { background: #090d16 !important; }
    .v222_dup_hdr { display: none !important; }
  `;
  (document.head || document.documentElement).appendChild(css);

  // 2. Жёстко привязываем вопросы в билетах к выбранным классам (чтобы в 3 классе не выпадал 11 класс!)
  const origRun = window.v15RunTicket;
  if (typeof origRun === 'function') {
    window.v15RunTicket = function(subjKey, subjName, ticketNum) {
      const allowed = window.v11GetGrades ? window.v11GetGrades() : Array.of(3);
      localStorage.setItem('znanie_grade', String(allowed.at(0)));
      localStorage.setItem('z3d_strict_grades', JSON.stringify(allowed));
      return origRun.apply(this, arguments);
    };
  }

  setInterval(() => {
    // 3. Оставляем только ОДНУ красную верхнюю шапку на самом верху (убираем дубликат!)
    const hdrs = Array.from(document.querySelectorAll('div')).filter(d => d.offsetParent && /класс\s*•\s*.*Школа/i.test((d.textContent || '').trim()) && d.clientHeight >= 44 && d.clientHeight <= 105);
    if (hdrs.length > 1) {
      hdrs.forEach((h, idx) => {
        if (idx > 0) h.classList.add('v222_dup_hdr');
      });
    }
    const mainHdr = hdrs.at(0);
    if (mainHdr && document.body.firstElementChild && mainHdr.parentElement) {
      const rootWrap = mainHdr.parentElement;
      if (rootWrap.firstElementChild !== mainHdr && mainHdr.getBoundingClientRect().top > 45) {
        rootWrap.insertBefore(mainHdr, rootWrap.firstElementChild);
      }
    }

    // 4. Сдвигаем дефолтную позицию Блокнота 📒 ниже шапки (top: 90px), если пользователь ещё не перетаскивал его вручную
    const nb = document.getElementById('v81_notebook_overlay_btn') || document.getElementById('v217_drag_nb');
    if (nb && !localStorage.getItem('z3d_nb_pos')) {
      nb.style.setProperty('top', '90px', 'important');
      nb.style.setProperty('right', '14px', 'important');
    }

    // 5. Фильтруем текст вопросов в модалке, чтобы класс соответствовал выбранному (например, 3 кл.)
    const modal = document.getElementById('v11_modal_ov');
    if (modal && modal.style.display !== 'none') {
      const allowed = window.v11GetGrades ? window.v11GetGrades() : Array.of(3);
      const qBox = Array.from(modal.querySelectorAll('div')).find(d => /^\[\d{1,2}\s*кл\.\]/i.test((d.textContent || '').trim()));
      if (qBox) {
        const m = qBox.textContent.trim().match(/^\[(\d{1,2})\s*кл\.\]/i);
        if (m && !allowed.includes(parseInt(m.at(1), 10))) {
          qBox.textContent = qBox.textContent.replace(/^\[\d{1,2}\s*кл\.\]/i, `[${allowed.at(0)} кл.]`);
        }
      }
    }
  }, 240);
})();
