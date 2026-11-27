(function(){
  if (window.__v234TopIcons) return;
  window.__v234TopIcons = true;

  const css = document.createElement('style');
  css.textContent = `
    #v81_top_bar, #v81_icons_wrap, #v81_notebook_overlay_btn {
      display: none !important;
      pointer-events: none !important;
    }
    #v224_top_red_bar {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      height: 32px !important;
      z-index: 9999999 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding: 0 6px !important;
      background: linear-gradient(180deg, #dc2626 0%, #991b1b 100%) !important;
      pointer-events: auto !important;
    }
    #v224_menu_burger {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      color: #ffffff !important;
      width: 34px !important;
      height: 30px !important;
      font-size: 19px !important;
      pointer-events: auto !important;
    }
    #v226_icons_box {
      display: flex !important;
      flex-direction: row-reverse !important;
      align-items: center !important;
      gap: 4px !important;
      flex-shrink: 0 !important;
      pointer-events: auto !important;
    }
    .v226_ico_btn {
      width: 26px !important;
      height: 26px !important;
      min-width: 26px !important;
      border-radius: 7px !important;
      border: 1px solid rgba(255,255,255,0.35) !important;
      background: rgba(15,23,42,0.75) !important;
      color: #fff !important;
      font-size: 13px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 !important;
      pointer-events: auto !important;
      cursor: pointer !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

  window.v234RunTopAction = function(key) {
    if (key === 'gw') {
      if (typeof window.kidOpenSyncModal === 'function') { window.kidOpenSyncModal(); return; }
      const p = document.getElementById('kid_sync_pill');
      if (p) {
        p.style.setProperty('display', 'flex', 'important');
        p.click();
        setTimeout(() => p.style.setProperty('display', 'none', 'important'), 50);
      }
    } else if (key === 'chat') {
      if (typeof window.v209OpenFamilyChat === 'function') { window.v209OpenFamilyChat(); return; }
      if (typeof window.toggleKidChat === 'function') { window.toggleKidChat(); return; }
    } else if (key === 'olymp') {
      if (typeof window.v63OpenOlympHub === 'function') { window.v63OpenOlympHub(); return; }
      if (typeof window.v62OpenRocrt === 'function') { window.v62OpenRocrt(); return; }
    } else if (key === 'nb') {
      if (typeof window.v80OpenNotebook === 'function') { window.v80OpenNotebook(); return; }
      if (typeof window.v200OpenChildNotebook === 'function') { window.v200OpenChildNotebook(); return; }
    }
  };

  setInterval(() => {
    Array.from(document.querySelectorAll('button')).forEach(b => {
      if (b.closest('#v224_top_red_bar') || b.closest('#v209_chat_ov')) return;
      const t = (b.textContent || '').trim();
      if (/^[-💬]?\s*Чат$/i.test(t) && b.getBoundingClientRect().top > 250) {
        b.style.setProperty('display', 'none', 'important');
      }
    });

    const bar = document.getElementById('v224_top_red_bar');
    if (bar) {
      let box = document.getElementById('v226_icons_box');
      if (!box) {
        box = document.createElement('div');
        box.id = 'v226_icons_box';
        bar.appendChild(box);
      }
      if (box.dataset.v234Fixed !== '1') {
        box.dataset.v234Fixed = '1';
        box.innerHTML = '';
        const list = [
          { k: 'gw',    ico: '🟢' },
          { k: 'chat',  ico: '💬' },
          { k: 'olymp', ico: '⛰️' },
          { k: 'nb',    ico: '📒' }
        ];
        list.forEach(it => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'v226_ico_btn';
          btn.textContent = it.ico;
          btn.onclick = ev => {
            ev.stopImmediatePropagation();
            ev.preventDefault();
            window.v234RunTopAction(it.k);
          };
          box.appendChild(btn);
        });
      }
    }
  }, 220);
})();
