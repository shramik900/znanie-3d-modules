(function(){
  if (window.__v39Loaded) return;
  window.__v39Loaded = true;

  window.v11GetGrades = function() {
    try {
      const raw = JSON.parse(localStorage.getItem('z3d_multi_grades') || '[]');
      const clean = Array.isArray(raw) ? raw.map(Number).filter(n => n >= 1 && n <= 11) : [];
      if (clean.length > 0) return clean;
    } catch (_) {}
    const pGr = parseInt(localStorage.getItem('z3d_parent_grade') || '0', 10);
    if (pGr >= 1 && pGr <= 11) return [pGr];
    const zGr = parseInt(localStorage.getItem('znanie_grade') || '0', 10);
    if (zGr >= 1 && zGr <= 11) return [zGr];
    return Array.of(6);
  };

  window.v38OpenSideMenu = function() {
    const grs = new Set(window.v11GetGrades());
    const classBtns = Array.from({length: 11}, (_, i) => i + 1).map(g => {
      const on = grs.has(g);
      return `<button onclick="v38ToggleMenuGrade(${g})" style="padding:10px 4px;border-radius:12px;border:2px solid ${on?'#38bdf8':'#334155'};background:${on?'linear-gradient(135deg,#2563eb,#1d4ed8)':'#1e293b'};color:#fff;font-weight:800;font-size:13px;">${g} кл.${on?' ✓':''}</button>`;
    }).join('');

    let ov = document.getElementById('v38_side_drawer');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v38_side_drawer';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999998;background:rgba(6,10,19,0.78);backdrop-filter:blur(6px);display:flex;justify-content:flex-start;font-family:sans-serif;color:#fff;';
      ov.onclick = e => { if (e.target === ov) v38CloseSideMenu(); };
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    ov.innerHTML = `
      <div style="width:285px;max-width:82vw;height:100%;background:linear-gradient(180deg,#0f172a 0%,#1e1b4b 100%);border-right:1px solid #38bdf8;padding:16px 14px;overflow-y:auto;box-shadow:10px 0 30px rgba(0,0,0,0.6);box-sizing:border-box;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-top:16px;">
          <b style="font-size:18px;color:#38bdf8;">🦖 Знание 3D • Меню</b>
          <button onclick="v38CloseSideMenu()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:32px;height:32px;font-weight:900;">✕</button>
        </div>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;font-weight:700;">🎓 Выбери класс (можно несколько):</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px;">${classBtns}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button onclick="v38CloseSideMenu();const b=Array.from(document.querySelectorAll('button')).find(x=>/предметы/i.test(x.textContent||''));if(b)b.click();" style="padding:12px;background:#1e293b;border:1px solid #475569;border-radius:14px;color:#fff;font-weight:800;text-align:left;">🏠 Все школьные предметы</button>
          <button onclick="v38CloseSideMenu();if(window.v16OpenDailyLesson)v16OpenDailyLesson();" style="padding:12px;background:linear-gradient(135deg,#ec4899,#be185d);border:none;border-radius:14px;color:#fff;font-weight:800;text-align:left;">📚 Урок дня (10 карточек)</button>
          <button onclick="v38CloseSideMenu();if(window.v11OpenSchool)v11OpenSchool('hw');" style="padding:12px;background:linear-gradient(135deg,#2563eb,#1d4ed8);border:none;border-radius:14px;color:#fff;font-weight:800;text-align:left;">🏫 Школа • Фото-ДЗ</button>
          <button onclick="v38CloseSideMenu();if(window.v11OpenSchool)v11OpenSchool('bag');" style="padding:12px;background:linear-gradient(135deg,#d97706,#b45309);border:none;border-radius:14px;color:#fff;font-weight:800;text-align:left;">🎒 Рюкзак и Таймер</button>
          <button onclick="v38CloseSideMenu();if(window.v11OpenTasks)v11OpenTasks();" style="padding:12px;background:linear-gradient(135deg,#10b981,#047857);border:none;border-radius:14px;color:#fff;font-weight:800;text-align:left;">📋 Задачи дня</button>
        </div>
      </div>
    `;
  };

  window.v38CloseSideMenu = function() {
    const ov = document.getElementById('v38_side_drawer');
    if (ov) ov.style.display = 'none';
  };

  window.v38ToggleMenuGrade = function(g) {
    const sel = new Set(window.v11GetGrades());
    if (sel.has(g)) { if (sel.size > 1) sel.delete(g); } else sel.add(g);
    const arr = Array.from(sel).sort((a,b) => a - b);
    localStorage.setItem('z3d_multi_grades', JSON.stringify(arr));
    localStorage.setItem('znanie_grade', String(arr.at(0)));
    localStorage.setItem('z3d_parent_grade', String(arr.at(0)));
    if (window.v11RefreshHub) v11RefreshHub();
    v38OpenSideMenu();
  };

  setInterval(() => {
    const grs = window.v11GetGrades();
    const grLabel = grs.join(',') + ' класс';
    const grShort = '(' + grs.join(',') + ' кл.)';

    // 1. Обновляем класс в красной шапке ("11 класс •" -> "5,6 класс •") и возле имени ("Илдар (11 кл.)" -> "Илдар (5,6 кл.)")
    Array.from(document.querySelectorAll('div, span, b')).forEach(el => {
      if (el.children.length > 0 || !el.offsetParent) return;
      const t = (el.textContent || '').trim();
      if (/^[\d,\s]+\s*класс\s*•/.test(t) && !t.startsWith(grLabel + ' •')) {
        el.textContent = t.replace(/^[\d,\s]+\s*класс\s*•/, grLabel + ' •');
      }
      if (/\([\d,\s]+\s*кл\.\)/.test(t) && !t.includes(grShort)) {
        el.textContent = t.replace(/\([\d,\s]+\s*кл\.\)/, grShort);
      }
    });

    // 2. Обновляем цифру класса в жёлтом квадрате слева вверху и привязываем к нему открытие меню ☰
    const badge = Array.from(document.querySelectorAll('div, button, span')).find(el => {
      if (!el.offsetParent) return false;
      const r = el.getBoundingClientRect();
      return r.top >= 15 && r.top <= 85 && r.left >= 5 && r.left <= 65 && r.width >= 34 && r.width <= 68 && r.height >= 34 && r.height <= 68;
    });
    if (badge) {
      if (/^\d{1,2}$/.test((badge.textContent || '').trim()) && badge.textContent.trim() !== String(grs.at(0))) {
        badge.textContent = String(grs.at(0));
      }
      if (!badge.dataset.v39MenuHook) {
        badge.dataset.v39MenuHook = '1';
        badge.style.cursor = 'pointer';
        badge.addEventListener('click', ev => { ev.stopImmediatePropagation(); v38OpenSideMenu(); }, true);
      }
    }

    // 3. Автоматически переключаем пустой фильтр "Улучшить" на "Все" на экране билетов
    const allTabBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && (b.textContent || '').trim() === 'Все');
    const numInp = Array.from(document.querySelectorAll('input')).find(i => i.offsetParent && /номер билета/i.test(i.placeholder || ''));
    if (allTabBtn && numInp) {
      const ticketBtns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent && /^Билет\s*№/i.test((b.textContent || '').trim()));
      if (ticketBtns.length === 0 && !allTabBtn.dataset.v39Clicked) {
        allTabBtn.dataset.v39Clicked = '1';
        allTabBtn.click();
        setTimeout(() => { allTabBtn.dataset.v39Clicked = ''; }, 1500);
      }
    }
  }, 400);

  const origBack = window.handleAndroidBack;
  window.handleAndroidBack = function() {
    const sd = document.getElementById('v38_side_drawer');
    if (sd && sd.style.display !== 'none') { v38CloseSideMenu(); return; }
    if (origBack) origBack();
  };
})();
(function(){
  const prevBack = window.handleAndroidBack;
  window.handleAndroidBack = function() {
    // 1. Закрываем боковое меню или модальные окна, если открыты
    const sd = document.getElementById('v38_side_drawer');
    if (sd && sd.style.display !== 'none') { v38CloseSideMenu(); return; }
    if (window.v11GoBack && window.v11GoBack()) return;

    // 2. Если мы на экране "Билеты" — нажимаем кнопку "← Предметы" для возврата на главный экран
    const subjBackBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /предметы/i.test(b.textContent || ''));
    if (subjBackBtn) { subjBackBtn.click(); return; }

    // 3. Остальные экраны (Черновик, Выход из билета, Назад)
    if (prevBack) prevBack();
  };
})();
(function(){
  // v41.0: Универсальный возврат "Назад" по свайпу и экранной кнопке на каждом экране
  window.handleAndroidBack = function() {
    // 1. Закрываем боковое меню ☰
    const sd = document.getElementById('v38_side_drawer');
    if (sd && sd.style.display !== 'none') { v38CloseSideMenu(); return; }

    // 2. Пошагово возвращаемся по стеку модальных окон (Школа, Рюкзак, Урок дня, Темы учебника, Классы)
    if (window.v11GoBack && window.v11GoBack()) return;

    // 3. Закрываем шторки скрепки, эмодзи, звонок и всплывающие окна live_sync
    const ovIds = Array.of('k_att_sheet', 'k_emo_box', 'kid_pin_modal', 'kid_settings_box', 'everest_ov', 'parent_msg_box');
    for (let i = 0; i < ovIds.length; i++) {
      const el = document.getElementById(ovIds[i]);
      if (el && el.style.display !== 'none') {
        if (window._inCall && ovIds[i] === 'parent_msg_box' && window.endKidCall) { endKidCall('video', 'hangup'); return; }
        el.style.display = 'none';
        if (ovIds[i] === 'parent_msg_box') el.innerHTML = '';
        return;
      }
    }

    // 4. Закрываем семейный чат, если открыт
    const cm = document.getElementById('kid_chat_modal');
    if (cm && cm.style.display !== 'none') { cm.style.display = 'none'; return; }

    // 5. Если открыт Черновик (на весь экран) — нажимаем "Свернуть"
    const minBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /свернуть/i.test(b.textContent || ''));
    if (minBtn) { minBtn.click(); return; }

    // 6. Если ребёнок внутри билета ("Выйти") — спрашиваем подтверждение выхода к списку билетов
    const exitTicketBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    if (exitTicketBtn) {
      if (window.v11Modal) {
        v11Modal(`<div style="background:#131b2e;border:1px solid #38bdf8;border-radius:22px;padding:20px;max-width:305px;text-align:center;">
          <div style="font-size:40px;margin-bottom:6px;">⚠️</div>
          <b style="font-size:17px;">Выйти из билета?</b>
          <p style="font-size:13px;color:#cbd5e1;margin:8px 0 14px;">Вернуться назад к списку билетов?</p>
          <div style="display:flex;gap:10px;">
            <button onclick="v11Close()" style="flex:1;padding:11px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:800;">Остаться</button>
            <button id="v41_yes_exit" style="flex:1;padding:11px;background:#ef4444;color:#fff;border:none;border-radius:12px;font-weight:800;">Выйти</button>
          </div>
        </div>`, true);
        document.getElementById('v41_yes_exit').onclick = () => { v11Close(); exitTicketBtn.click(); };
      } else {
        exitTicketBtn.click();
      }
      return;
    }

    // 7. Если мы на экране "Билеты", "Эверест", "Портфолио" или "Настройки" — нажимаем любую кнопку возврата ("← Предметы", "← Назад", "✕")
    const backBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /(предметы|назад|главная|закрыть|^←|^‹|^✕$|^×$)/i.test((b.textContent || '').trim()));
    if (backBtn) { backBtn.click(); return; }

    // 8. Откат истории браузера WebView
    if (window.history.length > 1) window.history.back();
  };
})();
(function(){
  // v42.0: Перехват свайпа вправо/влево от краёв экрана прямо внутри WebView + защита истории
  try { history.pushState({z3d:1}, ''); window.addEventListener('popstate', () => { history.pushState({z3d:1}, ''); if (window.handleAndroidBack) window.handleAndroidBack(); }); } catch (_) {}
  let sx = 0, sy = 0, edge = false;
  document.addEventListener('touchstart', e => {
    const t = e.touches && e.touches.item(0); if (!t) return;
    sx = t.clientX; sy = t.clientY;
    edge = (sx < 42 || sx > window.innerWidth - 42);
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (!edge) return; edge = false;
    const t = e.changedTouches && e.changedTouches.item(0); if (!t) return;
    if (Math.abs(t.clientX - sx) > 55 && Math.abs(t.clientY - sy) < 60) {
      if (window.handleAndroidBack) window.handleAndroidBack();
    }
  }, { passive: true });
})();
