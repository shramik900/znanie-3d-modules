(function(){
  if (window.__v237Ready) return;
  window.__v237Ready = true;

  // 1. Жёсткий CSS: вертикальный столбик из 4 маленьких кликабельных значков сверху вниз + компактное боковое меню
  const css = document.createElement('style');
  css.textContent = `
    #v226_icons_box {
      display: none !important;
    }
    #v236_col_icons {
      position: fixed !important;
      top: 36px !important;
      right: 6px !important;
      z-index: 9999998 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 6px !important;
      pointer-events: auto !important;
    }
    .v236_col_btn {
      width: 34px !important;
      height: 34px !important;
      border-radius: 10px !important;
      border: 1.5px solid rgba(255,255,255,0.5) !important;
      background: rgba(15, 23, 42, 0.92) !important;
      box-shadow: 0 3px 10px rgba(0,0,0,0.5) !important;
      color: #ffffff !important;
      font-size: 16px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 !important;
      pointer-events: auto !important;
      touch-action: manipulation !important;
      cursor: pointer !important;
    }
    .v236_col_btn:active {
      transform: scale(0.88) !important;
      background: #2563eb !important;
    }
    /* Компактное по высоте боковое меню */
    #v11_drawer {
      padding: 6px 8px !important;
      gap: 2px !important;
    }
    #v11_drawer > div {
      margin-top: 3px !important;
      margin-bottom: 2px !important;
      padding-top: 2px !important;
      padding-bottom: 2px !important;
      font-size: 10px !important;
    }
    #v11_drawer button {
      padding: 4px 8px !important;
      min-height: 24px !important;
      height: auto !important;
      margin-top: 1px !important;
      margin-bottom: 2px !important;
      font-size: 11px !important;
      line-height: 1.15 !important;
      border-radius: 9px !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

  // 2. Защита от случайного открытия пунктов при листании бокового меню вверх-вниз
  let startX = 0, startY = 0, isDraggingMenu = false;
  document.addEventListener('touchstart', e => {
    const t = e.touches && e.touches[0];
    if (!t) return;
    startX = t.clientX; startY = t.clientY; isDraggingMenu = false;
  }, { capture: true, passive: true });

  document.addEventListener('touchmove', e => {
    const t = e.touches && e.touches[0];
    if (!t) return;
    if (Math.abs(t.clientX - startX) > 8 || Math.abs(t.clientY - startY) > 8) isDraggingMenu = true;
  }, { capture: true, passive: true });

  document.addEventListener('click', ev => {
    if (ev.target.closest('#v236_col_icons')) return; // Маленькие значки всегда кликабельны!
    if (isDraggingMenu && (ev.target.closest('#v11_drawer') || ev.target.closest('button'))) {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      isDraggingMenu = false;
    }
  }, true);

  // 3. Гарантированное открытие каждого из 4 окон по нажатию на маленький значок
  window.v237OpenMiniIcon = function(key) {
    // Закрываем боковое меню, если оно было открыто
    const drawer = document.getElementById('v11_drawer');
    if (drawer && drawer.getBoundingClientRect().left >= 0) {
      drawer.style.setProperty('transform', 'translateX(-110%)', 'important');
    }

    if (key === 'gw') {
      if (typeof window.kidOpenSyncModal === 'function') { window.kidOpenSyncModal(); return; }
      const p = document.getElementById('kid_sync_pill');
      if (p) {
        p.style.setProperty('display', 'flex', 'important');
        p.click();
        setTimeout(() => p.style.setProperty('display', 'none', 'important'), 50);
        return;
      }
      // Резервное прямое окно ввода кода и выбора шлюза
      const curRoom = localStorage.getItem('z3d_room') || localStorage.getItem('kid_room') || '';
      const nextRoom = prompt('📡 Введите семейный код канала (например, bener):', curRoom);
      if (nextRoom !== null) {
        localStorage.setItem('z3d_room', nextRoom.trim().toLowerCase());
        localStorage.setItem('kid_room', nextRoom.trim().toLowerCase());
        alert('✅ Код канала сохранён: ' + (nextRoom.trim() || 'очищен'));
      }
    } else if (key === 'chat') {
      if (typeof window.v209OpenFamilyChat === 'function') { window.v209OpenFamilyChat(); return; }
      if (typeof window.toggleKidChat === 'function') { window.toggleKidChat(); return; }
    } else if (key === 'olymp') {
      if (typeof window.v63OpenOlympHub === 'function') { window.v63OpenOlympHub(); return; }
      if (typeof window.v62OpenRocrt === 'function') { window.v62OpenRocrt(); return; }
      if (typeof window.v64OpenOlympFull === 'function') { window.v64OpenOlympFull(); return; }
    } else if (key === 'nb') {
      if (typeof window.v80OpenNotebook === 'function') { window.v80OpenNotebook(); return; }
      if (typeof window.v200OpenChildNotebook === 'function') { window.v200OpenChildNotebook(); return; }
    }
  };

  function mountColumnIcons() {
    if (!document.body) return;
    let col = document.getElementById('v236_col_icons');
    if (!col) {
      col = document.createElement('div');
      col.id = 'v236_col_icons';
      document.body.appendChild(col);
    }
    if (col.dataset.v237Bound !== '1') {
      col.dataset.v237Bound = '1';
      col.innerHTML = '';
      [
        { k: 'gw',    ico: '🟢', title: 'Шлюз и код' },
        { k: 'chat',  ico: '💬', title: 'Чат' },
        { k: 'olymp', ico: '⛰️', title: 'Эверест' },
        { k: 'nb',    ico: '📒', title: 'Блокнот' }
      ].forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v236_col_btn';
        b.textContent = it.ico;
        b.title = it.title;
        b.onclick = ev => {
          ev.stopImmediatePropagation();
          ev.preventDefault();
          window.v237OpenMiniIcon(it.k);
        };
        col.appendChild(b);
      });
    }
  }

  if (document.body) mountColumnIcons();
  else window.addEventListener('DOMContentLoaded', mountColumnIcons);
  setInterval(mountColumnIcons, 250);
})();
