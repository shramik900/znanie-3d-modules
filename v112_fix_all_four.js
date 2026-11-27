(function(){
  if (window.__v112Loaded) return;
  window.__v112Loaded = true;

  // 1. Возвращаем иконку видеозвонка 📹 в шапке чата (отменяем скрытие SVG-кнопок в чате)
  const fixCamCss = document.createElement('style');
  fixCamCss.textContent = `
    #v81_notebook_overlay_btn, #v79_p_top_note_btn {
      touch-action: none !important;
      user-select: none !important;
      -webkit-user-select: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(fixCamCss);

  // 2. Улучшенное перетаскивание Блокнота 📒 (touch + pointer) с сохранением позиции
  function bindSmoothDrag(btn) {
    if (!btn || btn.dataset.v112Drag === '1') return;
    btn.dataset.v112Drag = '1';
    btn.style.setProperty('touch-action', 'none', 'important');

    try {
      const saved = JSON.parse(localStorage.getItem('z3d_nb_pos') || 'null');
      if (saved && typeof saved.x === 'number' && typeof saved.y === 'number') {
        btn.style.setProperty('left', Math.min(Math.max(6, saved.x), window.innerWidth - 52) + 'px', 'important');
        btn.style.setProperty('top', Math.min(Math.max(6, saved.y), window.innerHeight - 52) + 'px', 'important');
        btn.style.setProperty('right', 'auto', 'important');
        btn.style.setProperty('bottom', 'auto', 'important');
      }
    } catch (_) {}

    let sx = 0, sy = 0, ox = 0, oy = 0, active = false, moved = false;
    const onDown = (cx, cy) => {
      const r = btn.getBoundingClientRect();
      sx = cx; sy = cy; ox = r.left; oy = r.top;
      active = true; moved = false;
    };
    const onMove = (cx, cy, ev) => {
      if (!active) return;
      const dx = cx - sx, dy = cy - sy;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
      if (moved) {
        if (ev && ev.cancelable) ev.preventDefault();
        const nx = Math.min(Math.max(6, ox + dx), window.innerWidth - 50);
        const ny = Math.min(Math.max(6, oy + dy), window.innerHeight - 50);
        btn.style.setProperty('left', nx + 'px', 'important');
        btn.style.setProperty('top', ny + 'px', 'important');
        btn.style.setProperty('right', 'auto', 'important');
        btn.style.setProperty('bottom', 'auto', 'important');
      }
    };
    const onUp = () => {
      if (!active) return;
      active = false;
      if (moved) {
        const r = btn.getBoundingClientRect();
        localStorage.setItem('z3d_nb_pos', JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) }));
        btn.dataset.v112SkipClick = '1';
        setTimeout(() => { delete btn.dataset.v112SkipClick; }, 250);
      }
    };

    btn.addEventListener('pointerdown', e => { btn.setPointerCapture(e.pointerId); onDown(e.clientX, e.clientY); });
    btn.addEventListener('pointermove', e => onMove(e.clientX, e.clientY, e));
    btn.addEventListener('pointerup', onUp);
    btn.addEventListener('touchstart', e => { const t = e.touches.at(0); if (t) onDown(t.clientX, t.clientY); }, { passive: true });
    btn.addEventListener('touchmove', e => { const t = e.touches.at(0); if (t) onMove(t.clientX, t.clientY, e); }, { passive: false });
    btn.addEventListener('touchend', onUp);

    btn.addEventListener('click', e => {
      if (btn.dataset.v112SkipClick === '1') {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }, true);
  }

  setInterval(() => {
    const nb1 = document.getElementById('v81_notebook_overlay_btn');
    const nb2 = document.getElementById('v79_p_top_note_btn');
    if (nb1) bindSmoothDrag(nb1);
    if (nb2) bindSmoothDrag(nb2);

    // Возвращаем видимость всех кнопок в шапке чата "Гаилә" (включая видеокамеру 📹)
    const chatHdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /Гаилә/.test(d.textContent || '') && d.clientHeight < 90);
    if (chatHdr) {
      Array.from(chatHdr.querySelectorAll('button')).forEach(b => {
        b.style.removeProperty('display');
      });
    }

    // Скрываем системные строки PARENT_POLICY: из визуального списка сообщений в чате у обоих
    Array.from(document.querySelectorAll('div, span, p')).forEach(el => {
      if (el.children.length === 0 && /^(PARENT_POLICY:|TELEMETRY:|NOTES_SYNC:)/.test((el.textContent || '').trim())) {
        const bubble = el.closest('div[style*="border-radius"]') || el.parentElement;
        if (bubble) bubble.style.display = 'none';
      }
    });
  }, 220);
})();
