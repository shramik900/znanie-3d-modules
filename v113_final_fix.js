(function(){
  if (window.__v113Loaded) return;
  window.__v113Loaded = true;

  // 1. Отключаем перезапись координат Блокнота в v110_parent_bridge.js, чтобы перетаскивание сохранялось навсегда
  setInterval(() => {
    const nb = document.getElementById('v79_p_top_note_btn') || document.getElementById('v81_notebook_overlay_btn');
    if (nb) {
      try {
        const saved = JSON.parse(localStorage.getItem('z3d_nb_pos') || 'null');
        if (saved && typeof saved.x === 'number' && typeof saved.y === 'number') {
          nb.style.setProperty('left', Math.min(Math.max(6, saved.x), window.innerWidth - 50) + 'px', 'important');
          nb.style.setProperty('top', Math.min(Math.max(6, saved.y), window.innerHeight - 50) + 'px', 'important');
          nb.style.setProperty('right', 'auto', 'important');
          nb.style.setProperty('bottom', 'auto', 'important');
        }
      } catch (_) {}
    }

    // 2. Возвращаем иконку видеокамеры 📹 в шапке чата "Гаилә"
    const chatHdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /Гаилә/.test(d.textContent || '') && d.clientHeight < 90);
    if (chatHdr) {
      const btns = Array.from(chatHdr.querySelectorAll('button'));
      btns.forEach(b => {
        if (b.textContent.trim() === '📒' && b.id !== 'v79_p_top_note_btn') {
          b.textContent = '📹';
        }
      });
    }
  }, 150);

  // 3. Исправленная отправка настроек Пульта + статус "✅ Выполнено" / "❌ Ошибка"
  function updatePultBanner(ok, txt) {
    const card = document.getElementById('v95_full_pult_card');
    if (!card) return;
    let bar = document.getElementById('v113_status_bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'v113_status_bar';
      bar.style.cssText = 'padding:7px 10px;border-radius:10px;font-size:12px;font-weight:900;margin:6px 0 10px;text-align:center;';
      const firstDiv = card.querySelector('div');
      if (firstDiv && firstDiv.nextSibling) card.insertBefore(bar, firstDiv.nextSibling);
      else card.prepend(bar);
    }
    bar.style.background = ok ? 'rgba(16,185,129,0.22)' : 'rgba(239,68,68,0.25)';
    bar.style.border = ok ? '1px solid #10b981' : '1px solid #ef4444';
    bar.style.color = ok ? '#6ee7b7' : '#fca5a5';
    bar.textContent = txt;
  }

  window.v95BroadcastPolicy = function(pol) {
    localStorage.setItem('z3d_p_policy_state', JSON.stringify(pol));
    if (window.v95RenderPultControls) v95RenderPultControls();

    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim().toLowerCase();
    if (!room) {
      updatePultBanner(false, '❌ Ошибка: введите семейный код на вкладке «Эфир и Лог»');
      return;
    }

    const msg = 'PARENT_POLICY:' + JSON.stringify(pol);
    updatePultBanner(true, `⏳ Отправка в «${room}»...`);

    fetch(`https://ntfy.sh{room}`, { method: 'POST', body: msg })
      .then(r => {
        if (r.ok) updatePultBanner(true, `✅ Выполнено! Передано ребёнку (${room})`);
        else updatePultBanner(false, `❌ Ошибка сервера (${r.status})`);
      })
      .catch(() => updatePultBanner(false, '❌ Ошибка сети при отправке'));

    try { if (typeof sendCmd === 'function') sendCmd(msg); } catch (_) {}
    try { if (typeof sendP2PMsg === 'function') sendP2PMsg(msg); } catch (_) {}
  };
})();
