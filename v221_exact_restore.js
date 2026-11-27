(function(){
  if (window.__v221Exact) return;
  window.__v221Exact = true;

  // 1. Скрываем старое поле ввода кода [bener | Ок] на первой вкладке родителя — код вводится ТОЛЬКО в плашке статуса!
  setInterval(() => {
    const okBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && (b.textContent || '').trim() === 'Ок');
    if (okBtn && okBtn.parentElement) {
      okBtn.parentElement.style.setProperty('display', 'none', 'important');
    }

    // 2. Убираем старую карточку "Шлюзы связи" внизу вкладки Пульт у родителя
    Array.from(document.querySelectorAll('div')).forEach(d => {
      if (d.offsetParent && /Шлюзы связи/i.test(d.textContent || '') && !d.closest('#v116_gw_ov') && d.clientHeight > 60 && d.clientHeight < 340) {
        d.style.setProperty('display', 'none', 'important');
      }
    });

    // 3. Делаем плашку "ОНЛАЙН / Не в сети" у родителя главной кнопкой ввода имени канала и выбора шлюза (как у ребёнка!)
    const statusPill = Array.from(document.querySelectorAll('div, span')).find(el => el.offsetParent && /ОНЛАЙН|Не в сети/i.test((el.textContent || '').trim()) && el.getBoundingClientRect().top < 95 && el.clientWidth < 190);
    if (statusPill) {
      const rm = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim();
      const gw = localStorage.getItem('z3d_p_gw') || '3';
      if (rm && !statusPill.textContent.includes(rm)) {
        statusPill.textContent = `🟢 ${rm} #${gw}`;
      }
      if (!statusPill.dataset.v221Hook) {
        statusPill.dataset.v221Hook = '1';
        statusPill.style.cursor = 'pointer';
        statusPill.addEventListener('click', ev => {
          ev.stopPropagation();
          if (typeof window.v116OpenGatewayModal === 'function') window.v116OpenGatewayModal();
        }, true);
      }
    }

    // 4. Возвращаем полную карточку "🎛️ Пульт" (классы, меню ВКЛ/🔒 Блок, предметы) над "Подарки и сюрпризы"
    const salutBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Салют!/i.test(b.textContent || ''));
    if (salutBtn && !document.getElementById('v200_pult_card')) {
      const giftsBox = salutBtn.parentElement && salutBtn.parentElement.parentElement;
      if (giftsBox && giftsBox.parentElement) {
        const card = document.createElement('div');
        card.id = 'v200_pult_card';
        card.style.cssText = 'background:linear-gradient(160deg,#0f172a,#1e293b);border:1px solid #38bdf8;border-radius:18px;padding:13px;margin-bottom:12px;color:#fff;';
        giftsBox.parentElement.insertBefore(card, giftsBox);
        if (typeof window.v205DrawFullPult === 'function') window.v205DrawFullPult();
      }
    }

    // 5. Очищаем мессенджер (чат) у обоих от системных JSON-команд
    Array.from(document.querySelectorAll('div, span, p')).forEach(el => {
      if (el.children.length === 0) {
        const txt = (el.textContent || '').trim();
        if (/^(PARENT_POLICY:|TELEMETRY:|NOTES_SYNC:|PAUSE_ON|PAUSE_OFF)/.test(txt)) {
          const msgBubble = el.closest('div[style*="border-radius"]') || el.parentElement;
          if (msgBubble) msgBubble.style.setProperty('display', 'none', 'important');
        }
      }
    });
  }, 260);
})();
