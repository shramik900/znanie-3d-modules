(function(){
  if (window.__v54Loaded) return;
  window.__v54Loaded = true;

  // Устанавливаем 1-й шлюз (индекс 0) по умолчанию, если пользователь ещё не выбирал другой
  if (localStorage.getItem('z3d_gw_idx') === null) {
    localStorage.setItem('z3d_gw_idx', '0');
  }

  // Современное окно настроек по нажатию на шестерёнку ⚙️ (без пароля 19081981!)
  window.v54OpenGearSettings = function() {
    const snd = localStorage.getItem('z3d_snd_on') !== '0';
    const tmr = localStorage.getItem('z3d_tmr_on') !== '0';
    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:18px;max-width:335px;width:100%;text-align:left;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;cursor:move;">
        <b style="font-size:17px;">⚙️ Настройки Знание 3D</b>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button onclick="localStorage.setItem('z3d_snd_on',localStorage.getItem('z3d_snd_on')==='0'?'1':'0');v54OpenGearSettings();" style="padding:12px 14px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:#fff;font-weight:800;display:flex;justify-content:space-between;">
          <span>🔊 Звуки и озвучка</span><span>${snd ? '✅ Вкл.' : '❌ Выкл.'}</span>
        </button>
        <button onclick="localStorage.setItem('z3d_tmr_on',localStorage.getItem('z3d_tmr_on')==='0'?'1':'0');v54OpenGearSettings();" style="padding:12px 14px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:#fff;font-weight:800;display:flex;justify-content:space-between;">
          <span>⏱️ Секундомер в билетах</span><span>${tmr ? '✅ Вкл.' : '❌ Выкл.'}</span>
        </button>
        <button onclick="v11Close();const pill=Array.from(document.querySelectorAll('div,button')).find(x=>/ildar20/i.test(x.textContent||''));if(pill)pill.click();" style="padding:12px 14px;border-radius:14px;border:1px solid #38bdf8;background:rgba(56,189,248,0.16);color:#38bdf8;font-weight:800;text-align:center;">
          📡 Семейный код и 5 шлюзов связи
        </button>
      </div>
    </div>`, true);
  };

  setInterval(() => {
    // 1. Оставляем шестерёнку ⚙️ на месте, убираем запрос пароля и вешаем открытие меню настроек
    Array.from(document.querySelectorAll('button, div, span')).forEach(el => {
      const r = el.getBoundingClientRect();
      const t = (el.textContent || '').trim();
      if (r.top >= 15 && r.top <= 85 && r.right >= window.innerWidth - 70 && r.width <= 65 && r.height <= 65 && (t === '⚙️' || t === '⚙' || el.querySelector('svg'))) {
        el.style.display = '';
        if (!el.dataset.v54GearHook) {
          el.dataset.v54GearHook = '1';
          el.addEventListener('click', ev => {
            ev.stopImmediatePropagation();
            ev.preventDefault();
            v54OpenGearSettings();
          }, true);
        }
      }
      // Блокируем старое окно пароля 19081981, если оно попытается открыться
      if (el.offsetParent && /19081981|родительский контроль|введите пароль|пин-код/i.test(t) && el.clientHeight > 120 && el.clientHeight < 420) {
        const closeBtn = Array.from(el.querySelectorAll('button')).find(b => /отмена|закрыть|✕|×/i.test(b.textContent || ''));
        if (closeBtn) closeBtn.click();
        else el.style.display = 'none';
      }
    });

    // 2. В боковом меню ☰ убираем раздел "5. ПРОФИЛЬ И НАСТРОЙКИ" и "Выбор голоса"
    Array.from(document.querySelectorAll('div, span, b, p, button')).forEach(el => {
      if (!el.offsetParent) return;
      const t = (el.textContent || '').trim();
      if (/^5\.\s*ПРОФИЛЬ И НАСТРОЙКИ/i.test(t) || /Выбор голоса/i.test(t)) {
        el.style.display = 'none';
      }
    });
  }, 250);
})();
