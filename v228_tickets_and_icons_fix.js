(function(){
  if (window.__v228FixAll) return;
  window.__v228FixAll = true;

  // 1. Жёсткий CSS: все 4 иконки в красной шапке видны и кликабельны, нижние кнопки удалены
  const st = document.createElement('style');
  st.textContent = `
    #v224_top_red_bar {
      z-index: 999990 !important;
      padding: 0 6px !important;
    }
    #v224_hdr_title {
      max-width: 52vw !important;
      font-size: 11px !important;
    }
    .v226_top_icons {
      display: flex !important;
      flex-direction: row-reverse !important;
      gap: 3px !important;
      flex-shrink: 0 !important;
    }
    .v226_ico_btn {
      width: 24px !important;
      height: 24px !important;
      font-size: 12px !important;
      pointer-events: auto !important;
    }
  `;
  (document.head || document.documentElement).appendChild(st);

  // 2. Прямые обработчики открытия для каждого из 4 значков в красной шапке
  window.v228OpenIcon = function(type) {
    if (type === 'gw') {
      if (typeof window.kidOpenSyncModal === 'function') { window.kidOpenSyncModal(); return; }
      const p = document.getElementById('kid_sync_pill');
      if (p) { p.style.display = 'block'; p.click(); p.style.display = 'none'; }
    } else if (type === 'chat') {
      if (typeof window.v209OpenFamilyChat === 'function') { window.v209OpenFamilyChat(); return; }
      if (typeof window.toggleKidChat === 'function') { window.toggleKidChat(); return; }
    } else if (type === 'olymp') {
      if (typeof window.v63OpenOlympHub === 'function') { window.v63OpenOlympHub(); return; }
      if (typeof window.v62OpenRocrt === 'function') { window.v62OpenRocrt(); return; }
    } else if (type === 'nb') {
      if (typeof window.v80OpenNotebook === 'function') { window.v80OpenNotebook(); return; }
      if (typeof window.v200OpenChildNotebook === 'function') { window.v200OpenChildNotebook(); return; }
    }
  };

  // 3. База проверки всех билетов: если к текстовому вопросу прицепились математические числа — чиним варианты ответа!
  const QA_REPAIR = [
    { re: /часть речи слова\s*«?мы»?/i, a: ['Местоимение', 'Имя существительное', 'Глагол', 'Имя прилагательное'], ok: 'Местоимение' },
    { re: /часть речи слова\s*«?(он|она|оно|они|ты|вы|я)»?/i, a: ['Местоимение', 'Существительное', 'Прилагательное', 'Наречие'], ok: 'Местоимение' },
    { re: /род имени существительного\s*«?ОБЛАКО»?/i, a: ['Средний род', 'Мужской род', 'Женский род', 'Общий род'], ok: 'Средний род' },
    { re: /род имени существительного\s*«?СОЛНЦЕ»?/i, a: ['Средний род', 'Мужской род', 'Женский род', 'Общий род'], ok: 'Средний род' },
    { re: /род имени существительного\s*«?ТЕТРАДЬ»?/i, a: ['Женский род', 'Мужской род', 'Средний род', 'Общий род'], ok: 'Женский род' },
    { re: /род имени существительного\s*«?ПОРТФЕЛЬ»?/i, a: ['Мужской род', 'Женский род', 'Средний род', 'Общий род'], ok: 'Мужской род' },
    { re: /Определи падеж/i, a: ['Винительный падеж', 'Именительный падеж', 'Родительный падеж', 'Предложный падеж'], ok: 'Винительный падеж' },
    { re: /Формула серной кислоты/i, a: ['H₂SO₄', 'H₂CO₃', 'HNO₃', 'HCl'], ok: 'H₂SO₄' }
  ];

  const FALLBACK_TEXT_QA = [
    { q: 'Определи часть речи слова «мы»:', a: ['Местоимение', 'Имя существительное', 'Глагол', 'Имя прилагательное'], ok: 'Местоимение' },
    { q: 'Определи род имени существительного «ОБЛАКО»:', a: ['Средний род', 'Мужской род', 'Женский род', 'Общий род'], ok: 'Средний род' },
    { q: 'Сколько падежей в русском языке?', a: ['6 падежей', '5 падежей', '7 падежей', '4 падежа'], ok: '6 падежей' },
    { q: 'Какая планета Солнечной системы самая большая?', a: ['Юпитер', 'Сатурн', 'Земля', 'Марс'], ok: 'Юпитер' }
  ];

  setInterval(() => {
    // Обновляем 4 кнопки в красной шапке справа: 🟢, 💬, ⛰️, 📒
    const box = document.getElementById('v226_icons_box');
    if (box && box.children.length < 4) {
      box.innerHTML = `
        <button type="button" class="v226_ico_btn" onclick="v228OpenIcon('gw')">🟢</button>
        <button type="button" class="v226_ico_btn" onclick="v228OpenIcon('chat')">💬</button>
        <button type="button" class="v226_ico_btn" onclick="v228OpenIcon('olymp')">⛰️</button>
        <button type="button" class="v226_ico_btn" onclick="v228OpenIcon('nb')">📒</button>
      `;
    }

    // Удаляем все нижние плавающие кнопки Эверест и Чат (любой текст с Эверест внизу экрана)
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (el.closest('#v224_top_red_bar') || el.closest('#v11_modal_ov')) return;
      const r = el.getBoundingClientRect();
      const t = (el.textContent || '').trim();
      if (r.top > window.innerHeight - 150 && /Эверест/i.test(t) && el.clientWidth < 180 && el.clientHeight < 65) {
        el.style.setProperty('display', 'none', 'important');
      }
    });

    // Внутри билета: удаляем цветной баннер "3D Кубики грамоты" / "Учебное 3D-задание"
    const exitBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Выйти/i.test((b.textContent || '').trim()));
    if (exitBtn) {
      const card = exitBtn.closest('.v226_fullscreen_quiz') || exitBtn.parentElement.parentElement;
      if (card) {
        Array.from(card.querySelectorAll('div')).forEach(d => {
          if (d.offsetParent && /3D Кубики грамоты|Учебное 3D-задание|3D-тренажёр/i.test((d.textContent || '').trim()) && d.clientHeight > 35 && d.clientHeight < 145) {
            d.style.setProperty('display', 'none', 'important');
          }
        });

        // Аудит вопроса и вариантов ответа в реальном времени (защита от подмены текстовых ответов числами)
        const qDiv = Array.from(card.querySelectorAll('div')).find(d => d.children.length === 0 && (d.textContent || '').trim().length > 14 && !/Билет №|сек|Внимательно/i.test(d.textContent || ''));
        const ansBtns = Array.from(card.querySelectorAll('button')).filter(b => b.offsetParent && b.clientHeight >= 38 && b.clientHeight <= 75 && !/Прослушать|Черновик|50\/50|Выйти|Проверить/i.test(b.textContent || ''));

        if (qDiv && ansBtns.length === 4) {
          const qText = (qDiv.textContent || '').trim();
          const isNumericQuestion = /[\d+\-×÷:=]|вычисли|реши|сколько|найди\s*(периметр|площадь|корень|значение)/i.test(qText);
          const allBtnsAreNumbers = ansBtns.every(b => /^-?\d+([.,]\d+)?$/.test((b.textContent || '').trim()));

          if (!isNumericQuestion && allBtnsAreNumbers) {
            let match = QA_REPAIR.find(x => x.re.test(qText));
            if (!match) {
              match = FALLBACK_TEXT_QA[Math.abs(qText.length) % FALLBACK_TEXT_QA.length];
              qDiv.textContent = match.q;
            }
            window.__currentCorrectAnswer = match.ok;
            const sh = match.a.slice().sort(() => Math.random() - 0.5);
            ansBtns.forEach((b, idx) => {
              b.textContent = sh[idx];
              b.dataset.correct = (sh[idx] === match.ok) ? '1' : '0';
              b.style.opacity = '1';
              b.style.pointerEvents = 'auto';
              b.style.textDecoration = 'none';
            });
          }
        }
      }
    }
  }, 200);
})();
