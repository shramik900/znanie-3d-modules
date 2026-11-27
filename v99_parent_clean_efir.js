(function(){
  if (window.__v99ParentEfir) return;
  window.__v99ParentEfir = true;

  // 1. Синхронизируем p_room <-> z3d_room и кнопку "Ок" при вводе семейного кода
  setInterval(() => {
    const saved = (localStorage.getItem('p_room') || localStorage.getItem('z3d_room') || '').trim();
    const codeInp = Array.from(document.querySelectorAll('input')).find(i => /семейный код/i.test(i.placeholder || ''));
    if (codeInp) {
      if (saved && !codeInp.value && !codeInp.dataset.v99Filled) {
        codeInp.dataset.v99Filled = '1';
        codeInp.value = saved;
      }
      const val = (codeInp.value || '').trim().toLowerCase();
      if (val && val !== localStorage.getItem('z3d_room')) {
        localStorage.setItem('z3d_room', val);
        localStorage.setItem('p_room', val);
      }
    }

    // 2. На первой вкладке ("Эфир и Лог") оставляем только таймер времени и подробный лог действий (без дубля кнопок Пульта!)
    const hub = document.getElementById('v71_parent_hub');
    if (hub) {
      Array.from(hub.children).forEach((ch, idx) => {
        const t = (ch.textContent || '').trim();
        if (/Управление обучением|Выберите классы|Назначить классы|Выберите Олимпиаду|Назначить выбранную/i.test(t) || ch.tagName === 'SELECT' || ch.tagName === 'BUTTON') {
          ch.style.display = 'none';
        }
      });
    }
  }, 250);
})();
