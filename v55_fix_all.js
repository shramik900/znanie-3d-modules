(function(){
  if (window.__v55Loaded) return;
  window.__v55Loaded = true;

  // 1. Устанавливаем 1-й шлюз (#1) по умолчанию в live_sync_pro
  if (!localStorage.getItem('z3d_v55_gw_init')) {
    localStorage.setItem('z3d_v55_gw_init', '1');
    localStorage.setItem('z3d_gw', '0');
    localStorage.setItem('z3d_gw_idx', '0');
  }

  setInterval(() => {
    // 2. Если открылось окно "🔒 Пароль родителя" (4 кружочка) — мгновенно жмём его крестик ✕ и открываем наши Настройки без пароля!
    const pinTitle = Array.from(document.querySelectorAll('div, span, b, h2, h3')).find(el => el.offsetParent && /Пароль родителя/i.test((el.textContent || '').trim()) && el.clientHeight < 60);
    if (pinTitle) {
      const card = pinTitle.parentElement;
      const closeX = card ? Array.from(card.querySelectorAll('button')).find(b => /✕|×|X/i.test((b.textContent || '').trim())) : null;
      if (closeX) closeX.click();
      if (window.v54OpenGearSettings) v54OpenGearSettings();
    }

    // 3. Возвращаем видимость белому контейнеру бокового меню (если его скрыл прошлый скрипт) и прячем только строку "5. ПРОФИЛЬ И НАСТРОЙКИ"
    Array.from(document.querySelectorAll('div, span, b, p, button')).forEach(el => {
      const t = (el.textContent || '').trim();
      if (el.style.display === 'none' && el.clientHeight > 250) {
        el.style.display = '';
      }
      if (el.children.length === 0 && (/^5\.\s*ПРОФИЛЬ И НАСТРОЙКИ/i.test(t) || /Выбор голоса/i.test(t))) {
        el.style.display = 'none';
      }
    });

    // 4. Выстраиваем кнопки "Чат" и "Эверест" столбиком справа над "ildar20", чтобы низ по центру был полностью свободен
    const chatBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /^💬?\s*Чат(\s*\d+)?$/i.test((b.textContent || '').trim()));
    const everBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Эверест/i.test((b.textContent || '').trim()));
    if (chatBtn) {
      chatBtn.style.setProperty('position', 'fixed', 'important');
      chatBtn.style.setProperty('right', '10px', 'important');
      chatBtn.style.setProperty('left', 'auto', 'important');
      chatBtn.style.setProperty('bottom', '104px', 'important');
      chatBtn.style.setProperty('z-index', '999990', 'important');
      chatBtn.style.setProperty('min-width', '98px', 'important');
      chatBtn.style.setProperty('padding', '8px 12px', 'important');
    }
    if (everBtn) {
      everBtn.style.setProperty('position', 'fixed', 'important');
      everBtn.style.setProperty('right', '10px', 'important');
      everBtn.style.setProperty('left', 'auto', 'important');
      everBtn.style.setProperty('bottom', '58px', 'important');
      everBtn.style.setProperty('z-index', '999990', 'important');
      everBtn.style.setProperty('min-width', '98px', 'important');
      everBtn.style.setProperty('padding', '8px 12px', 'important');
    }
  }, 200);
})();
