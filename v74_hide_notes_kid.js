(function(){
  // v76.0: Последовательный ввод заметок 1, 2, 3... по Enter без закрытия клавиатуры
  window.v73AddNote = function() {
    const inp = document.getElementById('v73_note_in');
    const val = (inp ? inp.value : '').trim();
    if (!val) return;
    const notes = JSON.parse(localStorage.getItem('z3d_bug_notes') || '[]');
    notes.push(val);
    localStorage.setItem('z3d_bug_notes', JSON.stringify(notes));
    try { if (window.sendCmd) sendCmd('NOTES_SYNC:' + JSON.stringify(notes)); } catch (_) {}

    const nextNum = notes.length + 1;
    inp.value = '';
    inp.placeholder = `Запись №${nextNum}...`;
    if (inp.previousElementSibling) inp.previousElementSibling.textContent = `${nextNum}.`;

    const sub = document.querySelector('#v11_drag_hdr div div');
    if (sub) sub.textContent = `Новая запись по порядку: №${nextNum}`;

    const box = document.getElementById('v73_notes_box');
    if (box) {
      if (window._v74Unlocked) {
        box.innerHTML = notes.map((txt, i) => `<div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:8px 10px;font-size:13px;color:#f8fafc;text-align:left;"><b style="color:#38bdf8;">${i + 1}.</b> ${txt}</div>`).join('');
        box.scrollTop = box.scrollHeight;
      } else {
        box.innerHTML = `<div style="background:#1e293b;border:1px dashed #64748b;border-radius:12px;padding:12px;text-align:center;color:#94a3b8;font-size:12px;">
          🔒 Список записей скрыт (сохранено: ${notes.length} шт.)<br/>
          <span style="color:#38bdf8;">Просмотр и копирование доступны родителям по паролю 1908</span>
        </div>`;
      }
    }
    inp.focus();
  };
})();
