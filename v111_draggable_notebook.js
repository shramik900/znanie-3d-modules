(function(){
  if (window.__v111DragNb) return;
  window.__v111DragNb = true;

  // 1. Жёстко удаляем серый кружок с шестерёнкой ⚙️ в правом верхнем углу
  const killGearCss = document.createElement('style');
  killGearCss.textContent = `
    button[title*="Настрой" i], div[title*="Настрой" i], #settings_btn, .settings-btn {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(killGearCss);

  // 2. Делаем кнопку Блокнота 📒 перетаскиваемой пальцем с сохранением координат при выходе!
  function makeNotebookDraggable(btn) {
    if (!btn || btn.dataset.v111Draggable === '1') return;
    btn.dataset.v111Draggable = '1';

    // Восстанавливаем сохранённую позицию, если пользователь её уже перетаскивал
    try {
      const saved = JSON.parse(localStorage.getItem('z3d_nb_pos') || 'null');
      if (saved && typeof saved.x === 'number' && typeof saved.y === 'number') {
        const maxX = Math.max(10, window.innerWidth - 54);
        const maxY = Math.max(10, window.innerHeight - 54);
        btn.style.setProperty('left', Math.min(Math.max(6, saved.x), maxX) + 'px', 'important');
        btn.style.setProperty('top', Math.min(Math.max(6, saved.y), maxY) + 'px', 'important');
        btn.style.setProperty('right', 'auto', 'important');
        btn.style.setProperty('bottom', 'auto', 'important');
      }
    } catch (_) {}

    let startX = 0, startY = 0, origLeft = 0, origTop = 0, moved = false, dragging = false;

    btn.addEventListener('touchstart', ev => {
      const t = ev.touches.at(0);
      if (!t) return;
      const r = btn.getBoundingClientRect();
      startX = t.clientX;
      startY = t.clientY;
      origLeft = r.left;
      origTop = r.top;
      moved = false;
      dragging = true;
    }, { passive: true });

    btn.addEventListener('touchmove', ev => {
      if (!dragging) return;
      const t = ev.touches.at(0);
      if (!t) return;
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (moved) {
        ev.preventDefault();
        const nx = Math.min(Math.max(6, origLeft + dx), window.innerWidth - 52);
        const ny = Math.min(Math.max(6, origTop + dy), window.innerHeight - 52);
        btn.style.setProperty('left', nx + 'px', 'important');
        btn.style.setProperty('top', ny + 'px', 'important');
        btn.style.setProperty('right', 'auto', 'important');
        btn.style.setProperty('bottom', 'auto', 'important');
      }
    }, { passive: false });

    btn.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      if (moved) {
        const r = btn.getBoundingClientRect();
        localStorage.setItem('z3d_nb_pos', JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) }));
        btn.dataset.v111JustDragged = '1';
        setTimeout(() => { delete btn.dataset.v111JustDragged; }, 220);
      }
    });

    // Блокируем случайное открытие окна сразу после перетаскивания
    btn.addEventListener('click', ev => {
      if (btn.dataset.v111JustDragged === '1') {
        ev.stopImmediatePropagation();
        ev.preventDefault();
      }
    }, true);
  }

  setInterval(() => {
    // 1. Скрываем любой элемент с символом шестерёнки ⚙️
    Array.from(document.querySelectorAll('button, div, span')).forEach(el => {
      if (el.id === 'v81_notebook_overlay_btn' || el.id === 'v79_p_top_note_btn' || el.closest('#v11_modal_ov')) return;
      const r = el.getBoundingClientRect();
      if (r.top >= 0 && r.top <= 95 && r.right >= window.innerWidth - 80 && r.width >= 24 && r.width <= 70 && r.height >= 24 && r.height <= 70) {
        if (/⚙/.test(el.textContent || '') || (el.querySelector('svg') && el.tagName === 'BUTTON')) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });

    // 2. Подключаем перетаскивание к кнопке блокнота (в детском и родительском APK)
    const nbChild = document.getElementById('v81_notebook_overlay_btn');
    const nbParent = document.getElementById('v79_p_top_note_btn');
    if (nbChild) makeNotebookDraggable(nbChild);
    if (nbParent) makeNotebookDraggable(nbParent);

    // 3. Возвращаем красную верхнюю шапку (☰ N класс • Школа • Главная) на самый верх над плитками #v11_hub!
    const hub = document.getElementById('v11_hub');
    const redHdr = Array.from(document.querySelectorAll('div')).find(d => /класс\s*•/i.test((d.textContent || '').trim()) && d.clientHeight >= 45 && d.clientHeight <= 105);
    if (redHdr) {
      redHdr.style.setProperty('display', 'flex', 'important');
      redHdr.style.setProperty('visibility', 'visible', 'important');
      if (hub && hub.parentElement && (redHdr.compareDocumentPosition(hub) & Node.DOCUMENT_POSITION_PRECEDING)) {
        hub.parentElement.insertBefore(redHdr, hub);
      }
    }
  }, 220);
})();
