(function(){
  if (window.__v114CrossGw) return;
  window.__v114CrossGw = true;

  // Перехватываем отправку настроек Пульта и пускаем их прямо через штатный канал доставки СМС (работает на #1, #2 и #3 одновременно!)
  const origBroadcast = window.v95BroadcastPolicy;
  window.v95BroadcastPolicy = function(pol) {
    if (origBroadcast) origBroadcast(pol);
    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim().toLowerCase();
    if (!room) return;
    const msg = 'PARENT_POLICY:' + JSON.stringify(pol);

    // 1. Вызов всех возможных штатных функций отправки сообщений из parent_app.js (которые шлют по активным шлюзам #1/#2/#3)
    const fns = ['sendChatMessage', 'sendMessage', 'pushMsg', 'sendToKid', 'broadcastMsg', 'sendRoomMsg'];
    fns.forEach(fnName => {
      try {
        if (typeof window[fnName] === 'function') window[fnName](msg);
      } catch (_) {}
    });

    // 2. Дублирование через скрытую отправку в форму чата (даже если вкладка Мессенджер сейчас скрыта)
    try {
      const inp = document.getElementById('msgInput') || document.querySelector('input[placeholder*="Сообщение" i]');
      if (inp) {
        const parentForm = inp.closest('form') || inp.parentElement;
        const sendBtn = parentForm ? Array.from(parentForm.querySelectorAll('button')).at(-1) : null;
        if (sendBtn) {
          const prev = inp.value;
          inp.value = msg;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          sendBtn.click();
          inp.value = prev;
        }
      }
    } catch (_) {}
  };
})();
