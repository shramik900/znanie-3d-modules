(function(){
  if (window.__v201ParentFx) return;
  window.__v201ParentFx = true;

  const pCss = document.createElement('style');
  pCss.textContent = `
    @keyframes v201LivePulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.25);opacity:0.65} }
    #v200_pult_card {
      background: linear-gradient(160deg, #0f172a 0%, #1e293b 100%) !important;
      border: 1px solid rgba(56,189,248,0.45) !important;
      box-shadow: 0 10px 28px rgba(0,0,0,0.45) !important;
    }
  `;
  (document.head || document.documentElement).appendChild(pCss);

  // Быстрая отправка супер-анимации и бонуса ребёнку прямо из Пульта
  window.v201SendSuperReward = function(label, coins) {
    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim().toLowerCase();
    if (!room) { alert('Введите семейный код и нажмите «Ок»!'); return; }
    const smsUrl = localStorage.getItem('z3d_p_sms_url') || '';
    const text = `🎁 Подарок от родителей: ${label} (+${coins} 🪙)!`;
    if (smsUrl) {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', smsUrl, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify({ room, sender: 'Родитель', text, message: text, ts: Date.now() }));
      } catch (_) {}
    }
    const st = document.getElementById('v200_pult_st');
    if (st) st.textContent = `🎉 Отправлено: ${label}!`;
  };

  setInterval(() => {
    const card = document.getElementById('v200_pult_card');
    if (card && !document.getElementById('v201_rewards_row')) {
      const row = document.createElement('div');
      row.id = 'v201_rewards_row';
      row.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:12px;padding-top:10px;border-top:1px solid #334155;';
      row.innerHTML = `
        <button type="button" onclick="v201SendSuperReward('🚀 Салют и +50 монет',50)" style="padding:9px 6px;border-radius:11px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-weight:900;font-size:11px;cursor:pointer;">🚀 Салют +50 🪙</button>
        <button type="button" onclick="v201SendSuperReward('👑 Кубок Чемпиона',100)" style="padding:9px 6px;border-radius:11px;border:none;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;font-weight:900;font-size:11px;cursor:pointer;">👑 Кубок +100 🪙</button>
      `;
      card.appendChild(row);
    }
  }, 500);
})();
(function(){
  if (window.__v203ParentFix) return;
  window.__v203ParentFix = true;

  // Находим кнопку "Салют!" и вставляем карточку управления классами/меню/предметами прямо над карточкой "Подарки и сюрпризы"
  setInterval(() => {
    if (!document.getElementById('v200_pult_card')) {
      const salutBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Салют!/i.test(b.textContent || ''));
      if (salutBtn) {
        const giftsBox = salutBtn.parentElement && salutBtn.parentElement.parentElement;
        if (giftsBox && giftsBox.parentElement) {
          const card = document.createElement('div');
          card.id = 'v200_pult_card';
          card.style.cssText = 'background:linear-gradient(160deg,#0f172a,#1e293b);border:1px solid #38bdf8;border-radius:18px;padding:13px;margin-bottom:12px;color:#fff;';
          giftsBox.parentElement.insertBefore(card, giftsBox);
          if (window.v200ToggleG) {
            // Запускаем отрисовку без изменения состояния
            let pol = { grades: Array.of(3), hiddenMenu: Array.of() };
            try { pol = Object.assign(pol, JSON.parse(localStorage.getItem('z3d_p_policy_state') || '{}')); } catch (_) {}
            localStorage.setItem('z3d_p_policy_state', JSON.stringify(pol));
            const s = new Set(pol.hiddenMenu);
            if (s.size === 0) { if(window.renderCleanPultCard) window.renderCleanPultCard(); }
          }
        }
      }
    }
  }, 300);
})();
(function(){
  if (window.__v204ParentRender) return;
  window.__v204ParentRender = true;

  // Принудительно наполняем #v200_pult_card при каждом открытии вкладки "Пульт", если внутри нет кнопок классов
  setInterval(() => {
    const card = document.getElementById('v200_pult_card');
    if (card && !card.querySelector('button[onclick^="v200ToggleG"]')) {
      const rw = document.getElementById('v201_rewards_row');
      if (typeof window.renderCleanPultCard === 'function') {
        window.renderCleanPultCard();
      }
      if (rw && !document.getElementById('v201_rewards_row')) {
        card.appendChild(rw);
      }
    }
  }, 250);
})();
