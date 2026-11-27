(function(){
  if (window.__v227Fix) return;
  window.__v227Fix = true;

  // 1. Жёстко прячем нижнюю плашку bener #3 и кнопку Эверест внизу экрана
  const st = document.createElement('style');
  st.textContent = `
    #v224_top_red_bar {
      z-index: 999980 !important;
    }
    .v226_ico_btn {
      width: 24px !important;
      height: 24px !important;
      font-size: 12px !important;
    }
    .v227_inline_row {
      display: flex !important;
      flex-direction: row !important;
      gap: 6px !important;
      width: 100% !important;
      margin: 4px 0 !important;
    }
    .v227_inline_row > button {
      flex: 1 !important;
      width: 50% !important;
      margin: 0 !important;
      padding: 8px 6px !important;
      font-size: 12px !important;
      white-space: nowrap !important;
    }
  `;
  (document.head || document.documentElement).appendChild(st);

  // 2. Словарь соответствия вопросов и правильных вариантов (защита от подмены вариантов числами!)
  const EXACT_QA = [
    { qRe: /род имени существительного\s*«?ОБЛАКО»?/i, a: ['Средний род', 'Мужской род', 'Женский род', 'Общий род'], ok: 'Средний род' },
    { qRe: /род имени существительного\s*«?СОЛНЦЕ»?/i, a: ['Средний род', 'Мужской род', 'Женский род', 'Общий род'], ok: 'Средний род' },
    { qRe: /род имени существительного\s*«?ТЕТРАДЬ»?/i, a: ['Женский род', 'Мужской род', 'Средний род', 'Общий род'], ok: 'Женский род' },
    { qRe: /род имени существительного\s*«?ПОРТФЕЛЬ»?/i, a: ['Мужской род', 'Женский род', 'Средний род', 'Общий род'], ok: 'Мужской род' },
    { qRe: /Формула серной кислоты/i, a: ['H₂SO₄', 'H₂CO₃', 'HNO₃', 'HCl'], ok: 'H₂SO₄' }
  ];

  setInterval(() => {
    // Прячем нижнюю зелёную плашку bener #3 и нижнюю кнопку Эверест
    Array.from(document.querySelectorAll('div, button')).forEach(el => {
      if (el.closest('#v224_top_red_bar') || el.closest('#kid_sync_modal')) return;
      const r = el.getBoundingClientRect();
      const t = (el.textContent || '').trim();
      if (r.top > window.innerHeight - 130) {
        if (/^⛰️?\s*Эверест$/i.test(t) || (/^🟢?\s*[a-zA-Z0-9_-]+\s*#\d$/i.test(t) && el.clientWidth < 160 && el.clientHeight < 50)) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });

    // На экране билета: ставим "50/50" в один горизонтальный ряд справа от "Прослушать задание"
    const listenBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Прослушать задание/i.test(b.textContent || ''));
    const halfBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /50\s*\/\s*50/i.test(b.textContent || ''));
    if (listenBtn && halfBtn && !listenBtn.parentElement.classList.contains('v227_inline_row')) {
      const row = document.createElement('div');
      row.className = 'v227_inline_row';
      listenBtn.parentElement.insertBefore(row, listenBtn);
      halfBtn.textContent = '💡 50/50';
      row.appendChild(listenBtn);
      row.appendChild(halfBtn);
    }

    // Проверяем, не подменились ли текстовые варианты ответа числами (например, 14, 6, 10, 18 для вопроса про ОБЛАКО)
    const exitBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Выйти/i.test((b.textContent || '').trim()));
    if (exitBtn) {
      const card = exitBtn.closest('.v226_fullscreen_quiz') || exitBtn.parentElement.parentElement;
      if (card) {
        const qDiv = Array.from(card.querySelectorAll('div')).find(d => d.children.length === 0 && (d.textContent || '').trim().length > 15 && !/Билет №|сек|Внимательно/i.test(d.textContent || ''));
        if (qDiv) {
          const rule = EXACT_QA.find(x => x.qRe.test(qDiv.textContent || ''));
          if (rule) {
            window.__currentCorrectAnswer = rule.ok;
            const ansBtns = Array.from(card.querySelectorAll('button')).filter(b => b.offsetParent && b.clientHeight >= 38 && b.clientHeight <= 75 && !/Прослушать|Черновик|50\/50|Выйти|Проверить/i.test(b.textContent || ''));
            if (ansBtns.length === 4 && /^\d+$/.test((ansBtns[0].textContent || '').trim())) {
              const shuffled = rule.a.slice().sort(() => Math.random() - 0.5);
              ansBtns.forEach((b, i) => {
                b.textContent = shuffled[i];
                b.dataset.correct = (shuffled[i] === rule.ok) ? '1' : '0';
              });
            }
          }
        }
      }
    }
  }, 200);
})();
