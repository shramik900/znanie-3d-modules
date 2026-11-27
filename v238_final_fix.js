(function(){
  if (window.__v238Final) return;
  window.__v238Final = true;

  const css = document.createElement('style');
  css.textContent = `
    #v236_col_icons {
      position: fixed !important;
      top: 38px !important;
      right: 6px !important;
      z-index: 99999990 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 6px !important;
      pointer-events: auto !important;
    }
    .v236_col_btn {
      width: 34px !important;
      height: 34px !important;
      border-radius: 11px !important;
      border: 1.5px solid rgba(255,255,255,0.55) !important;
      background: linear-gradient(145deg, #1e293b, #0f172a) !important;
      box-shadow: 0 4px 12px rgba(0,0,0,0.6) !important;
      color: #fff !important;
      font-size: 16px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 !important;
      pointer-events: auto !important;
      cursor: pointer !important;
    }
    #v11_drawer {
      width: 176px !important;
      max-width: 52vw !important;
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%) !important;
      border-right: 2px solid #38bdf8 !important;
      box-shadow: 8px 0 28px rgba(0, 0, 0, 0.75) !important;
      padding: 6px !important;
    }
    #v11_drawer button {
      padding: 5px 6px !important;
      min-height: 24px !important;
      font-size: 10px !important;
      border-radius: 9px !important;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35) !important;
      margin-bottom: 3px !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);
})();
(function(){
  window.v238ShowOverlay = function(html) {
    let ov = document.getElementById('v238_top_modal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v238_top_modal';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999999;background:rgba(6,10,19,0.88);display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;color:#fff;';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    ov.innerHTML = html;
  };

  window.v238OpenIconDirect = function(key) {
    const drawer = document.getElementById('v11_drawer');
    if (drawer && drawer.getBoundingClientRect().left >= 0) {
      drawer.style.setProperty('transform', 'translateX(-110%)', 'important');
    }

    if (key === 'gw') {
      const room = localStorage.getItem('z3d_room') || localStorage.getItem('kid_room') || '';
      const gw = localStorage.getItem('z3d_kid_gw') || '3';
      window.v238ShowOverlay(`
        <div style="background:linear-gradient(160deg,#0f172a,#1e293b);border:2px solid #38bdf8;border-radius:22px;padding:18px;max-width:330px;width:100%;box-shadow:0 12px 32px rgba(0,0,0,0.7);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <b style="font-size:16px;color:#38bdf8;">🟢 Шлюз и семейный код</b>
            <button type="button" onclick="document.getElementById('v238_top_modal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
          </div>
          <div style="font-size:12px;color:#94a3b8;margin-bottom:6px;">Семейный код канала (как у родителей):</div>
          <input id="v238_rm_in" type="text" value="${room}" placeholder="Например: bener" style="width:100%;box-sizing:border-box;padding:11px;border-radius:12px;border:1.5px solid #38bdf8;background:#090d16;color:#fff;font-size:15px;font-weight:800;margin-bottom:10px;"/>
          <div style="font-size:12px;color:#94a3b8;margin-bottom:6px;">Выбор шлюза связи:</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px;">
            <button type="button" onclick="localStorage.setItem('z3d_kid_gw','1');this.style.background='#10b981'" style="padding:9px;border-radius:10px;border:1px solid #38bdf8;background:${gw==='1'?'#10b981':'#090d16'};color:#fff;font-weight:900;">#1</button>
            <button type="button" onclick="localStorage.setItem('z3d_kid_gw','2');this.style.background='#10b981'" style="padding:9px;border-radius:10px;border:1px solid #38bdf8;background:${gw==='2'?'#10b981':'#090d16'};color:#fff;font-weight:900;">#2</button>
            <button type="button" onclick="localStorage.setItem('z3d_kid_gw','3');this.style.background='#10b981'" style="padding:9px;border-radius:10px;border:1px solid #38bdf8;background:${gw==='3'?'#10b981':'#090d16'};color:#fff;font-weight:900;">#3</button>
          </div>
          <button type="button" id="v238_save_rm" style="width:100%;padding:12px;border-radius:14px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:900;font-size:15px;">💾 Подключиться</button>
        </div>
      `);
      document.getElementById('v238_save_rm').onclick = () => {
        const val = (document.getElementById('v238_rm_in').value || '').trim().toLowerCase();
        localStorage.setItem('z3d_room', val);
        localStorage.setItem('kid_room', val);
        document.getElementById('v238_top_modal').style.display = 'none';
      };
    } else if (key === 'chat') {
      if (typeof window.v209OpenFamilyChat === 'function') {
        window.v209OpenFamilyChat();
        const chOv = document.getElementById('v209_chat_ov');
        if (chOv) chOv.style.setProperty('z-index', '99999999', 'important');
      }
    } else if (window.v238OpenRest) {
      window.v238OpenRest(key);
    }
  };
})();
(function(){
  window.v238OpenRest = function(key) {
    if (key === 'olymp') {
      window.v238ShowOverlay(`
        <div style="background:linear-gradient(160deg,#0f172a,#1e293b);border:2px solid #f59e0b;border-radius:22px;padding:18px;max-width:340px;width:100%;box-shadow:0 12px 32px rgba(0,0,0,0.7);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <b style="font-size:16px;color:#fbbf24;">⛰️ Олимпиады (РТ и РФ)</b>
            <button type="button" onclick="document.getElementById('v238_top_modal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" onclick="document.getElementById('v238_top_modal').style.display='none';if(window.v64OpenOlympFull)v64OpenOlympFull('everest');" style="padding:12px;border-radius:14px;border:1px solid #fbbf24;background:linear-gradient(135deg,#d97706,#b45309);color:#fff;font-weight:900;text-align:left;">🏔️ Олимпиада «Эверест» (1–11 кл.)</button>
            <button type="button" onclick="document.getElementById('v238_top_modal').style.display='none';if(window.v62OpenRocrt)v62OpenRocrt();" style="padding:12px;border-radius:14px;border:1px solid #38bdf8;background:linear-gradient(135deg,#0284c7,#1d4ed8);color:#fff;font-weight:900;text-align:left;">🏛️ Республиканская олимпиада РОЦ РТ</button>
            <button type="button" onclick="document.getElementById('v238_top_modal').style.display='none';if(window.v64OpenOlympFull)v64OpenOlympFull('vsosh');" style="padding:12px;border-radius:14px;border:1px solid #a855f7;background:linear-gradient(135deg,#7e22ce,#6d28d9);color:#fff;font-weight:900;text-align:left;">🏆 ВсОШ • Заинский район</button>
          </div>
        </div>
      `);
    } else if (key === 'nb') {
      const savedNote = localStorage.getItem('z3d_kid_notebook_text') || '';
      window.v238ShowOverlay(`
        <div style="background:linear-gradient(160deg,#0f172a,#1e293b);border:2px solid #facc15;border-radius:22px;padding:18px;max-width:340px;width:100%;box-shadow:0 12px 32px rgba(0,0,0,0.7);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <b style="font-size:16px;color:#facc15;">📒 Мой Блокнот</b>
            <button type="button" onclick="document.getElementById('v238_top_modal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
          </div>
          <textarea id="v238_nb_ta" rows="7" placeholder="Запиши сюда формулы, правила или заметки..." style="width:100%;box-sizing:border-box;padding:11px;border-radius:12px;border:1.5px solid #facc15;background:#090d16;color:#fff;font-size:14px;margin-bottom:10px;resize:none;">${savedNote}</textarea>
          <button type="button" id="v238_nb_save" style="width:100%;padding:12px;border-radius:14px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:900;font-size:15px;">💾 Сохранить заметку</button>
        </div>
      `);
      document.getElementById('v238_nb_save').onclick = () => {
        localStorage.setItem('z3d_kid_notebook_text', document.getElementById('v238_nb_ta').value || '');
        document.getElementById('v238_top_modal').style.display = 'none';
      };
    }
  };

  setInterval(() => {
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (/ПОЕХАЛИ!/i.test((el.textContent || '').trim()) && el.clientHeight > 45 && el.clientWidth < 130) {
        el.style.setProperty('transform', 'none', 'important');
      }
    });

    const col = document.getElementById('v236_col_icons');
    if (col && col.dataset.v238Ready !== '1') {
      col.dataset.v238Ready = '1';
      col.innerHTML = '';
      [
        { k: 'gw',    ico: '🟢' },
        { k: 'chat',  ico: '💬' },
        { k: 'olymp', ico: '⛰️' },
        { k: 'nb',    ico: '📒' }
      ].forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v236_col_btn';
        b.textContent = it.ico;
        b.ontouchend = ev => { ev.stopImmediatePropagation(); ev.preventDefault(); window.v238OpenIconDirect(it.k); };
        b.onclick = ev => { ev.stopImmediatePropagation(); ev.preventDefault(); window.v238OpenIconDirect(it.k); };
        col.appendChild(b);
      });
    }
  }, 220);
})();
