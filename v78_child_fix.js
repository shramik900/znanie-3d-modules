(function(){
  if (window.__v78ChildLoaded) return;
  window.__v78ChildLoaded = true;

  // 1. Внедряем жёсткий CSS без мерцания для жёлтых и зелёных кнопок меню
  const st = document.createElement('style');
  st.textContent = `
    .v78_btn_yellow {
      background: linear-gradient(135deg, #facc15, #eab308) !important;
      color: #1e293b !important;
      box-shadow: 0 5px 0 #a16207 !important;
      border: 1px solid #ca8a04 !important;
      font-weight: 900 !important;
    }
    .v78_btn_green {
      background: linear-gradient(135deg, #10b981, #059669) !important;
      color: #ffffff !important;
      box-shadow: 0 5px 0 #065f46 !important;
      border: 2px solid #34d399 !important;
      font-weight: 900 !important;
    }
  `;
  document.documentElement.appendChild(st);

  setInterval(() => {
    // 2. Переключаем только классы без перезаписи inline-стилей (устраняет мерцание на 100%)
    const activeId = localStorage.getItem('z3d_menu_exam_mode') || 'school';
    const map = [
      { id: 'school', re: /Школьная программа/i },
      { id: 'olymp',  re: /Олимпиада\s*\(РТ\)/i },
      { id: 'ex_all', re: /Экзамен:\s*По всем/i },
      { id: 'ex_subj',re: /Экзамен:\s*По предмету/i },
      { id: 'blitz',  re: /Блиц-турнир/i }
    ];
    Array.from(document.querySelectorAll('button')).forEach(b => {
      if (!b.offsetParent) return;
      const found = map.find(m => m.re.test(b.textContent || ''));
      if (found) {
        const on = (activeId === found.id);
        b.classList.toggle('v78_btn_green', on);
        b.classList.toggle('v78_btn_yellow', !on);
      }
    });

    // 3. Находим шестерёнку ⚙️ в правом верхнем углу (даже если внутри SVG/span) и меняем на 📒
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (!el.offsetParent || el.closest('#v11_modal_ov')) return;
      const r = el.getBoundingClientRect();
      if (r.top >= 10 && r.top <= 90 && r.right >= window.innerWidth - 75 && r.width >= 28 && r.width <= 68 && r.height >= 28 && r.height <= 68) {
        if (el.tagName === 'BUTTON' || el.querySelector('svg') || /⚙/.test(el.textContent || '')) {
          if (el.innerHTML !== '📒') {
            el.innerHTML = '📒';
            el.style.fontSize = '21px';
            el.style.display = 'flex';
            el.style.alignItems = 'center';
            el.style.justifyContent = 'center';
          }
          if (!el.dataset.v78NoteBound) {
            el.dataset.v78NoteBound = '1';
            el.addEventListener('click', ev => {
              ev.stopImmediatePropagation();
              ev.preventDefault();
              if (window.v73OpenNotebook) v73OpenNotebook();
            }, true);
          }
        }
      }
    });
  }, 200);
})();
