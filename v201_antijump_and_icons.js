(function(){
  if (window.__v201AntiJump) return;
  window.__v201AntiJump = true;

  // 1. Убираем прыжок экрана при отрисовке и лишний квадрат поверх красной шапки
  const css = document.createElement('style');
  css.textContent = `
    html, body {
      overflow-anchor: none !important;
      scroll-behavior: auto !important;
      background: #090d16 !important;
    }
    #v81_notebook_overlay_btn {
      width: 36px !important;
      height: 36px !important;
      top: 12px !important;
      right: 12px !important;
      border-radius: 10px !important;
      box-shadow: 0 2px 8px rgba(0,0,0,0.45) !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

  // 2. Ровное расположение кнопок Чат и Эверест в правом нижнем углу без наезда на карточки предметов
  setInterval(() => {
    const chatBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /^💬?\s*Чат/i.test((b.textContent || '').trim()));
    const everBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Эверест/i.test((b.textContent || '').trim()));

    if (chatBtn) {
      chatBtn.style.setProperty('position', 'fixed', 'important');
      chatBtn.style.setProperty('right', '10px', 'important');
      chatBtn.style.setProperty('left', 'auto', 'important');
      chatBtn.style.setProperty('bottom', '98px', 'important');
      chatBtn.style.setProperty('z-index', '99990', 'important');
    }
    if (everBtn) {
      everBtn.style.setProperty('position', 'fixed', 'important');
      everBtn.style.setProperty('right', '10px', 'important');
      everBtn.style.setProperty('left', 'auto', 'important');
      everBtn.style.setProperty('bottom', '56px', 'important');
      everBtn.style.setProperty('z-index', '99990', 'important');
    }
  }, 250);
})();
