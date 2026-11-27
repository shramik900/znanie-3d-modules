(function(){
  if (window.__v71ParentControl) return;
  window.__v71ParentControl = true;

  const OLYMPS = [
    { id:'everest', name:'🏔️ Олимпиада «Эверест» (1–11 кл.)' },
    { id:'rocrt',   name:'🏛️ Республиканская олимпиада РОЦ РТ (4–11 кл.)' },
    { id:'vsosh',   name:'🏆 ВсОШ • Муниципальный этап Заинский р-н (4–11 кл.)' },
    { id:'kfu',     name:'🎓 Межрегиональная олимпиада КФУ (5–11 кл.)' },
    { id:'inno',    name:'🚀 Олимпиада Университета Иннополис (7–11 кл.)' },
    { id:'kai',     name:'✈️ Олимпиада КНИТУ-КАИ «Звезда» (6–11 кл.)' },
    { id:'khti',    name:'🧪 Олимпиада КНИТУ-КХТИ «Будущее химии» (8–11 кл.)' },
    { id:'euler',   name:'📐 Олимпиада им. Л. Эйлера и Максвелла (7–8 кл.)' },
    { id:'tat_int', name:'🕌 Международная олимпиада по татарскому яз. (8–11 кл.)' },
    { id:'zainsk',  name:'🌟 Олимпиада «Юные знатоки Заинска» (1–8 кл.)' }
  ];

  // Разбираем телеметрию от ребёнка (общее время по зонам + подробный лог)
  setInterval(() => {
    const raw = localStorage.getItem('z3d_chat_msgs') || '';
    const matches = raw.match(/TELEMETRY:(\{[^\n"<]+\})/g);
    if (matches && matches.length) {
      try {
        const data = JSON.parse(matches[matches.length - 1].replace('TELEMETRY:', ''));
        if (data.zones) localStorage.setItem('z3d_p_view_zones', JSON.stringify(data.zones));
        if (data.logs) localStorage.setItem('z3d_p_view_logs', JSON.stringify(data.logs));
        if (data.olymp) localStorage.setItem('z3d_p_cur_olymp', data.olymp);
      } catch (_) {}
    }

    if (document.getElementById('v71_parent_hub')) return;
    const host = document.querySelector('main') || document.body;
    const box = document.createElement('div');
    box.id = 'v71_parent_hub';
    box.style.cssText = 'background:#0f172a;border:1px solid #38bdf8;border-radius:20px;padding:14px;margin:12px;color:#fff;font-family:sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.4);';

    const grBtns = Array.from({length: 11}, (_, i) => i + 1).map(g =>
      `<button type="button" onclick="v71PTogGr(${g},this)" style="padding:7px 2px;border-radius:9px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:11px;font-weight:800;">${g} кл.</button>`
    ).join('');
    const olOpts = OLYMPS.map(o => `<option value="${o.id}|${o.name}">${o.name}</option>`).join('');

    box.innerHTML = `
      <div style="font-size:15px;font-weight:900;color:#38bdf8;margin-bottom:8px;">🎛️ Управление обучением ребёнка (оба родителя)</div>
      <div style="font-size:12px;color:#94a3b8;margin-bottom:5px;font-weight:700;">1. Выберите классы для ребёнка (1–11 кл.):</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:8px;">${grBtns}</div>
      <button type="button" onclick="v71PSendGrades()" style="width:100%;padding:9px;margin-bottom:12px;border-radius:11px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:12px;">✅ Назначить классы ребёнку</button>

      <div style="font-size:12px;color:#fbbf24;margin-bottom:5px;font-weight:700;">2. Выберите Олимпиаду (у ребёнка откроется сразу без выбора):</div>
      <select id="v71_p_ol_sel" style="width:100%;padding:9px;border-radius:11px;border:1px solid #f59e0b;background:#1e293b;color:#fff;font-size:12px;font-weight:700;margin-bottom:7px;">${olOpts}</select>
      <button type="button" onclick="v71PSendOlymp()" style="width:100%;padding:9px;margin-bottom:14px;border-radius:11px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-weight:900;font-size:12px;">⛰️ Назначить выбранную олимпиаду ребёнку</button>

      <div style="background:#1e293b;border-radius:14px;padding:10px;margin-bottom:10px;border:1px solid #334155;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <b style="font-size:13px;color:#34d399;">⏱️ Общее время и где был ребёнок:</b>
          <span id="v71_total_tm" style="background:#065f46;color:#6ee7b7;padding:2px 8px;border-radius:8px;font-size:11px;font-weight:900;">0 мин.</span>
        </div>
        <div id="v71_zones_list" style="font-size:12px;color:#cbd5e1;display:flex;flex-direction:column;gap:4px;"></div>
      </div>

      <div style="background:#1e293b;border-radius:14px;padding:10px;border:1px solid #334155;">
        <b style="font-size:13px;color:#38bdf8;display:block;margin-bottom:6px;">📜 Подробный лог действий (нажми на строку):</b>
        <div id="v71_logs_list" style="max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;"></div>
      </div>
    `;
    host.insertBefore(box, host.firstChild);
    v71RefreshTelemetryUI();
  }, 500);

  window.v71RefreshTelemetryUI = function() {
    const zEl = document.getElementById('v71_zones_list');
    const lEl = document.getElementById('v71_logs_list');
    const tEl = document.getElementById('v71_total_tm');
    if (!zEl || !lEl) return;

    const zones = JSON.parse(localStorage.getItem('z3d_p_view_zones') || '{"🏠 Главный экран":60}');
    let totalSec = 0;
    const zRows = Object.entries(zones).map(([k, sec]) => {
      totalSec += Number(sec) || 0;
      const mins = Math.max(1, Math.round((Number(sec) || 0) / 60));
      return `<div style="display:flex;justify-content:space-between;background:#0f172a;padding:5px 8px;border-radius:8px;"><span>${k}</span><b style="color:#38bdf8;">${mins} мин.</b></div>`;
    });
    if (tEl) tEl.textContent = `Всего: ${Math.max(1, Math.round(totalSec / 60))} мин.`;
    zEl.innerHTML = zRows.join('') || '<div>Пока нет данных за сегодня</div>';

    const logs = JSON.parse(localStorage.getItem('z3d_p_view_logs') || '[]');
    if (!logs.length) {
      lEl.innerHTML = '<div style="font-size:12px;color:#94a3b8;">Ожидаем действия ребёнка...</div>';
      return;
    }
    lEl.innerHTML = logs.map((it, idx) => `
      <div onclick="v71ShowLogDetail(${idx})" style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:7px 9px;cursor:pointer;">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#38bdf8;font-weight:800;">
          <span>${it.zone}</span><span>🕒 ${it.tm} ›</span>
        </div>
        <div style="font-size:12px;color:#fff;font-weight:700;margin-top:2px;">${it.title}</div>
      </div>
    `).join('');
  };

  window.v71ShowLogDetail = function(idx) {
    const logs = JSON.parse(localStorage.getItem('z3d_p_view_logs') || '[]');
    const it = logs[idx];
    if (!it) return;
    alert(`🕒 Время: ${it.tm}\n📍 Раздел: ${it.zone}\n📌 Действие: ${it.title}\n\n📝 Подробности:\n${it.detail}`);
  };

  setInterval(v71RefreshTelemetryUI, 2500);

  window.__v71PGr = new Set();
  window.v71PTogGr = function(g, btn) {
    if (window.__v71PGr.has(g)) { if (window.__v71PGr.size > 1) window.__v71PGr.delete(g); }
    else window.__v71PGr.add(g);
    const on = window.__v71PGr.has(g);
    btn.style.background = on ? '#10b981' : '#1e293b';
  };
  window.v71PSendGrades = function() {
    const arr = Array.from(window.__v71PGr).sort((a, b) => a - b);
    try { if (window.sendCmd) sendCmd('SET_GRADES:' + JSON.stringify(arr)); } catch (_) {}
    try { if (window.sendChatMsg) sendChatMsg(`🎓 Родитель выбрал классы: ${arr.join(', ')} кл.`); } catch (_) {}
    alert('✅ Классы (' + arr.join(', ') + ' кл.) установлены для ребёнка и синхронизированы!');
  };
  window.v71PSendOlymp = function() {
    const val = (document.getElementById('v71_p_ol_sel') || {}).value || 'rocrt|🏛️ Олимпиада РОЦ РТ';
    const [id, name] = val.split('|');
    try { if (window.sendCmd) sendCmd(`SET_OLYMP:${id}|${name}`); } catch (_) {}
    try { if (window.sendChatMsg) sendChatMsg(`⛰️ Родитель назначил олимпиаду: ${name}`); } catch (_) {}
    alert('✅ Олимпиада «' + name + '» назначена! Ребёнок зайдёт в неё сразу без выбора.');
  };
})();
(function(){
  // v72.0: Синхронизация выбранных классов и олимпиады между обоими родительскими телефонами
  setInterval(() => {
    const raw = localStorage.getItem('z3d_chat_msgs') || '';

    // 1. Синхронизация назначенных классов между двумя родителями
    const mGr = raw.match(/SET_GRADES:\[([0-9,\s]+)\]/g);
    if (mGr && mGr.length) {
      const last = mGr[mGr.length - 1];
      if (localStorage.getItem('z3d_p_sync_gr') !== last) {
        localStorage.setItem('z3d_p_sync_gr', last);
        try {
          const arr = JSON.parse(last.replace('SET_GRADES:', ''));
          if (Array.isArray(arr) && arr.length) {
            window.__v71PGr = new Set(arr);
            Array.from(document.querySelectorAll('#v71_parent_hub button')).forEach(btn => {
              const m = (btn.textContent || '').trim().match(/^(\d{1,2})\s*кл\.$/);
              if (m) {
                const g = parseInt(m.at(1), 10);
                btn.style.background = window.__v71PGr.has(g) ? '#10b981' : '#1e293b';
              }
            });
          }
        } catch (_) {}
      }
    }

    // 2. Синхронизация назначенной олимпиады между двумя родителями
    const mOl = raw.match(/SET_OLYMP:([a-z_]+)\|([^\n"<]+)/g);
    if (mOl && mOl.length) {
      const lastO = mOl[mOl.length - 1];
      if (localStorage.getItem('z3d_p_sync_ol') !== lastO) {
        localStorage.setItem('z3d_p_sync_ol', lastO);
        const sel = document.getElementById('v71_p_ol_sel');
        if (sel) {
          const val = lastO.replace('SET_OLYMP:', '');
          const opt = Array.from(sel.options).find(o => o.value.startsWith(val.split('|').at(0) + '|'));
          if (opt) sel.value = opt.value;
        }
      }
    }
  }, 1200);
})();
(function(){
  // v73.0: Отображение Блокнота ошибок ребёнка у обоих родителей с копированием и очисткой по паролю 1908
  setInterval(() => {
    const raw = localStorage.getItem('z3d_chat_msgs') || '';
    const mNotes = raw.match(/NOTES_SYNC:(\[[^\n"<]*\])/g);
    if (mNotes && mNotes.length) {
      try {
        const arr = JSON.parse(mNotes[mNotes.length - 1].replace('NOTES_SYNC:', ''));
        if (Array.isArray(arr)) localStorage.setItem('z3d_p_bug_notes', JSON.stringify(arr));
      } catch (_) {}
    }

    const hub = document.getElementById('v71_parent_hub');
    if (hub && !document.getElementById('v73_parent_notes_card')) {
      const card = document.createElement('div');
      card.id = 'v73_parent_notes_card';
      card.style.cssText = 'background:#1e293b;border-radius:14px;padding:10px;margin-top:10px;border:1px solid #f59e0b;';
      card.innerHTML = `
        <b style="font-size:13px;color:#fbbf24;display:block;margin-bottom:6px;">📒 Блокнот ошибок и заметок ребёнка:</b>
        <div id="v73_p_notes_list" style="max-height:170px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:8px;"></div>
        <div style="display:flex;gap:6px;">
          <input id="v73_p_pin" type="password" inputmode="numeric" maxlength="4" placeholder="1908" style="width:74px;padding:7px;border-radius:9px;border:1px solid #64748b;background:#0f172a;color:#fff;text-align:center;font-size:12px;"/>
          <button type="button" onclick="v73ParentNotesAct('copy')" style="flex:1;padding:8px 6px;border-radius:9px;border:none;background:#2563eb;color:#fff;font-weight:800;font-size:11px;">📋 Копировать всё</button>
          <button type="button" onclick="v73ParentNotesAct('clear')" style="flex:1;padding:8px 6px;border-radius:9px;border:none;background:#dc2626;color:#fff;font-weight:800;font-size:11px;">🗑️ Удалить</button>
        </div>
      `;
      hub.appendChild(card);
    }

    const listEl = document.getElementById('v73_p_notes_list');
    if (listEl) {
      const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
      listEl.innerHTML = arr.length
        ? arr.map((t, i) => `<div style="background:#0f172a;padding:6px 8px;border-radius:8px;font-size:12px;color:#fff;"><b style="color:#38bdf8;">${i + 1}.</b> ${t}</div>`).join('')
        : '<div style="font-size:12px;color:#94a3b8;">Записей в блокноте пока нет</div>';
    }
  }, 1500);

  window.v73ParentNotesAct = function(act) {
    const pin = (document.getElementById('v73_p_pin') || {}).value || '';
    if (pin !== '1908') { alert('❌ Введите пароль родителя: 1908'); return; }
    const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
    if (act === 'copy') {
      const txt = arr.map((t, i) => `${i + 1}. ${t}`).join('\n');
      if (!txt) return alert('Список пуст!');
      try { navigator.clipboard.writeText(txt); } catch (_) {}
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
      alert('✅ Скопировано (' + arr.length + ' пунктов):\n\n' + txt);
    } else if (act === 'clear') {
      localStorage.setItem('z3d_p_bug_notes', '[]');
      try { if (window.sendCmd) sendCmd('NOTES_SYNC:[]'); } catch (_) {}
      alert('🗑️ Блокнот очищен!');
    }
  };
})();
(function(){
  // v78.0: Родители тоже могут добавлять заметки по порядку (Enter / ➕) с синхронизацией в облако и к ребёнку
  window.v78ParentAddNote = function() {
    const inp = document.getElementById('v78_p_note_in');
    const val = (inp ? inp.value : '').trim();
    if (!val) return;
    const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
    arr.push(val);
    localStorage.setItem('z3d_p_bug_notes', JSON.stringify(arr));
    localStorage.setItem('z3d_bug_notes', JSON.stringify(arr));
    try { if (window.sendCmd) sendCmd('NOTES_SYNC:' + JSON.stringify(arr)); } catch (_) {}
    try { if (window.v77PushNotesToCloud) v77PushNotesToCloud(arr); } catch (_) {}
    inp.value = '';
    const nextNum = arr.length + 1;
    inp.placeholder = `Запись №${nextNum} от родителя...`;
    const numTag = document.getElementById('v78_p_next_num');
    if (numTag) numTag.textContent = `${nextNum}.`;
    inp.focus();
  };

  setInterval(() => {
    const card = document.getElementById('v73_parent_notes_card');
    if (!card || document.getElementById('v78_p_add_row')) return;
    const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
    const nextNum = arr.length + 1;
    const row = document.createElement('div');
    row.id = 'v78_p_add_row';
    row.style.cssText = 'display:flex;gap:5px;margin-bottom:8px;';
    row.innerHTML = `
      <span id="v78_p_next_num" style="padding:8px 7px;background:#0f172a;border:1px solid #38bdf8;border-radius:9px;color:#38bdf8;font-weight:900;font-size:12px;">${nextNum}.</span>
      <input id="v78_p_note_in" placeholder="Запись №${nextNum} от родителя..." style="flex:1;padding:8px;border-radius:9px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:12px;"/>
      <button type="button" onclick="v78ParentAddNote()" style="padding:8px 11px;border-radius:9px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:12px;">➕</button>
    `;
    const listEl = document.getElementById('v73_p_notes_list');
    card.insertBefore(row, listEl);

    const inp = document.getElementById('v78_p_note_in');
    if (inp) {
      inp.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
          ev.preventDefault();
          v78ParentAddNote();
        }
      });
    }
  }, 500);
})();
