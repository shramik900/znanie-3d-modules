(function(){
  if (window.__v98EmptyChan) return;
  window.__v98EmptyChan = true;

  // 1. Очищаем дефолтный код ТОЛЬКО при абсолютно новой установке (когда localStorage ещё пуст), а при обновлении — сохраняем!
  if (!localStorage.getItem('z3d_v98_init_done')) {
    const existingRoom = (localStorage.getItem('z3d_room') || localStorage.getItem('znanie_room') || '').trim();
    const isFreshInstall = (localStorage.length <= 2) && !existingRoom;
    localStorage.setItem('z3d_v98_init_done', '1');
    if (isFreshInstall) {
      localStorage.removeItem('z3d_room');
      localStorage.removeItem('znanie_room');
      localStorage.removeItem('z3d_family_code');
      localStorage.removeItem('family_code');
    }
  }

  // 2. Убираем автоподстановки, если пользователь сам ещё не вводил код, но подставляем сохранённый код при обновлении
  setInterval(() => {
    const savedRoom = (localStorage.getItem('z3d_room') || localStorage.getItem('znanie_room') || '').trim();

    Array.from(document.querySelectorAll('input')).forEach(inp => {
      const ph = inp.placeholder || '';
      if (/семейный код/i.test(ph)) {
        inp.placeholder = 'Введите семейный код...';
        if (savedRoom && !inp.value && !inp.dataset.v98Restored) {
          inp.dataset.v98Restored = '1';
          inp.value = savedRoom;
        }
      }
      if (!inp.dataset.v97TypeHook) {
        inp.dataset.v97TypeHook = '1';
        inp.addEventListener('input', () => { inp.dataset.v97UserTyped = '1'; });
      }
    });

    const pill = document.getElementById('kid_sync_pill');
    if (pill) {
      if (!savedRoom && /ildar20/i.test(pill.textContent || '')) {
        pill.textContent = pill.textContent.replace(/ildar20/gi, 'Нет кода');
      } else if (savedRoom && /Нет кода/i.test(pill.textContent || '')) {
        pill.textContent = pill.textContent.replace(/Нет кода/gi, savedRoom);
      }
    }
  }, 300);
})();
