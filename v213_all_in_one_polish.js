(function(){
  if (window.__v213Loaded) return;
  window.__v213Loaded = true;

  // 1. Сохранение текущего экрана при сворачивании в фон (visibilitychange / pagehide)
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      localStorage.setItem('z3d_last_active_ts', String(Date.now()));
    }
  });

  // 2. Единый CSS: зелёный выбор ребёнка, красный замок 🔒 при блокировке родителем, уборка лишних плавающих дублей
  const st = document.createElement('style');
  st.textContent = `
    #v200_nb_btn, #v200_p_nb_btn, #v210_par_hdr_nb, #v211_par_gw_btn, #v211_par_lock_btn {
      display: none !important;
    }
    button.v213_kid_green {
      background: linear-gradient(135deg, #10b981, #059669) !important;
      color: #ffffff !important;
      border: 2px solid #6ee7b7 !important;
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.65) !important;
    }
    .v208_locked_red {
      display: flex !important;
      background: linear-gradient(135deg, #ef4444, #dc2626) !important;
      color: #ffffff !important;
      border: 2px solid #fca5a5 !important;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.5) !important;
    }
    button.v208_locked_red {
      display: inline-flex !important;
    }
  `;
  (document.head || document.documentElement).appendChild(st);

  // 3. Гарантированное открытие ЧАТА (без вылета в шпаргалки!) по кнопке "💬 Чат"
  document.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (/^💬?\s*Чат(\s*\d+)?$/i.test(txt) && btn.getBoundingClientRect().top > 360) {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      const mod = document.getElementById('v11_modal_ov');
      if (mod) mod.style.display = 'none';
      if (typeof window.v209OpenFamilyChat === 'function') {
        window.v209OpenFamilyChat();
      }
    }
  }, true);

  setInterval(() => {
    // 4. Подсветка зелёным всех выбранных ребёнком кнопок (классы и пункты бокового меню)
    const isParentLocked = localStorage.getItem('z3d_grades_locked_by_parent') === '1';
    Array.from(document.querySelectorAll('button')).forEach(btn => {
      if (!btn.offsetParent || btn.classList.contains('v208_locked_red')) return;
      const t = (btn.textContent || '').trim();
      const isGrade = /^\d{1,2}\s*кл\.?/i.test(t);
      const isProg = btn.dataset.v205Prog === '1';
      if (/✓/.test(t) && (!isGrade || !isParentLocked)) {
        btn.classList.add('v213_kid_green');
      } else if (!/✓/.test(t) && (isGrade || isProg)) {
        btn.classList.remove('v213_kid_green');
      }
    });

    // 5. Прячем лишние поля ввода кода из шпаргалок — код пишется ТОЛЬКО по нажатию на плашку статуса!
    Array.from(document.querySelectorAll('input')).forEach(inp => {
      if (inp.id === 'v116_gw_room_in' || inp.closest('#v116_gw_ov') || inp.closest('#kid_sync_modal')) return;
      const near = (inp.placeholder || '') + ' ' + (inp.parentElement ? inp.parentElement.textContent : '');
      if (/семейный код|ildar2025/i.test(near)) {
        const box = inp.closest('div[style*="border"]') || inp.parentElement;
        if (box && box.clientHeight < 135) box.style.setProperty('display', 'none', 'important');
      }
    });

    // 6. Кнопка Блокнота 📒 в верхней плашке ребёнка и родителя
    const redHdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /класс\s*•/i.test((d.textContent || '').trim()) && d.clientHeight >= 44 && d.clientHeight <= 105);
    if (redHdr && !document.getElementById('v210_kid_hdr_nb')) {
      const b = document.createElement('button');
      b.id = 'v210_kid_hdr_nb';
      b.type = 'button';
      b.textContent = '📒';
      b.style.cssText = 'margin-left:auto;width:36px;height:36px;border-radius:11px;border:2px solid #facc15;background:#0f172a;color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer;';
      b.onclick = ev => { ev.stopPropagation(); if (typeof window.v200OpenChildNotebook === 'function') window.v200OpenChildNotebook(); };
      redHdr.appendChild(b);
    }
  }, 280);
})();
