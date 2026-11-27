(function(){
  if (window.__v73Loaded) return;
  window.__v73Loaded = true;

  // 1. Блокнот ошибок/замечаний вместо шестерёнки ⚙️ (нумерация 1, 2, 3... + копирование/удаление только по паролю 1908)
  window.v73OpenNotebook = function() {
    const notes = JSON.parse(localStorage.getItem('z3d_bug_notes') || '[]');
    const nextNum = notes.length + 1;
    const listHtml = notes.length
      ? notes.map((txt, i) => `<div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:8px 10px;font-size:13px;color:#f8fafc;text-align:left;"><b style="color:#38bdf8;">${i + 1}.</b> ${txt}</div>`).join('')
      : '<div style="font-size:12px;color:#94a3b8;text-align:center;padding:10px;">Пока записей нет. Напиши первую ошибку или пожелание ниже!</div>';

    v11Modal(`<div id="v11_drag_card" style="background:#090d16;border:2px solid #f59e0b;border-radius:24px;padding:15px;max-width:355px;width:100%;max-height:88vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
        <div><b style="font-size:16px;color:#fbbf24;">📒 Блокнот ошибок и идей</b><div style="font-size:11px;color:#38bdf8;">Запись по порядку (следующий №${nextNum})</div></div>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <div id="v73_notes_box" style="display:flex;flex-direction:column;gap:6px;max-height:38vh;overflow-y:auto;margin-bottom:10px;">${listHtml}</div>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <span style="padding:10px 8px;background:#1e293b;border:1px solid #38bdf8;border-radius:11px;color:#38bdf8;font-weight:900;font-size:13px;">${nextNum}.</span>
        <input id="v73_note_in" placeholder="Опиши ошибку или что добавить..." style="flex:1;padding:10px;border-radius:11px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-size:13px;"/>
        <button onclick="v73AddNote()" style="padding:10px 12px;border-radius:11px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:13px;">➕</button>
      </div>
      <div style="background:#1e293b;border:1px solid #475569;border-radius:13px;padding:9px;">
        <div style="font-size:11px;color:#fbbf24;font-weight:800;margin-bottom:5px;">🔒 Действия родителя (пароль 1908):</div>
        <div style="display:flex;gap:6px;">
          <input id="v73_pin_in" type="password" inputmode="numeric" maxlength="4" placeholder="Пароль" style="width:84px;padding:8px;border-radius:9px;border:1px solid #64748b;background:#0f172a;color:#fff;text-align:center;font-size:13px;"/>
          <button onclick="v73ParentAction('copy')" style="flex:1;padding:8px 6px;border-radius:9px;border:none;background:#2563eb;color:#fff;font-weight:800;font-size:11px;">📋 Копировать всё</button>
          <button onclick="v73ParentAction('clear')" style="flex:1;padding:8px 6px;border-radius:9px;border:none;background:#dc2626;color:#fff;font-weight:800;font-size:11px;">🗑️ Удалить</button>
        </div>
      </div>
    </div>`, true);
    setTimeout(() => { const inp = document.getElementById('v73_note_in'); if (inp) inp.focus(); }, 80);
  };

  window.v73AddNote = function() {
    const inp = document.getElementById('v73_note_in');
    const val = (inp ? inp.value : '').trim();
    if (!val) return;
    const notes = JSON.parse(localStorage.getItem('z3d_bug_notes') || '[]');
    notes.push(val);
    localStorage.setItem('z3d_bug_notes', JSON.stringify(notes));
    try { if (window.sendCmd) sendCmd('NOTES_SYNC:' + JSON.stringify(notes)); } catch (_) {}
    v73OpenNotebook();
  };

  window.v73ParentAction = function(act) {
    const pin = (document.getElementById('v73_pin_in') || {}).value || '';
    if (pin !== '1908') { alert('❌ Неверный пароль родителя! Введите 1908.'); return; }
    const notes = JSON.parse(localStorage.getItem('z3d_bug_notes') || '[]');
    if (act === 'copy') {
      const fullText = notes.map((t, i) => `${i + 1}. ${t}`).join('\n');
      if (!fullText) return alert('Блокнот пока пуст!');
      try { navigator.clipboard.writeText(fullText); } catch (_) {}
      const ta = document.createElement('textarea');
      ta.value = fullText; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
      alert('✅ Все записи скопированы в буфер обмена (' + notes.length + ' шт.):\n\n' + fullText);
    } else if (act === 'clear') {
      localStorage.setItem('z3d_bug_notes', '[]');
      try { if (window.sendCmd) sendCmd('NOTES_SYNC:[]'); } catch (_) {}
      alert('🗑️ Блокнот очищен!');
      v73OpenNotebook();
    }
  };

  // 2. Заменяем шестерёнку ⚙️ в правом верхнем углу на кнопку Блокнота 📒 и чиним запуск Олимпиады по "ПОЕХАЛИ!"
  setInterval(() => {
    Array.from(document.querySelectorAll('button, div, span')).forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top >= 15 && r.top <= 85 && r.right >= window.innerWidth - 65 && r.width >= 30 && r.width <= 60 && r.height >= 30 && r.height <= 60) {
        el.style.setProperty('display', 'flex', 'important');
        el.style.alignItems = 'center';
        el.style.justifyContent = 'center';
        el.style.fontSize = '20px';
        if (el.textContent.trim() !== '📒') el.textContent = '📒';
        if (!el.dataset.v73NoteHook) {
          el.dataset.v73NoteHook = '1';
          el.addEventListener('click', ev => {
            ev.stopImmediatePropagation();
            ev.preventDefault();
            v73OpenNotebook();
          }, true);
        }
      }
    });

    // Фиксируем запуск олимпиады при нажатии "🚀 ПОЕХАЛИ!" если активна "Олимпиада (РТ)"
    const poehali = document.getElementById('v51_side_poehali');
    if (poehali) {
      poehali.onclick = ev => {
        ev.stopImmediatePropagation();
        ev.preventDefault();
        const mode = localStorage.getItem('z3d_menu_exam_mode') || 'school';
        poehali.style.display = 'none';
        const closeX = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && b.getBoundingClientRect().left > 190 && b.getBoundingClientRect().left < 320 && b.getBoundingClientRect().top < 100);
        if (closeX) closeX.click();
        if (mode === 'olymp') {
          setTimeout(() => { if (window.v63OpenOlympList) v63OpenOlympList(); }, 90);
        } else {
          const mapRe = { school: /Школьная программа/i, ex_all: /Экзамен:\s*По всем/i, ex_subj: /Экзамен:\s*По предмету/i, blitz: /Блиц-турнир/i };
          const targetBtn = Array.from(document.querySelectorAll('button')).find(b => mapRe[mode] && mapRe[mode].test(b.textContent || ''));
          if (targetBtn) { targetBtn.dataset.v51Launch = '1'; targetBtn.click(); }
        }
      };
    }

    // В "Обучающих карточках 3D (как Учи.ру)" скрываем старшие предметы (Физика, Химия, Биология), если выбран только 1-4 класс
    const modOv = document.getElementById('v11_modal_ov');
    if (modOv && modOv.style.display !== 'none' && /Обучающие карточки 3D/i.test(modOv.innerText || '')) {
      const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
      const maxG = Math.max.apply(null, grs);
      Array.from(modOv.querySelectorAll('button')).forEach(b => {
        const t = (b.textContent || '').trim();
        if (maxG < 5 && /Физика|Химия|Биология|История|География|Обществознание/i.test(t)) b.style.display = 'none';
        else if (maxG < 7 && /Физика|Химия/i.test(t)) b.style.display = 'none';
        else if (maxG < 8 && /Химия/i.test(t)) b.style.display = 'none';
      });
    }
  }, 240);
})();
