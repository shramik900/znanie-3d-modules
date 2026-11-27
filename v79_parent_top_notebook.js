(function(){
  if (window.__v79ParentNotebook) return;
  window.__v79ParentNotebook = true;

  // 1. Плавающая кнопка Блокнота 📒 в правом верхнем углу у родителя
  setInterval(() => {
    if (document.getElementById('v79_p_top_note_btn')) return;
    const btn = document.createElement('button');
    btn.id = 'v79_p_top_note_btn';
    btn.type = 'button';
    btn.textContent = '📒';
    btn.title = 'Блокнот ошибок и идей';
    btn.style.cssText = 'position:fixed;top:14px;right:14px;z-index:999995;width:44px;height:44px;border-radius:14px;border:2px solid #f59e0b;background:linear-gradient(135deg,#1e293b,#0f172a);color:#fff;font-size:21px;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,0.45);cursor:pointer;';
    btn.onclick = () => v79OpenParentTopNotebook();
    document.body.appendChild(btn);
  }, 400);

  // 2. Отдельное окно Блокнота у родителя с моментальным фокусом и автоотправкой по Enter
  window.v79OpenParentTopNotebook = function() {
    let ov = document.getElementById('v79_p_note_ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v79_p_note_ov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:rgba(6,10,19,0.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;color:#fff;';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    v79RenderParentNoteModal();
  };

  window.v79RenderParentNoteModal = function() {
    const ov = document.getElementById('v79_p_note_ov');
    if (!ov) return;
    const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
    const nextNum = arr.length + 1;
    const listHtml = arr.length
      ? arr.map((t, i) => `<div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:8px 10px;font-size:13px;color:#fff;text-align:left;"><b style="color:#38bdf8;">${i + 1}.</b> ${t}</div>`).join('')
      : '<div style="font-size:12px;color:#94a3b8;text-align:center;padding:10px;">Записей пока нет. Напиши первую ошибку и нажми Enter!</div>';

    ov.innerHTML = `
      <div style="background:#090d16;border:2px solid #f59e0b;border-radius:24px;padding:16px;max-width:355px;width:100%;max-height:86vh;overflow-y:auto;box-shadow:0 16px 40px rgba(0,0,0,0.7);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div><b style="font-size:16px;color:#fbbf24;">📒 Блокнот родителя (автоотправка)</b><div id="v79_p_sub" style="font-size:11px;color:#38bdf8;">Следующий номер: №${nextNum} (нажми Enter)</div></div>
          <button type="button" onclick="document.getElementById('v79_p_note_ov').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
        </div>

        <div style="display:flex;gap:6px;margin-bottom:10px;">
          <span id="v79_p_badge" style="padding:10px 8px;background:#1e293b;border:1px solid #38bdf8;border-radius:11px;color:#38bdf8;font-weight:900;font-size:13px;">${nextNum}.</span>
          <input id="v79_p_modal_in" type="text" enterkeyhint="send" placeholder="Запись №${nextNum}..." style="flex:1;padding:10px;border-radius:11px;border:2px solid #38bdf8;background:#1e293b;color:#fff;font-size:14px;outline:none;"/>
          <button type="button" onclick="v79SubmitParentNote()" style="padding:10px 13px;border-radius:11px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:14px;">➕</button>
        </div>

        <div id="v79_p_modal_list" style="display:flex;flex-direction:column;gap:6px;max-height:36vh;overflow-y:auto;margin-bottom:10px;">${listHtml}</div>

        <div style="background:#1e293b;border:1px solid #475569;border-radius:13px;padding:9px;">
          <div style="font-size:11px;color:#fbbf24;font-weight:800;margin-bottom:5px;">🔒 Управление списком (пароль 1908):</div>
          <div style="display:flex;gap:6px;">
            <input id="v79_p_modal_pin" type="password" inputmode="numeric" maxlength="4" placeholder="1908" style="width:76px;padding:8px;border-radius:9px;border:1px solid #64748b;background:#0f172a;color:#fff;text-align:center;font-size:13px;"/>
            <button type="button" onclick="v79ModalPinAct('copy')" style="flex:1;padding:8px 6px;border-radius:9px;border:none;background:#2563eb;color:#fff;font-weight:800;font-size:11px;">📋 Копировать всё</button>
            <button type="button" onclick="v79ModalPinAct('clear')" style="flex:1;padding:8px 6px;border-radius:9px;border:none;background:#dc2626;color:#fff;font-weight:800;font-size:11px;">🗑️ Удалить</button>
          </div>
        </div>
      </div>
    `;

    const inp = document.getElementById('v79_p_modal_in');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
          ev.preventDefault();
          v79SubmitParentNote();
        }
      });
    }
  };

  window.v79SubmitParentNote = function() {
    const inp = document.getElementById('v79_p_modal_in');
    const val = (inp ? inp.value : '').trim();
    if (!val) return;
    const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
    arr.push(val);
    localStorage.setItem('z3d_p_bug_notes', JSON.stringify(arr));
    localStorage.setItem('z3d_bug_notes', JSON.stringify(arr));
    try { if (window.sendCmd) sendCmd('NOTES_SYNC:' + JSON.stringify(arr)); } catch (_) {}
    try { if (window.v77PushNotesToCloud) v77PushNotesToCloud(arr); } catch (_) {}

    const nextNum = arr.length + 1;
    inp.value = '';
    inp.placeholder = `Запись №${nextNum}...`;
    const badge = document.getElementById('v79_p_badge');
    if (badge) badge.textContent = `${nextNum}.`;
    const sub = document.getElementById('v79_p_sub');
    if (sub) sub.textContent = `Сохранено! Следующий номер: №${nextNum}`;
    const listBox = document.getElementById('v79_p_modal_list');
    if (listBox) {
      listBox.innerHTML = arr.map((t, i) => `<div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:8px 10px;font-size:13px;color:#fff;text-align:left;"><b style="color:#38bdf8;">${i + 1}.</b> ${t}</div>`).join('');
      listBox.scrollTop = listBox.scrollHeight;
    }
    inp.focus();
  };

  window.v79ModalPinAct = function(act) {
    const pin = (document.getElementById('v79_p_modal_pin') || {}).value || '';
    if (pin !== '1908') { alert('❌ Неверный пароль! Введите 1908.'); return; }
    const arr = JSON.parse(localStorage.getItem('z3d_p_bug_notes') || '[]');
    if (act === 'copy') {
      const txt = arr.map((t, i) => `${i + 1}. ${t}`).join('\n');
      if (!txt) return alert('Список пока пуст!');
      try { navigator.clipboard.writeText(txt); } catch (_) {}
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
      alert('✅ Все записи скопированы (' + arr.length + ' шт.):\n\n' + txt);
    } else if (act === 'clear') {
      localStorage.setItem('z3d_p_bug_notes', '[]');
      localStorage.setItem('z3d_bug_notes', '[]');
      try { if (window.sendCmd) sendCmd('NOTES_SYNC:[]'); } catch (_) {}
      try { if (window.v77PushNotesToCloud) v77PushNotesToCloud([]); } catch (_) {}
      v79RenderParentNoteModal();
    }
  };
})();
