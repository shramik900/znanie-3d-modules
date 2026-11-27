(function(){
  if (window.__v56Loaded) return;
  window.__v56Loaded = true;

  // 1. Ставим 1-й шлюз (#1) по умолчанию и обновляем подпись на плашке "ildar20 #1"
  localStorage.setItem('z3d_gw', '0');
  localStorage.setItem('z3d_gw_idx', '0');

  // 2. По нажатию на шестерёнку ⚙️ открываем ВСЕ настройки из бокового меню (без пароля 19081981!)
  window.v54OpenGearSettings = function() {
    const snd = localStorage.getItem('z3d_snd_on') !== '0';
    const tmr = localStorage.getItem('z3d_tmr_on') !== '0';
    const btns = Array.from(document.querySelectorAll('button'));
    const hasRec = !!btns.find(b => /Мои рекорды/i.test(b.textContent || ''));
    const hasHist = !!btns.find(b => /История ответов/i.test(b.textContent || ''));
    const hasVoice = !!btns.find(b => /Выбор голоса/i.test(b.textContent || ''));

    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:18px;max-width:340px;width:100%;text-align:left;max-height:85vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;cursor:move;">
        <b style="font-size:17px;">⚙️ Настройки и Профиль 3D</b>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:9px;">
        <button onclick="v56ClickMenuOrigin(/Выбор голоса/i)" style="padding:12px 14px;border-radius:14px;border:none;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;font-weight:800;text-align:left;">🗣️ Выбор голоса озвучки (7 голосов) ${hasVoice?'›':''}</button>
        <button onclick="v56ClickMenuOrigin(/Мои рекорды/i)" style="padding:12px 14px;border-radius:14px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-weight:800;text-align:left;">🏆 Мои рекорды и кубки ${hasRec?'›':''}</button>
        <button onclick="v56ClickMenuOrigin(/История ответов/i)" style="padding:12px 14px;border-radius:14px;border:none;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;font-weight:800;text-align:left;">📜 История ответов ${hasHist?'›':''}</button>
        <button onclick="localStorage.setItem('z3d_snd_on',localStorage.getItem('z3d_snd_on')==='0'?'1':'0');v54OpenGearSettings();" style="padding:11px 14px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:#fff;font-weight:800;display:flex;justify-content:space-between;">
          <span>🔊 Звуки в приложении</span><span>${snd ? '✅ Вкл.' : '❌ Выкл.'}</span>
        </button>
        <button onclick="localStorage.setItem('z3d_tmr_on',localStorage.getItem('z3d_tmr_on')==='0'?'1':'0');v54OpenGearSettings();" style="padding:11px 14px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:#fff;font-weight:800;display:flex;justify-content:space-between;">
          <span>⏱️ Секундомер в билетах</span><span>${tmr ? '✅ Вкл.' : '❌ Выкл.'}</span>
        </button>
      </div>
    </div>`, true);
  };

  window.v56ClickMenuOrigin = function(re) {
    v11Close();
    window._v56BypassPin = Date.now() + 3000;
    const target = Array.from(document.querySelectorAll('button')).find(b => re.test(b.textContent || ''));
    if (target) {
      target.style.display = '';
      target.click();
    }
  };

  setInterval(() => {
    // А) Возвращаем видимость белому боковому меню, если оно стало прозрачным, и прячем внутри него только блок "5. ПРОФИЛЬ И НАСТРОЙКИ"
    const menuHeader = Array.from(document.querySelectorAll('div, span, b')).find(el => /Меню\s*•\s*Знание\s*3D/i.test(el.textContent || '') && el.clientHeight < 90);
    if (menuHeader) {
      let panel = menuHeader.parentElement;
      for (let i = 0; i < 4 && panel; i++) {
        if (panel.style.display === 'none') panel.style.display = '';
        panel = panel.parentElement;
      }
    }

    Array.from(document.querySelectorAll('div, span, b, p, button')).forEach(el => {
      const t = (el.textContent || '').trim();
      if (el.children.length <= 1 && (/^5\.\s*ПРОФИЛЬ И НАСТРОЙКИ/i.test(t) || /Мои рекорды и кубки|История ответов|Выбор голоса/i.test(t))) {
        if (!el.closest('#v11_modal_ov')) el.style.display = 'none';
      }
    });

    // Б) Если после нажатия на шестерёнку ⚙️ штатный движок показал окно "Пароль родителя" — мгновенно закрываем его!
    const pinEl = Array.from(document.querySelectorAll('div, span, b, h2, h3')).find(el => el.offsetParent && /Пароль родителя/i.test((el.textContent || '').trim()));
    if (pinEl) {
      const modalCard = pinEl.closest('div[style*="position"]') || pinEl.parentElement;
      if (modalCard) {
        const xBtn = Array.from(modalCard.querySelectorAll('button')).find(b => /✕|×|X/i.test((b.textContent || '').trim()));
        if (xBtn) xBtn.click();
        else modalCard.style.display = 'none';
      }
      if (!window._v56BypassPin || Date.now() > window._v56BypassPin) {
        v54OpenGearSettings();
      }
    }

    // В) Выстраиваем кнопки "Чат" и "Эверест" ровным столбиком справа над зелёной плашкой "ildar20 #1"
    const kidPill = document.getElementById('kid_sync_pill') || Array.from(document.querySelectorAll('div, button')).find(el => el.offsetParent && /ildar20/i.test((el.textContent || '').trim()));
    if (kidPill) {
      kidPill.style.setProperty('position', 'fixed', 'important');
      kidPill.style.setProperty('right', '10px', 'important');
      kidPill.style.setProperty('bottom', '14px', 'important');
      kidPill.style.setProperty('left', 'auto', 'important');
    }

    const chatBtn = document.getElementById('kid_chat_fab') || Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /^💬?\s*Чат(\s*\d+)?$/i.test((b.textContent || '').trim()));
    const everBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Эверест/i.test((b.textContent || '').trim()));

    if (chatBtn) {
      chatBtn.style.setProperty('position', 'fixed', 'important');
      chatBtn.style.setProperty('right', '10px', 'important');
      chatBtn.style.setProperty('left', 'auto', 'important');
      chatBtn.style.setProperty('transform', 'none', 'important');
      chatBtn.style.setProperty('bottom', '104px', 'important');
      chatBtn.style.setProperty('width', '112px', 'important');
      chatBtn.style.setProperty('justify-content', 'center', 'important');
      chatBtn.style.setProperty('z-index', '999990', 'important');
    }
    if (everBtn) {
      everBtn.style.setProperty('position', 'fixed', 'important');
      everBtn.style.setProperty('right', '10px', 'important');
      everBtn.style.setProperty('left', 'auto', 'important');
      everBtn.style.setProperty('transform', 'none', 'important');
      everBtn.style.setProperty('bottom', '58px', 'important');
      everBtn.style.setProperty('width', '112px', 'important');
      everBtn.style.setProperty('justify-content', 'center', 'important');
      everBtn.style.setProperty('z-index', '999990', 'important');
    }
  }, 200);
})();
