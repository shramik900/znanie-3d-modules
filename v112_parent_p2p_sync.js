(function(){
  if (window.__v112ParentP2P) return;
  window.__v112ParentP2P = true;

  // Находим активный семейный код из любого места (поле ввода, localStorage, состояние пульта)
  function resolveActiveRoom() {
    const inputs = Array.from(document.querySelectorAll('input'));
    for (let i = 0; i < inputs.length; i++) {
      const inp = inputs.at(i);
      const v = (inp.value || '').trim();
      if (v && /^[a-zA-Z0-9а-яА-Я_-]{3,20}$/.test(v) && !/^\d+$/.test(v) && inp.type !== 'password') {
        localStorage.setItem('z3d_room', v.toLowerCase());
        return v.toLowerCase();
      }
    }
    const keys = ['z3d_room', 'p_room', 'znanie_room', 'znanie_parent_room', 'room'];
    for (let k = 0; k < keys.length; k++) {
      const val = (localStorage.getItem(keys.at(k)) || '').trim().toLowerCase();
      if (val && val !== 'нет кода') return val;
    }
    return '';
  }

  function showPultStatus(ok, text) {
    let st = document.getElementById('v112_pult_status_bar');
    const card = document.getElementById('v95_full_pult_card');
    if (!card) return;
    if (!st) {
      st = document.createElement('div');
      st.id = 'v112_pult_status_bar';
      st.style.cssText = 'padding:7px 10px;border-radius:10px;font-size:12px;font-weight:800;margin-bottom:8px;text-align:center;';
      card.insertBefore(st, card.children.at(1));
    }
    st.style.background = ok ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.22)';
    st.style.border = ok ? '1px solid #10b981' : '1px solid #ef4444';
    st.style.color = ok ? '#6ee7b7' : '#fca5a5';
    st.textContent = text;
  }

  // Переопределяем отправку политики: шлём по той же линии, по которой ходят СМС, + в облако ntfy.sh + выводим статус!
  window.v95BroadcastPolicy = function(pol) {
    localStorage.setItem('z3d_p_policy_state', JSON.stringify(pol));
    if (window.v95RenderPultControls) v95RenderPultControls();

    const room = resolveActiveRoom();
    if (!room) {
      showPultStatus(false, '❌ Ошибка: введите семейный код на вкладке «Эфир и Лог»');
      return;
    }

    const msg = 'PARENT_POLICY:' + JSON.stringify(pol);
    showPultStatus(true, `⏳ Отправка в канал «${room}»...`);

    // 1. Отправка через прямой канал синхронизации ntfy.sh с подтверждением статуса
    fetch(`https://ntfy.sh{room}`, { method: 'POST', body: msg })
      .then(r => {
        if (r.ok) showPultStatus(true, `✅ Выполнено и отправлено ребёнку (${room})`);
        else showPultStatus(false, `❌ Ошибка сервера (${r.status})`);
      })
      .catch(() => {
        showPultStatus(false, '❌ Ошибка сети при отправке');
      });

    // 2. Дублируем в основной канал сообщений семьи (по которому доходят СМС!)
    try { if (typeof sendCmd === 'function') sendCmd(msg); } catch (_) {}
    try { if (typeof sendP2PMsg === 'function') sendP2PMsg(msg); } catch (_) {}
    try {
      const chatInp = document.getElementById('msgInput') || Array.from(document.querySelectorAll('input')).find(i => /Сообщение/i.test(i.placeholder || ''));
      const sendBtn = chatInp && chatInp.parentElement ? Array.from(chatInp.parentElement.querySelectorAll('button')).at(-1) : null;
      if (chatInp && sendBtn) {
        const oldVal = chatInp.value;
        chatInp.value = msg;
        sendBtn.click();
        chatInp.value = oldVal;
      }
    } catch (_) {}
  };

  setInterval(() => {
    const rm = resolveActiveRoom();
    const hdr = document.querySelector('#v95_full_pult_card b');
    if (hdr) hdr.textContent = rm ? `🎛️ Пульт • Канал: ${rm}` : '🎛️ Пульт (нет кода)';
  }, 500);
})();
