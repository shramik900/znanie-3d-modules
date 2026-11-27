(function(){
  if (window.__v215ExactNotebook) return;
  window.__v215ExactNotebook = true;

  // Скрываем пакеты NOTES_SYNC из СМС и чата
  const hideMo = new MutationObserver(() => {
    document.querySelectorAll('div, span, p').forEach(el => {
      if (el.children.length === 0 && (el.textContent || '').trim().startsWith('NOTES_SYNC:')) {
        const b = el.closest('div[style*="border-radius"]') || el.parentElement;
        if (b) b.style.setProperty('display', 'none', 'important');
      }
    });
  });
  hideMo.observe(document.documentElement, { childList: true, subtree: true });

  function getItems() {
    try { return JSON.parse(localStorage.getItem('z3d_ideas_notes_list') || '[]'); } catch (_) { return []; }
  }
  function saveItems(arr) {
    localStorage.setItem('z3d_ideas_notes_list', JSON.stringify(arr));
    if (typeof window.sendCmd === 'function') {
      try { window.sendCmd('NOTES_SYNC:' + JSON.stringify(arr)); } catch (_) {}
    }
  }

  // Приём обновлений списка по семейному каналу
  setInterval(() => {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === 'z3d_last_ideas_raw') continue;
        const val = localStorage.getItem(k) || '';
        if (val.includes('NOTES_SYNC:')) {
          const m = val.match(/NOTES_SYNC:(\[[\s\S]*?\])/g);
          if (m && m.length) {
            const raw = m.at(-1).replace('NOTES_SYNC:', '').replace(/\\"/g, '"');
            if (raw !== localStorage.getItem('z3d_last_ideas_raw')) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed)) {
                localStorage.setItem('z3d_last_ideas_raw', raw);
                localStorage.setItem('z3d_ideas_notes_list', JSON.stringify(parsed));
              }
            }
          }
        }
      }
    } catch (_) {}
  }, 1500);

  // Точный UI «📒 Блокнот ошибок и идей»
  window.v215OpenExactNotebook = function() {
    let ov = document.getElementById('v215_exact_nb_ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v215_exact_nb_ov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:rgba(5,8,17,0.88);display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;color:#fff;';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';

    const items = getItems();
    const nextNum = items.length + 1;
    const listHtml = items.length ? items.map((txt, idx) => `
      <div style="display:flex;align-items:flex-start;gap:8px;background:#111827;border:1px solid #1e293b;border-radius:11px;padding:8px 10px;margin-bottom:6px;">
        <span style="background:#1e3a8a;color:#93c5fd;font-weight:900;font-size:12px;padding:2px 7px;border-radius:7px;">${idx + 1}.</span>
        <div style="flex:1;font-size:13px;color:#f8fafc;word-break:break-word;">${txt}</div>
      </div>
    `).join('') : `<div style="text-align:center;color:#94a3b8;font-size:13px;padding:14px 6px;">Пока записей нет. Напиши первую ошибку или пожелание ниже!</div>`;

    ov.innerHTML = `
      <div style="background:#0b1120;border:2px solid #f59e0b;border-radius:22px;padding:16px;max-width:355px;width:100%;box-shadow:0 14px 36px rgba(0,0,0,0.75);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">
          <div>
            <div style="font-size:16px;font-weight:900;color:#fbbf24;">📒 Блокнот ошибок и идей</div>
            <div style="font-size:11px;color:#38bdf8;margin-top:2px;">Запись по порядку (следующий №${nextNum})</div>
          </div>
          <button type="button" onclick="document.getElementById('v215_exact_nb_ov').style.display='none'" style="background:#1e293b;color:#cbd5e1;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
        </div>

        <div style="max-height:36vh;overflow-y:auto;margin-bottom:10px;">${listHtml}</div>

        <div style="display:flex;align-items:center;gap:6px;margin-bottom:12px;">
          <div style="padding:10px 9px;border-radius:11px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;font-weight:900;font-size:13px;">${nextNum}.</div>
          <input id="v215_nb_input" type="text" placeholder="Опиши ошибку или что добавить..." style="flex:1;min-width:0;padding:10px 11px;border-radius:11px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:13px;"/>
          <button type="button" id="v215_nb_add" style="width:40px;height:40px;border-radius:11px;border:none;background:#10b981;color:#052e16;font-size:22px;font-weight:900;flex-shrink:0;">+</button>
        </div>

        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:10px;">
          <div style="font-size:11px;font-weight:800;color:#fbbf24;margin-bottom:8px;">🔒 Действия родителя (пароль 1908):</div>
          <div style="display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:6px;">
            <input id="v215_nb_pass" type="password" inputmode="numeric" placeholder="Пароль" style="width:100%;box-sizing:border-box;padding:8px 6px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:12px;text-align:center;"/>
            <button type="button" id="v215_nb_copy" style="padding:8px 6px;border-radius:10px;border:none;background:#2563eb;color:#fff;font-weight:800;font-size:11px;line-height:1.15;">📋 Копировать всё</button>
            <button type="button" id="v215_nb_del" style="padding:8px 6px;border-radius:10px;border:none;background:#dc2626;color:#fff;font-weight:800;font-size:12px;">🗑️ Удалить</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('v215_nb_add').onclick = () => {
      const val = (document.getElementById('v215_nb_input').value || '').trim();
      if (!val) return;
      const arr = getItems();
      arr.push(val);
      saveItems(arr);
      window.v215OpenExactNotebook();
    };

    document.getElementById('v215_nb_copy').onclick = () => {
      const arr = getItems();
      const text = arr.map((t, i) => `${i + 1}. ${t}`).join('\n');
      if (!text) return;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      alert('📋 Скопировано:\n' + text);
    };

    document.getElementById('v215_nb_del').onclick = () => {
      const p = (document.getElementById('v215_nb_pass').value || '').trim();
      if (p !== '1908') {
        alert('🔒 Введите пароль родителя: 1908');
        return;
      }
      saveItems([]);
      window.v215OpenExactNotebook();
    };
  };

  window.v80OpenNotebook = window.v215OpenExactNotebook;
  window.v200OpenChildNotebook = window.v215OpenExactNotebook;
  window.v214OpenNotebook = window.v215OpenExactNotebook;

  setInterval(() => {
    const topBtn = document.getElementById('v81_notebook_overlay_btn') || document.getElementById('v79_parent_nb_btn');
    if (topBtn && !topBtn.dataset.v215Hook) {
      topBtn.dataset.v215Hook = '1';
      topBtn.onclick = ev => { ev.stopImmediatePropagation(); ev.preventDefault(); window.v215OpenExactNotebook(); };
    }
  }, 250);
})();
