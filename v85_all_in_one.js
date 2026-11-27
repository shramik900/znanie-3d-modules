(function(){
  if (window.__v85Loaded) return;
  window.__v85Loaded = true;

  // 1. Гарантированное выстраивание кнопок Чат и Эверест столбиком справа над плашкой семьи, чтобы низ экрана был свободен
  setInterval(() => {
    const pill = document.getElementById('kid_sync_pill') || Array.from(document.querySelectorAll('div, button')).find(el => el.offsetParent && /(ildar20|Нет кода)/i.test((el.textContent || '').trim()));
    if (pill) {
      pill.style.setProperty('position', 'fixed', 'important');
      pill.style.setProperty('right', '10px', 'important');
      pill.style.setProperty('bottom', '14px', 'important');
      pill.style.setProperty('left', 'auto', 'important');
    }

    const chatBtn = document.getElementById('kid_chat_fab') || Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /^💬?\s*Чат(\s*\d+)?$/i.test((b.textContent || '').trim()));
    const everBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Эверест/i.test((b.textContent || '').trim()) && b.getBoundingClientRect().top > 450);

    if (chatBtn) {
      chatBtn.style.setProperty('position', 'fixed', 'important');
      chatBtn.style.setProperty('right', '10px', 'important');
      chatBtn.style.setProperty('left', 'auto', 'important');
      chatBtn.style.setProperty('transform', 'none', 'important');
      chatBtn.style.setProperty('bottom', '104px', 'important');
      chatBtn.style.setProperty('width', '110px', 'important');
      chatBtn.style.setProperty('justify-content', 'center', 'important');
      chatBtn.style.setProperty('z-index', '999990', 'important');
    }
    if (everBtn) {
      everBtn.style.setProperty('position', 'fixed', 'important');
      everBtn.style.setProperty('right', '10px', 'important');
      everBtn.style.setProperty('left', 'auto', 'important');
      everBtn.style.setProperty('transform', 'none', 'important');
      everBtn.style.setProperty('bottom', '58px', 'important');
      everBtn.style.setProperty('width', '110px', 'important');
      everBtn.style.setProperty('justify-content', 'center', 'important');
      everBtn.style.setProperty('z-index', '999990', 'important');
    }

    // 2. Убираем надпись "Выбери ... предмет ..." под шапкой и фиксируем Блокнот 📒 вместо шестерёнки
    Array.from(document.querySelectorAll('div, p, h1, h2, h3, span')).forEach(el => {
      if (!el.offsetParent || el.id === 'v11_hub' || el.contains(document.getElementById('v11_hub'))) return;
      const t = (el.textContent || '').trim();
      if (/^Выбери (школьный|олимпиадный) предмет/i.test(t) && el.clientHeight < 95) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  }, 240);
})();
