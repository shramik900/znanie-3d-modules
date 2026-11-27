(function(){
  if (window.__v110ParentBridge) return;
  window.__v110ParentBridge = true;

  function getRoomNow() {
    const okBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'Ок');
    if (okBtn && okBtn.parentElement) {
      const inp = okBtn.parentElement.querySelector('input');
      if (inp && inp.value && inp.value.trim()) {
        const v = inp.value.trim().toLowerCase();
        localStorage.setItem('z3d_room', v);
        localStorage.setItem('p_room', v);
        return v;
      }
    }
    return (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim().toLowerCase();
  }

  // Отправка политики родителя одновременно через ВСЕ шлюзы (#1, #2, #3) и облако!
  window.v95BroadcastPolicy = function(pol) {
    localStorage.setItem('z3d_p_policy_state', JSON.stringify(pol));
    const room = getRoomNow();
    if (!room) {
      alert('⚠️ Введите семейный код на первой вкладке («Эфир и Лог») и нажмите «Ок»!');
      return;
    }
    const msg = 'PARENT_POLICY:' + JSON.stringify(pol);

    // 1. Прямая отправка в облачный канал z3d_cmd_<код>
    try { fetch(`https://ntfy.sh{room}`, { method: 'POST', body: msg }).catch(() => {}); } catch (_) {}

    // 2. Отправка через активный шлюз родительского приложения (#1/#2/#3)
    try { if (typeof sendCmd === 'function') sendCmd(msg); } catch (_) {}
    try { if (typeof sendP2PMsg === 'function') sendP2PMsg(msg); } catch (_) {}
    try { if (typeof sendSignal === 'function') sendSignal(msg); } catch (_) {}

    if (window.v95RenderPultControls) v95RenderPultControls();
  };

  // Сдвигаем кнопку Блокнота 📒 у родителя чуть ниже (top: 94px), чтобы не закрывать статус "В сети / Не в сети"!
  setInterval(() => {
    const nb = document.getElementById('v79_p_top_note_btn');
    if (nb) {
      nb.style.top = '94px';
      nb.style.right = '14px';
      nb.style.width = '40px';
      nb.style.height = '40px';
    }
  }, 300);
})();
