(function(){
  if (window.__v47Loaded) return;
  window.__v47Loaded = true;

  // 1. Рюкзак и дневник с рабочими галочками ✅ и выводом выбранных предметов
  const SUBJS = ['Математика','Русский язык','Литература','Физика','Химия','Биология','История','География','Английский','Татарский','Информатика','Физкультура'];
  window.v47ToggleBag = function(name) {
    const bag = JSON.parse(localStorage.getItem('z3d_bag_v47') || '{}');
    bag[name] = !bag[name];
    localStorage.setItem('z3d_bag_v47', JSON.stringify(bag));
    v11OpenSchool('bag');
  };

  // 2. Рабочий диктант через нативный Android TTS + подсказка
  const DICT_POOL = [
    { w: 'Knowledge', tr: 'Знание (англ.)' },
    { w: 'Бәхет', tr: 'Счастье (тат.)' },
    { w: 'Искусство', tr: 'Словарное слово (рус.)' },
    { w: 'Environment', tr: 'Окружающая среда (англ.)' },
    { w: 'Мәктәп', tr: 'Школа (тат.)' },
    { w: 'Параллелограмм', tr: 'Геометрия (рус.)' }
  ];
  window.v47PlayDict = function() {
    const w = window._v47DictWord || 'Knowledge';
    try { if (window.AndroidBridge && window.AndroidBridge.speakText) { window.AndroidBridge.speakText(w); return; } } catch (_) {}
    try {
      const u = new SpeechSynthesisUtterance(w);
      u.lang = /[а-яё]/i.test(w) ? 'ru-RU' : 'en-US';
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (_) {}
  };

  // 3. Переопределяем окно Школы (Фото-ДЗ с выбором Камеры/Галереи, Рюкзак с галочками, Диктант)
  window.v11OpenSchool = function(tab, note) {
    const t = tab || 'hw';
    const bag = JSON.parse(localStorage.getItem('z3d_bag_v47') || '{}');
    const chosen = SUBJS.filter(s => !!bag[s]);
    let body = '';

    if (t === 'hw') {
      body = `<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:16px;padding:12px;text-align:left;">
        <b style="color:#38bdf8;font-size:14px;">📸 Сдать ДЗ по фото</b>
        ${note ? `<div style="background:rgba(16,185,129,0.22);border:1px solid #10b981;color:#6ee7b7;padding:8px;border-radius:10px;font-size:12px;font-weight:800;margin-top:6px;">${note}</div>` : ''}
        <input id="v11_hw_in" placeholder="Предмет и номер (напр. Алгебра №14)" style="width:100%;margin-top:8px;padding:10px;border-radius:12px;border:1px solid #475569;background:#090d16;color:#fff;font-size:14px;box-sizing:border-box;"/>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
          <label style="text-align:center;padding:12px 6px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border-radius:13px;font-weight:900;font-size:13px;cursor:pointer;">
            📷 Камера
            <input type="file" accept="image/*" capture="camera" style="display:none;" onchange="v11SendHw(this.files)"/>
          </label>
          <label style="text-align:center;padding:12px 6px;background:linear-gradient(135deg,#3b82f6,#1d4ed8);color:#fff;border-radius:13px;font-weight:900;font-size:13px;cursor:pointer;">
            🖼️ Галерея
            <input type="file" accept="image/*" style="display:none;" onchange="v11SendHw(this.files)"/>
          </label>
        </div>
      </div>`;
    } else if (t === 'bag') {
      const itemsHtml = SUBJS.map(s => {
        const on = !!bag[s];
        return `<div onclick="v47ToggleBag('${s}')" style="display:flex;align-items:center;justify-content:space-between;padding:9px 10px;background:${on?'rgba(16,185,129,0.25)':'#0f172a'};border:1px solid ${on?'#10b981':'#334155'};border-radius:11px;cursor:pointer;font-size:12px;font-weight:700;">
          <span>${s}</span><span>${on?'✅':'⬜'}</span>
        </div>`;
      }).join('');
      body = `<div style="background:#1e293b;border:1px solid #f59e0b;border-radius:16px;padding:11px;text-align:left;">
        <div style="background:#090d16;border:1px solid #fbbf24;border-radius:11px;padding:8px 10px;margin-bottom:8px;">
          <div style="font-size:11px;color:#fbbf24;font-weight:800;">🎒 Собрано в рюкзак (${chosen.length}):</div>
          <div style="font-size:12px;color:#f8fafc;margin-top:2px;font-weight:700;">${chosen.length ? chosen.join(', ') : 'Нажми на уроки ниже, чтобы поставить галочку ✅'}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:42vh;overflow-y:auto;">${itemsHtml}</div>
      </div>`;
    } else {
      const p = DICT_POOL[Math.floor(Math.random() * DICT_POOL.length)];
      window._v47DictWord = p.w;
      body = `<div style="background:#1e293b;border:1px solid #8b5cf6;border-radius:16px;padding:12px;text-align:center;">
        <b style="color:#c084fc;font-size:15px;">🎙️ Голосовой диктант</b>
        <p style="font-size:13px;color:#cbd5e1;margin:6px 0;">Подсказка: <b>${p.tr}</b></p>
        <div id="v47_peek" style="display:none;background:#090d16;color:#38bdf8;font-weight:900;font-size:18px;padding:6px;border-radius:10px;margin-bottom:8px;">${p.w}</div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button onclick="v47PlayDict()" style="flex:1;padding:9px;background:#3b82f6;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:12px;">🔊 Слушать слово</button>
          <button onclick="const el=document.getElementById('v47_peek');el.style.display='block';setTimeout(()=>el.style.display='none',2000);" style="flex:1;padding:9px;background:#475569;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:12px;">👁️ Показать (2с)</button>
        </div>
        <input id="v47_dict_in" placeholder="Введи слово..." style="width:100%;padding:10px;border-radius:12px;border:1px solid #475569;background:#090d16;color:#fff;text-align:center;box-sizing:border-box;"/>
        <button onclick="const v=(document.getElementById('v47_dict_in').value||'').trim().toLowerCase();if(v===window._v47DictWord.toLowerCase()){localStorage.setItem('znanie_coins',String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+20));alert('✅ Верно! +20 🪙');v11OpenSchool('dict');}else alert('❌ Правильно: '+window._v47DictWord);" style="width:100%;margin-top:8px;padding:11px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:900;">✅ Проверить (+20 🪙)</button>
      </div>`;
    }

    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:14px;max-width:355px;width:100%;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;cursor:move;">
        <b>🏫 Школа и Портфель 3D</b>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px;">
        <button onclick="v11OpenSchool('hw')" style="padding:8px 4px;border-radius:12px;background:${t==='hw'?'#2563eb':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">📸 Фото-ДЗ</button>
        <button onclick="v11OpenSchool('bag')" style="padding:8px 4px;border-radius:12px;background:${t==='bag'?'#d97706':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">🎒 Рюкзак</button>
        <button onclick="v11OpenSchool('dict')" style="padding:8px 4px;border-radius:12px;background:${t==='dict'?'#7c3aed':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">🎙️ Диктант</button>
      </div>
      ${body}
    </div>`);
  };
})();
(function(){
  // 4. Убираем плашку "🎓 Классы (мультивыбор)" с главного экрана (теперь классы выбираются в боковом меню ☰)
  // и обновляем счётчик "Цель дня: X / 10 билета" + перелистывание "Далее"
  setInterval(() => {
    const hub = document.getElementById('v11_hub');
    if (hub) {
      const lDone = localStorage.getItem('z3d_lesson10_' + new Date().toLocaleDateString()) ? ' ✅' : '';
      const sig = 'v47_' + lDone;
      if (hub.dataset.v47Hub !== sig || /Классы/i.test(hub.textContent || '')) {
        hub.dataset.v47Hub = sig;
        hub.innerHTML = `
          <div class="v11_tile" onclick="v11OpenSchool('hw')" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">🏫 Школа • Фото-ДЗ</div>
          <div class="v11_tile" onclick="v11OpenSchool('bag')" style="background:linear-gradient(135deg,#d97706,#b45309);">🎒 Рюкзак и Дневник</div>
          <div class="v11_tile" onclick="v16OpenDailyLesson()" style="background:linear-gradient(135deg,#ec4899,#be185d);">📚 Урок дня (10 карт.)${lDone}</div>
          <div class="v11_tile" onclick="v11OpenTasks()" style="background:linear-gradient(135deg,#10b981,#047857);">📋 Задачи дня</div>
        `;
      }
    }

    // Обновляем прогресс "Цель дня: X / 10 билета" по реально пройденным билетам сегодня
    const today = new Date().toLocaleDateString();
    const dayCnt = parseInt(localStorage.getItem('z3d_day_tickets_' + today) || '0', 10);
    const goalEl = Array.from(document.querySelectorAll('div, span, b')).find(el => el.children.length === 0 && el.offsetParent && /Цель дня:\s*\d+\s*\/\s*10/i.test(el.textContent || ''));
    if (goalEl) {
      const targetTxt = `🎯 Цель дня: ${Math.min(10, dayCnt)} / 10 билета`;
      if (goalEl.textContent.trim() !== targetTxt) goalEl.textContent = targetTxt;
    }

    // Если в билете нажата кнопка "Далее ->", сбрасываем кэш вопроса, чтобы следующий вопрос был новым
    const nextBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /далее/i.test(b.textContent || ''));
    if (nextBtn && !nextBtn.dataset.v47Next) {
      nextBtn.dataset.v47Next = '1';
      nextBtn.addEventListener('click', () => {
        window._v45ForceNew = Date.now();
        const txt = document.body.innerText || '';
        if (/16\s*\/\s*16/.test(txt)) {
          const cur = parseInt(localStorage.getItem('z3d_day_tickets_' + today) || '0', 10);
          localStorage.setItem('z3d_day_tickets_' + today, String(cur + 1));
        }
      }, true);
    }
  }, 300);

  // 5. Железный перехват свайпа назад и кнопки "Назад" на любом уровне
  window.addEventListener('popstate', e => {
    try { history.pushState({z3d: 47}, ''); } catch (_) {}
    if (window.handleAndroidBack) window.handleAndroidBack();
  });
})();
(function(){
  // 4. Убираем плашку "🎓 Классы (мультивыбор)" с главного экрана (теперь классы выбираются в боковом меню ☰)
  // и обновляем счётчик "Цель дня: X / 10 билета" + перелистывание "Далее"
  setInterval(() => {
    const hub = document.getElementById('v11_hub');
    if (hub) {
      const lDone = localStorage.getItem('z3d_lesson10_' + new Date().toLocaleDateString()) ? ' ✅' : '';
      const sig = 'v47_' + lDone;
      if (hub.dataset.v47Hub !== sig || /Классы/i.test(hub.textContent || '')) {
        hub.dataset.v47Hub = sig;
        hub.innerHTML = `
          <div class="v11_tile" onclick="v11OpenSchool('hw')" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">🏫 Школа • Фото-ДЗ</div>
          <div class="v11_tile" onclick="v11OpenSchool('bag')" style="background:linear-gradient(135deg,#d97706,#b45309);">🎒 Рюкзак и Дневник</div>
          <div class="v11_tile" onclick="v16OpenDailyLesson()" style="background:linear-gradient(135deg,#ec4899,#be185d);">📚 Урок дня (10 карт.)${lDone}</div>
          <div class="v11_tile" onclick="v11OpenTasks()" style="background:linear-gradient(135deg,#10b981,#047857);">📋 Задачи дня</div>
        `;
      }
    }

    // Обновляем прогресс "Цель дня: X / 10 билета" по реально пройденным билетам сегодня
    const today = new Date().toLocaleDateString();
    const dayCnt = parseInt(localStorage.getItem('z3d_day_tickets_' + today) || '0', 10);
    const goalEl = Array.from(document.querySelectorAll('div, span, b')).find(el => el.children.length === 0 && el.offsetParent && /Цель дня:\s*\d+\s*\/\s*10/i.test(el.textContent || ''));
    if (goalEl) {
      const targetTxt = `🎯 Цель дня: ${Math.min(10, dayCnt)} / 10 билета`;
      if (goalEl.textContent.trim() !== targetTxt) goalEl.textContent = targetTxt;
    }

    // Если в билете нажата кнопка "Далее ->", сбрасываем кэш вопроса, чтобы следующий вопрос был новым
    const nextBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /далее/i.test(b.textContent || ''));
    if (nextBtn && !nextBtn.dataset.v47Next) {
      nextBtn.dataset.v47Next = '1';
      nextBtn.addEventListener('click', () => {
        window._v45ForceNew = Date.now();
        const txt = document.body.innerText || '';
        if (/16\s*\/\s*16/.test(txt)) {
          const cur = parseInt(localStorage.getItem('z3d_day_tickets_' + today) || '0', 10);
          localStorage.setItem('z3d_day_tickets_' + today, String(cur + 1));
        }
      }, true);
    }
  }, 300);

  // 5. Железный перехват свайпа назад и кнопки "Назад" на любом уровне
  window.addEventListener('popstate', e => {
    try { history.pushState({z3d: 47}, ''); } catch (_) {}
    if (window.handleAndroidBack) window.handleAndroidBack();
  });
})();
