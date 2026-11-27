(function(){
  // v38.0: Постоянное боковое меню (☰) на всех экранах с мультивыбором классов 1-11 и разделами
  window.v38OpenSideMenu = function() {
    const grs = new Set(window.v11GetGrades ? v11GetGrades() : [6]);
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
    const sel = new Set(window.v11GetGrades ? v11GetGrades() : [6]);
    if (sel.has(g)) { if (sel.size > 1) sel.delete(g); } else sel.add(g);
    const arr = Array.from(sel).sort((a,b) => a - b);
    localStorage.setItem('z3d_multi_grades', JSON.stringify(arr));
    localStorage.setItem('znanie_grade', String(arr[0]));
    localStorage.setItem('z3d_parent_grade', String(arr[0]));
    if (window.v11RefreshHub) v11RefreshHub();
    v38OpenSideMenu();
  };

  // Привязываем клик по жёлтому квадрату в левом верхнем углу к открытию бокового меню ☰
  setInterval(() => {
    const badge = Array.from(document.querySelectorAll('div, button, span')).find(el => {
      if (!el.offsetParent) return false;
      const r = el.getBoundingClientRect();
      return r.top >= 15 && r.top <= 85 && r.left >= 5 && r.left <= 65 && r.width >= 34 && r.width <= 68 && r.height >= 34 && r.height <= 68;
    });
    if (badge && !badge.dataset.v38MenuHook) {
      badge.dataset.v38MenuHook = '1';
      badge.style.cursor = 'pointer';
      badge.title = 'Открыть боковое меню';
      badge.addEventListener('click', ev => {
        ev.stopImmediatePropagation();
        v38OpenSideMenu();
      }, true);
    }
  }, 450);

  // Закрываем боковое меню по свайпу назад
  const origBack = window.handleAndroidBack;
  window.handleAndroidBack = function() {
    const sd = document.getElementById('v38_side_drawer');
    if (sd && sd.style.display !== 'none') { v38CloseSideMenu(); return; }
    if (origBack) origBack();
  };
})();
