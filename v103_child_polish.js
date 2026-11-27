(function(){
  if (window.__v103Polish) return;
  window.__v103Polish = true;

  // 1. Исправляем свайп и кнопку телефона "Назад": закрываем любое окно v11_modal_ov (Билеты, Олимпиада, Учи.ру, Блокнот)
  const origBack = window.handleAndroidBack;
  window.handleAndroidBack = function() {
    const modOv = document.getElementById('v11_modal_ov');
    if (modOv && modOv.style.display !== 'none') {
      const backStep = Array.from(modOv.querySelectorAll('button')).find(b => b.offsetParent && /^←/.test((b.textContent || '').trim()));
      if (backStep) { backStep.click(); return; }
      if (window.v11GoBack && window.v11GoBack()) return;
      if (window.v11Close) { v11Close(); return; }
      modOv.style.display = 'none';
      return;
    }
    if (origBack) origBack();
  };

  // 2. Полноценное окно "🏆 Портфолио 3D"
  window.v103OpenPortfolio = function() {
    const coins = parseInt(localStorage.getItem('znanie_coins') || '0', 10);
    const dm = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
    const doneCnt = Object.keys(dm).length;
    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    const rank = doneCnt >= 20 ? '👑 Академик Знание 3D' : doneCnt >= 10 ? '🏅 Магистр наук' : doneCnt >= 3 ? '⭐ Юный исследователь' : '🌱 Старт к вершине';

    v11Modal(`<div id="v11_drag_card" style="background:#090d16;border:2px solid #a855f7;border-radius:24px;padding:18px;max-width:355px;width:100%;text-align:center;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;cursor:move;">
        <b style="font-size:17px;color:#c084fc;">🏆 Портфолио и Награды 3D</b>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
      </div>
      <div style="font-size:44px;margin:6px 0;">🏆</div>
      <div style="font-size:16px;font-weight:900;color:#fde68a;margin-bottom:4px;">${rank}</div>
      <div style="font-size:12px;color:#38bdf8;margin-bottom:12px;">Классы: ${grs.join(', ')} кл.</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
        <div style="background:#1e293b;padding:12px;border-radius:14px;border:1px solid #334155;">
          <div style="font-size:20px;font-weight:900;color:#facc15;">${coins} 🪙</div>
          <div style="font-size:11px;color:#94a3b8;">Монет заработано</div>
        </div>
        <div style="background:#1e293b;padding:12px;border-radius:14px;border:1px solid #334155;">
          <div style="font-size:20px;font-weight:900;color:#34d399;">${doneCnt}</div>
          <div style="font-size:11px;color:#94a3b8;">Билетов пройдено</div>
        </div>
      </div>
      <div style="background:#1e293b;padding:10px;border-radius:12px;font-size:12px;color:#cbd5e1;text-align:left;">
        <b>🎖️ Открытые кубки:</b><br/>
        • ${doneCnt >= 1 ? '✅' : '🔒'} Первый пройденный билет<br/>
        • ${coins >= 100 ? '✅' : '🔒'} Копилка 100+ золотых монет<br/>
        • ${doneCnt >= 10 ? '✅' : '🔒'} Знаток школьной программы (10+ билетов)
      </div>
    </div>`);
  };

  // 3. Привязываем плитки "Портфолио 3D", "Школа • Фото-ДЗ" и "Рюкзак и Дневник" к гарантированному открытию окон
  setInterval(() => {
    const portTile = document.getElementById('v102_port_tile');
    if (portTile && !portTile.dataset.v103PortHook) {
      portTile.dataset.v103PortHook = '1';
      portTile.onclick = ev => { ev.stopPropagation(); window.v103OpenPortfolio(); };
    }

    const hub = document.getElementById('v11_hub');
    if (hub) {
      Array.from(hub.children).forEach(tile => {
        const t = (tile.textContent || '').trim();
        if (/Школа\s*•\s*Фото-ДЗ/i.test(t) && !tile.dataset.v103SchoolHook) {
          tile.dataset.v103SchoolHook = '1';
          tile.onclick = ev => {
            ev.stopPropagation();
            if (window.v31OpenSchoolHub) v31OpenSchoolHub();
            else if (window.v11OpenSchool) v11OpenSchool();
          };
        }
        if (/Рюкзак и Дневник/i.test(t) && !tile.dataset.v103BagHook) {
          tile.dataset.v103BagHook = '1';
          tile.onclick = ev => {
            ev.stopPropagation();
            if (window.v47OpenBagAndDiary) v47OpenBagAndDiary();
            else if (window.v11OpenBag) v11OpenBag();
          };
        }
      });
    }
  }, 300);
})();
