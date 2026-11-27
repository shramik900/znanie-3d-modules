(function(){
  if (window.__v216OnlineLog) return;
  window.__v216OnlineLog = true;

  // Скрываем системные пакеты SESSION_LOG из СМС и чата
  const hideSessMo = new MutationObserver(() => {
    document.querySelectorAll('div, span, p').forEach(el => {
      if (el.children.length === 0 && (el.textContent || '').trim().startsWith('SESSION_LOG:')) {
        const b = el.closest('div[style*="border-radius"]') || el.parentElement;
        if (b) b.style.setProperty('display', 'none', 'important');
      }
    });
  });
  hideSessMo.observe(document.documentElement, { childList: true, subtree: true });

  function fmtTime(ts) {
    const d = new Date(ts || Date.now());
    return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
  }

  function getSessions() {
    try { return JSON.parse(localStorage.getItem('z3d_sessions_history') || '[]'); } catch (_) { return []; }
  }
  function saveAndPushSessions(list) {
    if (list.length > 30) list.length = 30;
    localStorage.setItem('z3d_sessions_history', JSON.stringify(list));
    if (typeof window.sendCmd === 'function') {
      try { window.sendCmd('SESSION_LOG:' + JSON.stringify(list.slice(0, 15))); } catch (_) {}
    }
  }

  const isParent = !!document.getElementById('v200_pult_card') || /Пульт|Эфир/i.test((document.title || '') + (document.body ? document.body.innerText : '').slice(0, 200));

  // 1. ЛОГИКА РЕБЁНКА: фиксируем точный вход в сеть и выход из сети
  if (!isParent) {
    function markEnter() {
      const list = getSessions();
      const now = Date.now();
      if (!list.length || list.outTs) {
        list.unshift({ inTs: now, inStr: fmtTime(now), lastTs: now, lastStr: fmtTime(now), outTs: null, outStr: '' });
      } else {
        list.lastTs = now;
        list.lastStr = fmtTime(now);
      }
      saveAndPushSessions(list);
    }

    function markLeave() {
      const list = getSessions();
      const now = Date.now();
      if (list.length && !list.outTs) {
        list.outTs = now;
        list.outStr = fmtTime(now);
        list.lastTs = now;
        list.lastStr = fmtTime(now);
        saveAndPushSessions(list);
      }
    }

    markEnter();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') markLeave();
      else markEnter();
    });
    window.addEventListener('pagehide', markLeave);

    setInterval(() => {
      if (document.visibilityState === 'visible') {
        const list = getSessions();
        const now = Date.now();
        if (!list.length || list.outTs) {
          list.unshift({ inTs: now, inStr: fmtTime(now), lastTs: now, lastStr: fmtTime(now), outTs: null, outStr: '' });
        } else {
          list.lastTs = now;
          list.lastStr = fmtTime(now);
        }
        saveAndPushSessions(list);
      }
    }, 3000);
  }

  // 2. ЛОГИКА РОДИТЕЛЯ: чтение SESSION_LOG и отрисовка статуса Онлайн/Оффлайн + журнала входов/выходов
  setInterval(() => {
    const parentMode = !!document.getElementById('v200_pult_card') || /Пульт|Эфир/i.test((document.title || '') + (document.body ? document.body.innerText : '').slice(0, 200));
    if (!parentMode) return;

    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === 'z3d_last_sess_raw') continue;
        const val = localStorage.getItem(k) || '';
        if (val.includes('SESSION_LOG:')) {
          const m = val.match(/SESSION_LOG:(\[[\s\S]*?\])/g);
          if (m && m.length) {
            const raw = m.at(-1).replace('SESSION_LOG:', '').replace(/\\"/g, '"');
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              localStorage.setItem('z3d_last_sess_raw', raw);
              localStorage.setItem('z3d_parent_sessions', JSON.stringify(parsed));
            }
          }
        }
      }
    } catch (_) {}

    const anchor = document.getElementById('v205_parent_stats_box') || Array.from(document.querySelectorAll('div, h2, h3, b')).find(el => el.offsetParent && /Эфир|Активность|Журнал/i.test((el.textContent || '').trim()) && el.getBoundingClientRect().top > 45 && el.getBoundingClientRect().top < 260);
    if (anchor && !document.getElementById('v216_online_box')) {
      const box = document.createElement('div');
      box.id = 'v216_online_box';
      box.style.cssText = 'background:linear-gradient(160deg,#090d16,#1e293b);border:1.5px solid #10b981;border-radius:18px;padding:12px;margin:10px 0;color:#fff;font-family:sans-serif;';
      anchor.parentElement.insertBefore(box, anchor);
    }

    const box = document.getElementById('v216_online_box');
    if (box) {
      let list = [];
      try { list = JSON.parse(localStorage.getItem('z3d_parent_sessions') || localStorage.getItem('z3d_sessions_history') || '[]'); } catch (_) {}
      const latest = list;
      const isOnline = latest && !latest.outTs && (Date.now() - (latest.lastTs || 0) < 10000);

      const statusBanner = latest
        ? (isOnline
            ? `<div style="background:rgba(16,185,129,0.2);border:1px solid #10b981;color:#6ee7b7;padding:7px 10px;border-radius:11px;font-size:13px;font-weight:900;margin-top:6px;">🟢 СЕЙЧАС ОНЛАЙН • В сети с ${latest.inStr}</div>`
            : `<div style="background:rgba(239,68,68,0.18);border:1px solid #ef4444;color:#fca5a5;padding:7px 10px;border-radius:11px;font-size:13px;font-weight:900;margin-top:6px;">🔴 ОФФЛАЙН • Вышел в ${latest.outStr || latest.lastStr}</div>`)
        : `<div style="font-size:12px;color:#94a3b8;margin-top:6px;">Ожидание первого входа ученика в сеть...</div>`;

      const rows = list.slice(0, 8).map((s, i) => {
        const endTs = s.outTs || s.lastTs || s.inTs;
        const durSec = Math.max(1, Math.round((endTs - s.inTs) / 1000));
        const m = Math.floor(durSec / 60), sec = durSec % 60;
        const durStr = m > 0 ? `${m} мин ${sec} сек` : `${sec} сек`;
        const activeNow = (i === 0 && isOnline);
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 9px;background:rgba(15,23,42,0.8);border:1px solid rgba(148,163,184,0.2);border-radius:10px;margin-top:5px;font-size:12px;">
            <div>
              <div>🟢 Вход: <b>${s.inStr}</b></div>
              <div>${activeNow ? '<span style="color:#34d399;">● Активен сейчас</span>' : `🔴 Выход: <b>${s.outStr || s.lastStr}</b>`}</div>
            </div>
            <div style="background:#1e293b;border:1px solid #38bdf8;color:#7dd3fc;padding:3px 8px;border-radius:8px;font-weight:800;font-size:11px;">⏱ ${durStr}</div>
          </div>
        `;
      }).join('');

      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <b style="font-size:14px;color:#34d399;">📡 Входы и выходы (Онлайн / Оффлайн)</b>
        </div>
        ${statusBanner}
        ${rows}
      `;
    }
  }, 1000);
})();
