(function(){
  if (window.__v116ParentGwModal) return;
  window.__v116ParentGwModal = true;

  // 1. Открываем удобное окно выбора шлюза #1 / #2 / #3 и семейного кода (как у ребёнка)
  window.v116OpenGatewayModal = function() {
    let ov = document.getElementById('v116_gw_ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v116_gw_ov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999998;background:rgba(6,10,19,0.84);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:sans-serif;color:#fff;';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    v116RenderGatewayModal();
  };

  window.v116RenderGatewayModal = function() {
    const ov = document.getElementById('v116_gw_ov');
    if (!ov) return;
    const curRoom = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim();
    const curGw = String(localStorage.getItem('z3d_p_gw') || localStorage.getItem('p_gw') || '3');

    const gws = [
      { id: '1', title: '🚀 Шлюз #1 (Ntfy Fast)', desc: 'Быстрый облачный канал' },
      { id: '2', title: '⚡ Шлюз #2 (TextDB Cloud)', desc: 'Альтернативный облачный сервер' },
      { id: '3', title: '🛡️ Шлюз #3 (Резерв без VPN)', desc: 'Надёжный канал связи в РФ' }
    ];

    const gwBtns = gws.map(g => {
      const active = (curGw === g.id);
      return `<div onclick="v116SelectGateway('${g.id}')" style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:14px;background:${active?'rgba(16,185,129,0.22)':'#1e293b'};border:2px solid ${active?'#10b981':'#334155'};cursor:pointer;">
        <div>
          <div style="font-size:14px;font-weight:900;color:${active?'#6ee7b7':'#fff'};">${g.title}</div>
          <div style="font-size:11px;color:#94a3b8;margin-top:2px;">${g.desc}</div>
        </div>
        <span style="padding:4px 10px;border-radius:99px;font-size:12px;font-weight:900;background:${active?'#10b981':'#334155'};color:#fff;">${active?'✓ Активен':'Выбрать'}</span>
      </div>`;
    }).join('');

    ov.innerHTML = `
      <div style="background:#090d16;border:2px solid #38bdf8;border-radius:24px;padding:18px;max-width:355px;width:100%;box-shadow:0 16px 40px rgba(0,0,0,0.75);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <b style="font-size:17px;color:#38bdf8;">📡 Канал связи и Шлюзы</b>
            <div style="font-size:11px;color:#94a3b8;">Как в детском приложении</div>
          </div>
          <button type="button" onclick="document.getElementById('v116_gw_ov').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
        </div>

        <div style="font-size:12px;color:#cbd5e1;font-weight:700;margin-bottom:5px;">Семейный код (одинаковый у всех):</div>
        <input id="v116_gw_room_in" type="text" value="${curRoom}" placeholder="Например: mama1" style="width:100%;padding:11px 12px;border-radius:12px;border:2px solid #38bdf8;background:#1e293b;color:#fff;font-size:15px;font-weight:800;margin-bottom:12px;box-sizing:border-box;"/>

        <div style="font-size:12px;color:#cbd5e1;font-weight:700;margin-bottom:6px;">Выберите шлюз связи:</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">${gwBtns}</div>

        <button type="button" onclick="v116ApplyGatewayAndRoom()" style="width:100%;padding:12px;border-radius:14px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:900;font-size:14px;box-shadow:0 4px 0 #065f46;cursor:pointer;">✅ Сохранить и подключить</button>
      </div>
    `;
  };

  window.v116SelectGateway = function(gwId) {
    localStorage.setItem('z3d_p_gw', gwId);
    localStorage.setItem('p_gw', gwId);
    // Снимаем авто-переключение, чтобы выбранный вручную шлюз не сбрасывался
    const autoChk = document.querySelector('input[type="checkbox"]');
    if (autoChk && autoChk.checked) autoChk.click();

    // Нажимаем соответствующую штатную кнопку выбора шлюза в фоне
    const gwBtns = Array.from(document.querySelectorAll('button')).filter(b => /^(Выбрать|✓)$/i.test((b.textContent || '').trim()));
    const idx = parseInt(gwId, 10) - 1;
    if (gwBtns.at(idx)) gwBtns.at(idx).click();

    v116RenderGatewayModal();
  };

  window.v116ApplyGatewayAndRoom = function() {
    const inp = document.getElementById('v116_gw_room_in');
    const code = (inp ? inp.value : '').trim().toLowerCase();
    if (!code) { alert('Введите семейный код!'); return; }

    localStorage.setItem('z3d_room', code);
    localStorage.setItem('p_room', code);
    localStorage.setItem('znanie_room', code);

    // Синхронизируем поле ввода и нажимаем штатную кнопку "Ок" на первой вкладке
    const okBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'Ок');
    if (okBtn && okBtn.parentElement) {
      const mainInp = okBtn.parentElement.querySelector('input');
      if (mainInp) {
        mainInp.value = code;
        mainInp.dispatchEvent(new Event('input', { bubbles: true }));
      }
      okBtn.click();
    }

    document.getElementById('v116_gw_ov').style.display = 'none';
    if (window.v95GetPolicy && window.v95BroadcastPolicy) {
      setTimeout(() => window.v95BroadcastPolicy(window.v95GetPolicy()), 150);
    }
  };

  // Добавляем удобную кнопку "📡 Шлюз и Код (как у ребёнка)" в шапку первой вкладки и на Пульт
  setInterval(() => {
    const pultHdr = Array.from(document.querySelectorAll('div, span')).find(el => el.offsetParent && /Пульт 3D PRO/i.test(el.textContent || '') && el.clientHeight < 60);
    if (pultHdr && !document.getElementById('v116_top_gw_pill')) {
      const pill = document.createElement('button');
      pill.id = 'v116_top_gw_pill';
      pill.type = 'button';
      pill.style.cssText = 'margin-left:auto;padding:5px 10px;border-radius:99px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;font-size:11px;font-weight:900;cursor:pointer;';
      pill.onclick = () => v116OpenGatewayModal();
      pultHdr.style.display = 'flex';
      pultHdr.style.alignItems = 'center';
      pultHdr.appendChild(pill);
    }

    const pill = document.getElementById('v116_top_gw_pill');
    if (pill) {
      const rm = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || 'Нет кода').trim();
      const gw = localStorage.getItem('z3d_p_gw') || '3';
      pill.textContent = `📡 ${rm} #${gw}`;
    }

    // На вкладке Пульт заменяем старую капризную карточку "Шлюзы связи" на кнопку открытия нашего удобного окна
    const oldGwCard = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /Шлюзы связи/i.test(d.textContent || '') && d.clientHeight > 140 && d.clientHeight < 340);
    if (oldGwCard && !oldGwCard.dataset.v116Replaced) {
      oldGwCard.dataset.v116Replaced = '1';
      oldGwCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <b style="font-size:14px;color:#38bdf8;">📡 Шлюзы связи и Код</b>
            <div style="font-size:11px;color:#94a3b8;margin-top:2px;">Быстрое переключение #1 / #2 / #3</div>
          </div>
          <button type="button" onclick="v116OpenGatewayModal()" style="padding:9px 14px;border-radius:12px;border:none;background:#2563eb;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">Настроить ⚙️</button>
        </div>
      `;
    }
  }, 350);
})();
