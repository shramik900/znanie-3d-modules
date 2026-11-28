(function(){
  if (window.__v228TileCtrl) return;
  window.__v228TileCtrl = true;

  const TILE_DEFS = [
    { id: 'photo_hw', label: '📸 Школа • Фото-ДЗ', re: /Фото-ДЗ/i },
    { id: 'backpack', label: '🎒 Рюкзак и Таймер', re: /Рюкзак/i },
    { id: 'daily_lesson', label: '📚 Урок дня (10 карт.)', re: /Урок дня/i },
    { id: 'daily_tasks', label: '📋 Задачи дня', re: /Задачи дня/i },
    { id: 'cards_3d', label: '🎮 Обучающие карточки 3D', re: /Обучающие карточки/i },
    { id: 'olymp_rt', label: '⛰️ Олимпиада РТ', re: /Олимпиада РТ/i },
    { id: 'portfolio', label: '🏆 Портфолио 3D', re: /Портфолио 3D/i }
  ];

  // Скрываем служебный пакет TILE_POLICY из ленты СМС/чата
  const hideMo = new MutationObserver(() => {
    document.querySelectorAll('div, span, p').forEach(el => {
      if (el.children.length === 0 && (el.textContent || '').trim().startsWith('TILE_POLICY:')) {
        const b = el.closest('div[style*="border-radius"]') || el.parentElement;
        if (b) b.style.setProperty('display', 'none', 'important');
      }
    });
  });
  hideMo.observe(document.documentElement, { childList: true, subtree: true });

  function getHiddenTiles() {
    try { return JSON.parse(localStorage.getItem('z3d_hidden_tiles') || '[]'); } catch (_) { return []; }
  }

  function saveAndSendTiles(arr) {
    localStorage.setItem('z3d_hidden_tiles', JSON.stringify(arr));
    if (typeof window.sendCmd === 'function') {
      try { window.sendCmd('TILE_POLICY:' + JSON.stringify(arr)); } catch (_) {}
    }
  }

  setInterval(() => {
    const isParent = !!document.getElementById('v200_pult_card') || /Пульт|Эфир/i.test((document.title || '') + (document.body ? document.body.innerText : '').slice(0, 200));

    // 1. Читаем входящую команду от родителя в хранилище
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === 'z3d_last_tile_raw') continue;
        const val = localStorage.getItem(k) || '';
        if (val.includes('TILE_POLICY:')) {
          const m = val.match(/TILE_POLICY:(\[[\s\S]*?\])/g);
          if (m && m.length) {
            const raw = m.at(-1).replace('TILE_POLICY:', '').replace(/\\"/g, '"');
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              localStorage.setItem('z3d_last_tile_raw', raw);
              localStorage.setItem('z3d_hidden_tiles', JSON.stringify(parsed));
            }
          }
        }
      }
    } catch (_) {}

    // 2. У РЕБЁНКА: скрываем или показываем плитки строго по выбору родителя (классы и 16 предметов остаются открытыми!)
    if (!isParent) {
      const hidden = getHiddenTiles();
      Array.from(document.querySelectorAll('button, div')).forEach(el => {
        if (el.closest('#v11_drawer') || el.closest('#v226_white_ov') || el.closest('#v215_exact_nb_ov')) return;
        if (el.clientHeight < 28 || el.clientHeight > 95) return;
        const txt = (el.textContent || '').trim();
        for (const td of TILE_DEFS) {
          if (td.re.test(txt)) {
            if (hidden.includes(td.id)) {
              if (el.style.display !== 'none') el.style.setProperty('display', 'none', 'important');
            } else {
              if (el.style.display === 'none') el.style.removeProperty('display');
            }
          }
        }
      });
    }

    // 3. У РОДИТЕЛЯ: панель включения/отключения плиток ребёнка на вкладке Пульт
    if (isParent) {
      const anchor = document.getElementById('v216_online_box') || document.getElementById('v205_parent_stats_box') || Array.from(document.querySelectorAll('div, h2, h3, b')).find(el => el.offsetParent && /Пульт|Управление|Эфир/i.test((el.textContent || '').trim()) && el.getBoundingClientRect().top > 45 && el.getBoundingClientRect().top < 260);
      if (anchor && !document.getElementById('v228_parent_tiles_box')) {
        const box = document.createElement('div');
        box.id = 'v228_parent_tiles_box';
        box.style.cssText = 'background:linear-gradient(160deg,#0f172a,#1e293b);border:1.5px solid #f59e0b;border-radius:18px;padding:12px;margin:10px 0;color:#fff;font-family:sans-serif;';
        anchor.parentElement.insertBefore(box, anchor);

        window.v228ToggleTile = function(id) {
          const cur = getHiddenTiles();
          const idx = cur.indexOf(id);
          if (idx >= 0) cur.splice(idx, 1);
          else cur.push(id);
          saveAndSendTiles(cur);
          window.v228RenderTilesPanel();
        };

        window.v228RenderTilesPanel = function() {
          const hidden = getHiddenTiles();
          box.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <b style="font-size:14px;color:#fbbf24;">🎛️ Плитки у ребёнка (Вкл / Выкл)</b>
              <span style="font-size:11px;color:#94a3b8;">Мгновенно</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              ${TILE_DEFS.map(td => {
                const isOff = hidden.includes(td.id);
                return `<button type="button" onclick="v228ToggleTile('${td.id}')" style="padding:8px 7px;border-radius:11px;border:1px solid ${isOff ? '#ef4444' : '#10b981'};background:${isOff ? 'rgba(239,68,68,0.22)' : 'rgba(16,185,129,0.2)'};color:#fff;font-size:11px;font-weight:800;text-align:left;">${isOff ? '🚫 СКРЫТО' : '✅ ВИДНО'}<div style="font-size:11px;margin-top:2px;opacity:0.95;">${td.label}</div></button>`;
              }).join('')}
            </div>
          `;
        };
        window.v228RenderTilesPanel();
      }
    }
  }, 400);
})();
