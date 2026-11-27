(function(){
  if (window.__v66Loaded) return;
  window.__v66Loaded = true;

  let lastBackTs = 0;
  window.handleAndroidBack = function() {
    const now = Date.now();
    if (now - lastBackTs < 260) return;
    lastBackTs = now;

    // 1. Закрываем боковую панель v38_side_drawer, если открыта
    const sd = document.getElementById('v38_side_drawer');
    if (sd && sd.style.display !== 'none') {
      if (window.v38CloseSideMenu) v38CloseSideMenu();
      else sd.style.display = 'none';
      return;
    }

    // 2. Пошагово возвращаемся назад по всем модальным окнам (Олимпиады, Учи.ру, Школа, Рюкзак, Учебники, Настройки)
    const modOv = document.getElementById('v11_modal_ov');
    if (modOv && modOv.style.display !== 'none') {
      const innerBack = Array.from(modOv.querySelectorAll('button')).find(b => b.offsetParent && /^←\s*(Все олимпиады|Предметы|Назад)/i.test((b.textContent || '').trim()));
      if (innerBack) { innerBack.click(); return; }
      if (window.v11GoBack && window.v11GoBack()) return;
      if (window.v11Close) { v11Close(); return; }
      modOv.style.display = 'none';
      return;
    }

    // 3. Закрываем шторки чата, эмодзи, звонков, шлюзов и всплывающих окон
    const popIds = ['k_att_sheet', 'k_emo_box', 'kid_pin_modal', 'kid_settings_box', 'everest_ov', 'parent_msg_box'];
    for (let i = 0; i < popIds.length; i++) {
      const el = document.getElementById(popIds[i]);
      if (el && el.style.display !== 'none') {
        if (window._inCall && popIds[i] === 'parent_msg_box' && window.endKidCall) { endKidCall('video', 'hangup'); return; }
        el.style.display = 'none';
        if (popIds[i] === 'parent_msg_box') el.innerHTML = '';
        return;
      }
    }

    // 4. Закрываем семейный чат, если открыт
    const cm = document.getElementById('kid_chat_modal');
    if (cm && cm.style.display !== 'none') {
      cm.style.display = 'none';
      return;
    }

    // 5. Закрываем штатное боковое меню ("Меню • Знание 3D"), если открыто
    const menuHdr = Array.from(document.querySelectorAll('div, span, b')).find(el => el.offsetParent && /Меню\s*•\s*Знание\s*3D/i.test((el.textContent || '').trim()));
    if (menuHdr) {
      const closeX = Array.from(document.querySelectorAll('button')).find(b => {
        if (!b.offsetParent) return false;
        const r = b.getBoundingClientRect();
        return r.left > 190 && r.left < 320 && r.top < 100;
      });
      const sideGo = document.getElementById('v51_side_poehali');
      if (sideGo) sideGo.style.display = 'none';
      if (closeX) { closeX.click(); return; }
    }

    // 6. Если открыт полноэкранный Черновик — нажимаем "Свернуть"
    const minBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /свернуть/i.test(b.textContent || ''));
    if (minBtn) { minBtn.click(); return; }

    // 7. Если мы внутри билета ("Выйти") — спрашиваем подтверждение выхода к списку билетов
    const exitTicketBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    if (exitTicketBtn) {
      v11Modal(`<div style="background:#131b2e;border:1px solid #38bdf8;border-radius:22px;padding:20px;max-width:305px;text-align:center;">
        <div style="font-size:38px;margin-bottom:6px;">⚠️</div>
        <b style="font-size:17px;">Выйти из билета?</b>
        <p style="font-size:13px;color:#cbd5e1;margin:8px 0 14px;">Вернуться назад к списку билетов?</p>
        <div style="display:flex;gap:10px;">
          <button onclick="v11Close()" style="flex:1;padding:11px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:800;">Остаться</button>
          <button id="v66_t_exit" style="flex:1;padding:11px;background:#ef4444;color:#fff;border:none;border-radius:12px;font-weight:800;">Выйти</button>
        </div>
      </div>`, true);
      document.getElementById('v66_t_exit').onclick = () => { v11Close(); exitTicketBtn.click(); };
      return;
    }

    // 8. Если мы на экране "Билеты" ("← Предметы"), "Эверест", "Портфолио" или "Настройки" — возвращаемся на предыдущий экран
    const backBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /(предметы|назад|главная|закрыть|^←|^‹|^✕$|^×$)/i.test((b.textContent || '').trim()));
    if (backBtn) { backBtn.click(); return; }

    // 9. Если мы на самом главном экране и закрывать больше нечего — спрашиваем подтверждение выхода из приложения
    v11Modal(`<div style="background:#0f172a;border:1px solid #38bdf8;border-radius:22px;padding:20px;max-width:305px;text-align:center;">
      <div style="font-size:40px;margin-bottom:6px;">🦖</div>
      <b style="font-size:17px;">Выйти из Знание 3D?</b>
      <p style="font-size:13px;color:#cbd5e1;margin:8px 0 14px;">Ты находишься на главном экране.</p>
      <div style="display:flex;gap:10px;">
        <button onclick="v11Close()" style="flex:1;padding:11px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:800;">Остаться</button>
        <button id="v66_app_exit" style="flex:1;padding:11px;background:#ef4444;color:#fff;border:none;border-radius:12px;font-weight:800;">Выйти</button>
      </div>
    </div>`, true);
    document.getElementById('v66_app_exit').onclick = () => {
      v11Close();
      try { if (window.AndroidBridge && window.AndroidBridge.realExitApp) window.AndroidBridge.realExitApp(); } catch (_) {}
    };
  };
})();
