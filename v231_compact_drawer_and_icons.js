(function(){
  if (window.__v231Compact) return;
  window.__v231Compact = true;

  // 1. Жёсткий CSS: уменьшаем боковое меню и кнопку ПОЕХАЛИ на 1/3, фиксируем 4 иконки в шапке
  const css = document.createElement('style');
  css.textContent = `
    #v224_top_red_bar {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding: 0 6px !important;
      height: 30px !important;
      z-index: 999995 !important;
    }
    #v224_hdr_title {
      flex: 1 !important;
      min-width: 0 !important;
      max-width: none !important;
      font-size: 11px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      margin-right: 4px !important;
    }
    #v226_icons_box {
      display: flex !important;
      flex-direction: row-reverse !important;
      align-items: center !important;
      gap: 3px !important;
      flex-shrink: 0 !important;
      width: auto !important;
    }
    .v226_ico_btn {
      width: 24px !important;
      height: 24px !important;
      min-width: 24px !important;
      font-size: 12px !important;
      flex-shrink: 0 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      touch-action: manipulation !important;
      cursor: pointer !important;
    }
    /* Уменьшаем боковое меню и его пункты на 1/3 */
    #v11_drawer {
      width: 240px !important;
      max-width: 72vw !important;
      padding: 8px !important;
    }
    #v11_drawer button {
      padding-top: 6px !important;
      padding-bottom: 6px !important;
      font-size: 11px !important;
      min-height: 28px !important;
      margin-bottom: 3px !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

  // 2. Единая функция отрисовки всех 4 значков в красной шапке справа налево: 🟢, 💬, ⛰️, 📒
  function syncFourIcons() {
    const bar = document.getElementById('v224_top_red_bar');
    if (!bar) return;
    let box = document.getElementById('v226_icons_box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'v226_icons_box';
      box.className = 'v226_top_icons';
      bar.appendChild(box);
    }
    if (box.dataset.v231Ready !== '1') {
      box.dataset.v231Ready = '1';
      box.innerHTML = '';
      const items = [
        { key: 'gw',    ico: '🟢', title: 'Шлюз и код' },
        { key: 'chat',  ico: '💬', title: 'Чат' },
        { key: 'olymp', ico: '⛰️', title: 'Эверест' },
        { key: 'nb',    ico: '📒', title: 'Блокнот' }
      ];
      items.forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v226_ico_btn';
        b.textContent = it.ico;
        b.title = it.title;
        const openFn = ev => {
          ev.stopPropagation();
          ev.preventDefault();
          if (window.v228OpenIcon) { window.v228OpenIcon(it.key); return; }
          if (it.key === 'chat' && window.v209OpenFamilyChat) window.v209OpenFamilyChat();
          if (it.key === 'olymp' && window.v63OpenOlympHub) window.v63OpenOlympHub();
          if (it.key === 'nb' && (window.v80OpenNotebook || window.v200OpenChildNotebook)) (window.v80OpenNotebook || window.v200OpenChildNotebook)();
          if (it.key === 'gw' && window.kidOpenSyncModal) window.kidOpenSyncModal();
        };
        b.addEventListener('click', openFn, true);
        box.appendChild(b);
      });
    }
  }

  setInterval(() => {
    syncFourIcons();

    // Уменьшаем кнопку "🚀 ПОЕХАЛИ!" на 1/3 и убираем полупрозрачную жёлтую полоску-заглушку в боковом меню
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      const t = (el.textContent || '').trim();
      if (/ПОЕХАЛИ!/i.test(t) && el.clientHeight > 60 && el.clientWidth < 130) {
        el.style.setProperty('transform', 'scale(0.68)', 'important');
        el.style.setProperty('transform-origin', 'right center', 'important');
      }
      if (/Отметьте галочкой/i.test(t) && el.clientHeight < 60) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  }, 200);
})();
