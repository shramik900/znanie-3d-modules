(function(){
  if (window.__v205ActivityLog) return;
  window.__v205ActivityLog = true;

  const hideActMo = new MutationObserver(() => {
    document.querySelectorAll('div, span, p').forEach(el => {
      if (el.children.length === 0 && (el.textContent || '').trim().startsWith('ACTIVITY_LOG:')) {
        const b = el.closest('div[style*="border-radius"]') || el.parentElement;
        if (b) b.style.setProperty('display', 'none', 'important');
      }
    });
  });
  hideActMo.observe(document.documentElement, { childList: true, subtree: true });

  function detectCurrentZone() {
    const modal = document.getElementById('v11_modal_ov');
    const isModal = modal && modal.style.display !== 'none';
    const bodyTxt = isModal ? (modal.textContent || '') : (document.body.textContent || '');
    if (isModal) {
      if (/Эверест/i.test(bodyTxt)) return '⛰️ Олимпиада «Эверест»';
      if (/РОЦ РТ|Республиканская олимпиада/i.test(bodyTxt)) return '🏛️ Олимпиада РОЦ РТ';
      if (/ВсОШ|Всероссийская олимпиада/i.test(bodyTxt)) return '🏆 Олимпиада ВсОШ';
      if (/Блиц-турнир/i.test(bodyTxt)) return '⚡ Блиц-турнир';
      if (/Экзамен/i.test(bodyTxt)) return '📝 Экзамен';
      if (/Работа над ошибками/i.test(bodyTxt)) return '❌ Работа над ошибками';
      if (/3D Шахматы/i.test(bodyTxt)) return '♟️ 3D Шахматы';
      if (/Кубики/i.test(bodyTxt)) return '🧩 Кубики и монеты';
      const subjs = ['Математика', 'Русский язык', 'Литература', 'Окружающий мир', 'Английский язык', 'Татарский язык', 'Физика', 'Химия', 'Биология', 'История', 'География', 'Обществознание', 'Информатика', 'ОБЗР', 'ИЗО и Музыка', 'Технология'];
      const found = subjs.find(s => bodyTxt.includes(s));
      if (found) return `📚 Предмет: ${found}`;
    }
    return '🏠 Главный экран';
  }

  let lastZone = '', secTick = 0;
  setInterval(() => {
    const isParent = !!document.getElementById('v200_pult_card') || /Пульт|Эфир/i.test((document.title || '') + (document.body.innerText || '').slice(0, 200));
    if (!isParent) {
      const zone = detectCurrentZone();
      let stats = {};
      try { stats = JSON.parse(localStorage.getItem('z3d_kid_time_stats') || '{}'); } catch (_) {}
      if (!stats[zone]) stats[zone] = { sec: 0, last: '' };
      stats[zone].sec += 1;
      const now = new Date();
      stats[zone].last = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      stats.__active = zone;
      localStorage.setItem('z3d_kid_time_stats', JSON.stringify(stats));
      secTick++;
      if ((zone !== lastZone || secTick % 3 === 0) && typeof window.sendCmd === 'function') {
        lastZone = zone;
        try { window.sendCmd('ACTIVITY_LOG:' + JSON.stringify(stats)); } catch (_) {}
      }
    } else if (window.v205RenderParentStats) {
      window.v205RenderParentStats();
    }
  }, 1000);
})();
(function(){
  window.v205RenderParentStats = function() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === 'z3d_parent_view_stats') continue;
        const val = localStorage.getItem(k) || '';
        if (val.includes('ACTIVITY_LOG:')) {
          const m = val.match(/ACTIVITY_LOG:(\{[\s\S]*?\}\})/g);
          if (m && m.length) {
            const rawJson = m.at(-1).replace('ACTIVITY_LOG:', '').replace(/\\"/g, '"');
            JSON.parse(rawJson);
            localStorage.setItem('z3d_parent_view_stats', rawJson);
          }
        }
      }
    } catch (_) {}

    const anchor = Array.from(document.querySelectorAll('div, h2, h3, b')).find(el => el.offsetParent && /Эфир|Активность|Журнал|Статистика/i.test((el.textContent || '').trim()) && el.getBoundingClientRect().top > 45 && el.getBoundingClientRect().top < 260);
    if (anchor && !document.getElementById('v205_parent_stats_box')) {
      const box = document.createElement('div');
      box.id = 'v205_parent_stats_box';
      box.style.cssText = 'background:linear-gradient(160deg,#0f172a,#1e293b);border:1.5px solid #38bdf8;border-radius:18px;padding:12px;margin:10px 0;color:#fff;font-family:sans-serif;';
      anchor.parentElement.insertBefore(box, anchor.nextSibling);
    }

    const box = document.getElementById('v205_parent_stats_box');
    if (box) {
      let data = {};
      try { data = JSON.parse(localStorage.getItem('z3d_parent_view_stats') || localStorage.getItem('z3d_kid_time_stats') || '{}'); } catch (_) {}
      const activeZone = data.__active || '';
      const entries = Object.entries(data).filter(([k]) => k !== '__active').sort((a, b) => (b.sec || 0) - (a.sec || 0));
      const rowsHtml = entries.length ? entries.map(([name, info]) => {
        const mins = Math.floor((info.sec || 0) / 60), secs = (info.sec || 0) % 60;
        const timeStr = mins > 0 ? `${mins} мин ${secs} сек` : `${secs} сек`;
        const isNow = name === activeZone;
        return `<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;background:${isNow ? 'rgba(16,185,129,0.18)' : 'rgba(15,23,42,0.75)'};border:1px solid ${isNow ? '#10b981' : 'rgba(56,189,248,0.25)'};border-radius:11px;margin-top:6px;"><div><div style="font-size:13px;font-weight:800;color:#f8fafc;">${name} ${isNow ? '<span style="color:#34d399;font-size:11px;">● сейчас</span>' : ''}</div><div style="font-size:10px;color:#94a3b8;">Обновлено: ${info.last || 'сейчас'}</div></div><div style="background:${isNow ? '#059669' : '#0284c7'};color:#fff;font-size:12px;font-weight:900;padding:4px 9px;border-radius:9px;white-space:nowrap;">⏱ ${timeStr}</div></div>`;
      }).join('') : '<div style="font-size:12px;color:#94a3b8;margin-top:6px;">Ожидание данных от ученика... Как только ребёнок откроет предмет или олимпиаду, здесь пойдёт посекундный отсчёт.</div>';
      box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:14px;color:#38bdf8;">📊 Подробно: предметы и олимпиады</b><span style="font-size:11px;color:#6ee7b7;">● Постоянный учёт</span></div>${rowsHtml}`;
    }
  };
})();
