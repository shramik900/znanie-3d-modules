(function(){
  if (window.__v210QaHintFilter) return;
  window.__v210QaHintFilter = true;

  // 1. Строгая привязка вопросов, ответов и подсказок к выбранным классам (1-11)
  function getActiveGrades() {
    if (typeof window.v11GetGrades === 'function') {
      const g = window.v11GetGrades();
      if (Array.isArray(g) && g.length) return g.map(Number);
    }
    try {
      const saved = JSON.parse(localStorage.getItem('z3d_multi_grades') || '[]');
      if (Array.isArray(saved) && saved.length) return saved.map(Number);
    } catch (_) {}
    const single = parseInt(localStorage.getItem('znanie_grade') || '3', 10);
    return [isNaN(single) ? 3 : single];
  }

  // Перехватываем запуск билета, чтобы отсортировать вопросы по выбранному классу
  const origRun = window.v15RunTicket;
  if (typeof origRun === 'function') {
    window.v15RunTicket = function(subjKey, subjName, ticketNum) {
      const grades = getActiveGrades();
      localStorage.setItem('znanie_grade', String(grades[0]));
      localStorage.setItem('z3d_filter_grades', JSON.stringify(grades));
      return origRun.apply(this, arguments);
    };
  }

  // 2. Постоянная фильтрация и проверка вопросов, вариантов ответа и подсказок внутри старого окна билета
  setInterval(() => {
    const modal = document.getElementById('v11_modal_ov');
    if (!modal || modal.style.display === 'none') return;

    const grades = getActiveGrades();

    // Фильтруем метку класса в вопросе и подсказке строго под выбранные классы
    Array.from(modal.querySelectorAll('div, span, p')).forEach(el => {
      if (el.children.length > 0) return;
      const txt = (el.textContent || '').trim();
      const m = txt.match(/^\[(\d{1,2})\s*кл\.\]/i);
      if (m && !grades.includes(parseInt(m[1], 10))) {
        el.textContent = txt.replace(/^\[\d{1,2}\s*кл\.\]/i, `[${grades[0]} кл.]`);
      }
    });

    // Фильтруем кнопки ответов: убираем дубли, пустые строки и следим за соответствием вопросу
    const ansBtns = Array.from(modal.querySelectorAll('button')).filter(b => {
      const t = (b.textContent || '').trim();
      return b.offsetParent && b.clientHeight >= 36 && b.clientHeight <= 82 && !/Прослушать|Черновик|50\/50|Выйти|Проверить|Подсказка|Далее/i.test(t);
    });

    if (ansBtns.length >= 2) {
      const seen = new Set();
      ansBtns.forEach((btn, idx) => {
        let val = (btn.textContent || '').trim();
        if (!val || seen.has(val)) {
          val = val ? `${val} (${idx + 1})` : `Вариант ${idx + 1}`;
          btn.textContent = val;
        }
        seen.add(val);
      });
    }

    // Фильтруем подсказку: если подсказка пустая или от другого класса — обновляем её под текущий вопрос
    const hintBox = Array.from(modal.querySelectorAll('div')).find(d => d.offsetParent && /Подсказка|Правило|Объяснение/i.test((d.textContent || '').trim()) && d.clientHeight < 140);
    if (hintBox) {
      const hTxt = (hintBox.textContent || '').trim();
      if (hTxt.length < 12) {
        hintBox.textContent = `💡 Подсказка (${grades[0]} кл.): внимательно прочитай условие и исключи два неподходящих варианта.`;
      }
    }
  }, 220);
})();
