(function(){
  if (window.__v109DynamicRoom) return;
  window.__v109DynamicRoom = true;

  let lastKnownRoom = '';

  // 1. Для детского APK: мгновенно отслеживаем смену кода на нижней плашке или в localStorage и сразу тянем свежие настройки нового канала
  setInterval(() => {
    const pill = document.getElementById('kid_sync_pill') || Array.from(document.querySelectorAll('div, button, span')).find(el => el.offsetParent && el.getBoundingClientRect().top > window.innerHeight - 90 && /#\d+/.test(el.textContent || ''));
    let cur = '';
    if (pill) {
      const m = (pill.textContent || '').trim().match(/^([a-zA-Z0-9а-яА-Я_-]{2,})/);
      if (m && m.at(1) && !/Нет/i.test(m.at(1))) cur = m.at(1).toLowerCase();
    }
    if (!cur) cur = (localStorage.getItem('z3d_room') || localStorage.getItem('kid_room') || localStorage.getItem('znanie_room') || '').trim().toLowerCase();

    if (cur && cur !== lastKnownRoom) {
      lastKnownRoom = cur;
      localStorage.setItem('z3d_room', cur);
      localStorage.setItem('kid_room', cur);
      localStorage.setItem('znanie_room', cur);
      // Принудительно очищаем старый кэш политики при переходе на новый код и сразу запрашиваем новый канал
      localStorage.removeItem('z3d_parent_policy');
      fetch(`https://ntfy.sh{cur}/json?poll=1&since=2h`)
        .then(r => r.text())
        .then(txt => {
          const lines = txt.trim().split('\n').filter(Boolean);
          for (let i = lines.length - 1; i >= 0; i--) {
            try {
              const obj = JSON.parse(lines.at(i));
              const msg = obj.message || '';
              if (msg.startsWith('PARENT_POLICY:')) {
                const rawJson = msg.replace('PARENT_POLICY:', '');
                localStorage.setItem('z3d_parent_policy', rawJson);
                const pol = JSON.parse(rawJson);
                if (Array.isArray(pol.grades) && pol.grades.length) {
                  localStorage.setItem('z3d_multi_grades', JSON.stringify(pol.grades));
                  localStorage.setItem('znanie_grade', String(pol.grades.at(0)));
                  localStorage.setItem('z3d_parent_grade', String(pol.grades.at(0)));
                  localStorage.setItem('z3d_grades_locked_by_parent', '1');
                }
                break;
              }
            } catch (_) {}
          }
        }).catch(() => {});
    }
  }, 400);

  // 2. Для родительского APK: при нажатии "Ок" или вводе нового кода сразу переключаем канал и отправляем в него текущие настройки Пульта!
  document.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn || (btn.textContent || '').trim() !== 'Ок') return;
    const inp = btn.parentElement ? btn.parentElement.querySelector('input') : null;
    if (!inp) return;
    const newCode = (inp.value || '').trim().toLowerCase();
    if (!newCode) return;
    localStorage.setItem('z3d_room', newCode);
    localStorage.setItem('p_room', newCode);
    localStorage.setItem('znanie_room', newCode);
    // Сразу выгружаем текущее состояние Пульта в новый канал, чтобы ребёнок мгновенно его подхватил
    if (window.v95GetPolicy && window.v95BroadcastPolicy) {
      setTimeout(() => window.v95BroadcastPolicy(window.v95GetPolicy()), 120);
    }
  }, true);
})();
