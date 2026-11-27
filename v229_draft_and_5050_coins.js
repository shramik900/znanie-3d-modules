(function(){
  if (window.__v229DraftCoins) return;
  window.__v229DraftCoins = true;

  // Стартовый запас монет при чистой установке (если баланс ещё не задан)
  if (localStorage.getItem('znanie_coins') === null) {
    localStorage.setItem('znanie_coins', '100');
  }

  function getCoins() {
    return parseInt(localStorage.getItem('znanie_coins') || '0', 10) || 0;
  }
  function setCoins(val) {
    const v = Math.max(0, parseInt(val, 10) || 0);
    localStorage.setItem('znanie_coins', String(v));
    update5050Badge();
  }

  function getCurrentQuestionText() {
    const exitBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Выйти/i.test((b.textContent || '').trim()));
    const root = exitBtn ? (exitBtn.closest('.v226_fullscreen_quiz') || exitBtn.parentElement.parentElement) : document.body;
    const qDiv = Array.from(root.querySelectorAll('div')).find(d => d.children.length === 0 && (d.textContent || '').trim().length > 10 && !/Билет №|сек|Внимательно|50\/50|Черновик|Прослушать/i.test(d.textContent || ''));
    return qDiv ? (qDiv.textContent || '').trim() : 'Реши задачу на черновике:';
  }

  // 1. Полноэкранный Черновик (100vw x 100dvh), где сверху виден сам ВОПРОС, а все кнопки влезают в экран
  window.v229OpenSmartDraft = function() {
    let ov = document.getElementById('v229_draft_ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v229_draft_ov';
      ov.style.cssText = 'position:fixed;inset:0;width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;z-index:9999999;background:#0f172a;display:flex;flex-direction:column;box-sizing:border-box;overflow:hidden;font-family:sans-serif;color:#fff;';
      document.body.appendChild(ov);
    }
    const qText = getCurrentQuestionText();
    ov.style.display = 'flex';
    ov.innerHTML = `
      <div style="padding:8px 10px;background:#1e293b;border-bottom:2px solid #38bdf8;flex-shrink:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:12px;font-weight:900;color:#fbbf24;">✏️ Черновик • Условие задачи:</span>
          <button type="button" id="v229_dr_close" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:4px 10px;font-weight:900;font-size:13px;">✕ Закрыть</button>
        </div>
        <div style="font-size:13px;font-weight:800;line-height:1.25;color:#f8fafc;max-height:54px;overflow-y:auto;">${qText}</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;padding:6px 8px;background:#090d16;border-bottom:1px solid #334155;flex-shrink:0;">
        <div style="display:flex;gap:5px;">
          <button type="button" class="v229_clr" data-c="#ffffff" style="width:24px;height:24px;border-radius:50%;background:#ffffff;border:2px solid #38bdf8;"></button>
          <button type="button" class="v229_clr" data-c="#facc15" style="width:24px;height:24px;border-radius:50%;background:#facc15;border:1px solid #fff;"></button>
          <button type="button" class="v229_clr" data-c="#38bdf8" style="width:24px;height:24px;border-radius:50%;background:#38bdf8;border:1px solid #fff;"></button>
          <button type="button" class="v229_clr" data-c="#4ade80" style="width:24px;height:24px;border-radius:50%;background:#4ade80;border:1px solid #fff;"></button>
          <button type="button" class="v229_clr" data-c="#f87171" style="width:24px;height:24px;border-radius:50%;background:#f87171;border:1px solid #fff;"></button>
        </div>
        <div style="display:flex;gap:5px;">
          <button type="button" id="v229_dr_eraser" style="padding:4px 8px;border-radius:8px;border:1px solid #64748b;background:#1e293b;color:#fff;font-size:11px;font-weight:800;">🧽 Ластик</button>
          <button type="button" id="v229_dr_clear" style="padding:4px 8px;border-radius:8px;border:1px solid #ef4444;background:#7f1d1d;color:#fff;font-size:11px;font-weight:800;">🗑️ Очистить</button>
        </div>
      </div>
      <div id="v229_canvas_wrap" style="flex:1;width:100%;position:relative;touch-action:none;background:#0f172a;">
        <canvas id="v229_canvas" style="display:block;width:100%;height:100%;touch-action:none;"></canvas>
      </div>
    `;

    document.getElementById('v229_dr_close').onclick = () => { ov.style.display = 'none'; };

    const wrap = document.getElementById('v229_canvas_wrap');
    const cvs = document.getElementById('v229_canvas');
    const ctx = cvs.getContext('2d');
    const r = wrap.getBoundingClientRect();
    cvs.width = Math.max(280, Math.floor(r.width));
    cvs.height = Math.max(240, Math.floor(r.height));

    // Рисуем аккуратную школьную клетку на фоне
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1;
    for (let x = 0; x < cvs.width; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cvs.height); ctx.stroke(); }
    for (let y = 0; y < cvs.height; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cvs.width, y); ctx.stroke(); }

    let penColor = '#ffffff', penWidth = 3, drawing = false;
    ov.querySelectorAll('.v229_clr').forEach(b => {
      b.onclick = () => { penColor = b.dataset.c; penWidth = 3; };
    });
    document.getElementById('v229_dr_eraser').onclick = () => { penColor = '#0f172a'; penWidth = 18; };
    document.getElementById('v229_dr_clear').onclick = () => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, cvs.width, cvs.height);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < cvs.width; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cvs.height); ctx.stroke(); }
      for (let y = 0; y < cvs.height; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cvs.width, y); ctx.stroke(); }
    };

    const getPt = e => {
      const rect = cvs.getBoundingClientRect();
      const t = e.touches ? e.touches : e;
      return { x: t.clientX - rect.left, y: t.clientY - rect.top };
    };
    const start = e => { drawing = true; const p = getPt(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
    const move = e => {
      if (!drawing) return;
      if (e.cancelable) e.preventDefault();
      const p = getPt(e);
      ctx.strokeStyle = penColor;
      ctx.lineWidth = penWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };
    const stop = () => { drawing = false; };

    cvs.addEventListener('touchstart', start, { passive: true });
    cvs.addEventListener('touchmove', move, { passive: false });
    cvs.addEventListener('touchend', stop);
    cvs.addEventListener('mousedown', start);
    cvs.addEventListener('mousemove', move);
    cvs.addEventListener('mouseup', stop);
  };

  // 2. Обновление текста кнопки 50/50: показываем цену (-10 🪙) и сколько монет осталось рядом!
  function update5050Badge() {
    const coins = getCoins();
    Array.from(document.querySelectorAll('button')).forEach(b => {
      if (b.offsetParent && /50\s*\/\s*50/i.test(b.textContent || '')) {
        b.textContent = `💡 50/50 (-10🪙 | ${coins}🪙)`;
      }
    });
  }

  // Перехватываем нажатие на 50/50: списываем 10 монет, показываем остаток и убираем 2 неверных ответа
  document.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const t = (btn.textContent || '').trim();

    if (/Черновик/i.test(t) && !btn.closest('#v229_draft_ov')) {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      window.v229OpenSmartDraft();
      return;
    }

    if (/50\s*\/\s*50/i.test(t)) {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      if (btn.dataset.v229Used === '1') return;

      const cur = getCoins();
      if (cur < 10) {
        alert(`🪙 Недостаточно монет для подсказки 50/50! Нужно 10 🪙, у тебя: ${cur} 🪙.`);
        return;
      }

      setCoins(cur - 10);
      btn.dataset.v229Used = '1';
      btn.style.opacity = '0.65';

      const container = btn.closest('.v226_fullscreen_quiz') || document.body;
      const ansBtns = Array.from(container.querySelectorAll('button')).filter(b => {
        const bt = (b.textContent || '').trim();
        return b !== btn && b.offsetParent && b.clientHeight >= 38 && b.clientHeight <= 75 && !/Прослушать|Черновик|50\/50|Выйти|Проверить/i.test(bt);
      });

      if (ansBtns.length >= 4) {
        let okIdx = ansBtns.findIndex(b => b.dataset.correct === '1' || b.dataset.ok === 'true');
        if (okIdx === -1 && window.__currentCorrectAnswer) {
          okIdx = ansBtns.findIndex(b => (b.textContent || '').trim() === String(window.__currentCorrectAnswer).trim());
        }
        if (okIdx === -1) okIdx = 0;

        let removed = 0;
        for (let i = 0; i < ansBtns.length; i++) {
          if (i !== okIdx && removed < 2) {
            ansBtns[i].style.setProperty('opacity', '0.18', 'important');
            ansBtns[i].style.setProperty('pointer-events', 'none', 'important');
            ansBtns[i].style.setProperty('text-decoration', 'line-through', 'important');
            removed++;
          }
        }
      }
    }
  }, true);

  setInterval(update5050Badge, 250);
})();
(function(){
  // Мгновенный CSS до отрисовки кадров: убираем мелькание и появление/исчезновение кнопок при запуске
  const instantCss = document.createElement('style');
  instantCss.textContent = `
    #kid_sync_pill, #v217_drag_nb, #v81_notebook_overlay_btn {
      display: none !important;
      visibility: hidden !important;
    }
    #v224_top_red_bar {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      height: 30px !important;
      z-index: 999990 !important;
      display: flex !important;
      visibility: visible !important;
    }
  `;
  (document.head || document.documentElement).prepend(instantCss);

  // Скрываем плитки "Рюкзак и Дневник" и "Диктант" мгновенно через MutationObserver без задержки таймера
  const mo = new MutationObserver(() => {
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (el.closest('#v224_top_red_bar') || el.closest('#v229_draft_ov')) return;
      const t = (el.textContent || '').trim();
      if (/^(🎒\s*)?Рюкзак и Дневник$/i.test(t) || /^Рюкзак$/i.test(t) || /^Диктант$/i.test(t)) {
        if (el.clientHeight > 0 && el.clientHeight < 90) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
(function(){
  // 1. Мгновенная вставка красной шапки со всеми 4 значками без ожидания setInterval
  function mountInstantRedBar() {
    if (document.getElementById('v224_top_red_bar') || !document.body) return;
    const grs = (typeof window.v11GetGrades === 'function') ? window.v11GetGrades() : JSON.parse(localStorage.getItem('z3d_multi_grades') || '[3]');
    const gStr = grs.length > 1 ? `${grs.join(', ')} кл.` : `${grs[0] || 3} класс`;
    const bar = document.createElement('div');
    bar.id = 'v224_top_red_bar';
    bar.innerHTML = `
      <button type="button" id="v224_menu_burger" onclick="if(window.v224ToggleSideMenu)v224ToggleSideMenu()">☰</button>
      <div id="v224_hdr_title">${gStr} • 📚 Школа • Главная</div>
      <div id="v226_icons_box" class="v226_top_icons">
        <button type="button" class="v226_ico_btn" onclick="if(window.v228OpenIcon)v228OpenIcon('gw')">🟢</button>
        <button type="button" class="v226_ico_btn" onclick="if(window.v228OpenIcon)v228OpenIcon('chat')">💬</button>
        <button type="button" class="v226_ico_btn" onclick="if(window.v228OpenIcon)v228OpenIcon('olymp')">⛰️</button>
        <button type="button" class="v226_ico_btn" onclick="if(window.v228OpenIcon)v228OpenIcon('nb')">📒</button>
      </div>
    `;
    document.body.prepend(bar);
  }

  if (document.body) mountInstantRedBar();
  else window.addEventListener('DOMContentLoaded', mountInstantRedBar);

  // 2. Мгновенный Observer для скрытия дублей и применения красного замка 🔒 в момент создания элемента (0 мс задержки)
  const instantObs = new MutationObserver(() => {
    mountInstantRedBar();

    // Прячем нижнюю плавающую кнопку Эверест и плашку кода до их отрисовки
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (el.closest('#v224_top_red_bar') || el.closest('#v11_modal_ov') || el.closest('#v229_draft_ov')) return;
      const t = (el.textContent || '').trim();
      if (/^⛰️?\s*Эверест$/i.test(t) && el.clientWidth < 180) {
        el.style.setProperty('display', 'none', 'important');
      }
      if (/3D Кубики грамоты|Учебное 3D-задание/i.test(t) && el.clientHeight > 30 && el.clientHeight < 140) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  });
  instantObs.observe(document.documentElement, { childList: true, subtree: true });
})();
