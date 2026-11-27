(function(){
  if (window.__v224FixedHdr) return;
  window.__v224FixedHdr = true;

  // 1. Жёсткий CSS: отступ сверху под компактную красную шапку 44px + скрываем старую прыгающую шапку
  const css = document.createElement('style');
  css.textContent = `
    body {
      padding-top: 50px !important;
    }
    #v224_top_red_bar {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      height: 44px !important;
      z-index: 9990 !important;
      background: linear-gradient(180deg, #dc2626 0%, #991b1b 100%) !important;
      border-bottom: 1px solid #f87171 !important;
      box-shadow: 0 3px 10px rgba(0,0,0,0.45) !important;
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
      padding: 0 12px !important;
      box-sizing: border-box !important;
      font-family: sans-serif !important;
      color: #fff !important;
    }
    #v224_menu_burger {
      width: 34px !important;
      height: 32px !important;
      border-radius: 9px !important;
      border: 1px solid #fef08a !important;
      background: linear-gradient(180deg, #facc15, #eab308) !important;
      color: #1e1b08 !important;
      font-size: 18px !important;
      font-weight: 900 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 !important;
      flex-shrink: 0 !important;
      cursor: pointer !important;
    }
    #v224_menu_burger:active {
      transform: scale(0.93) !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

  // 2. Прямое открытие/закрытие бокового меню по кнопке три полоски ☰
  window.v224ToggleSideMenu = function() {
    if (typeof window.v11ToggleDrawer === 'function') { window.v11ToggleDrawer(); return; }
    if (typeof window.toggleMenu === 'function') { window.toggleMenu(); return; }

    // Ищем боковое меню или старую кнопку бургера и открываем панель
    const drawer = document.getElementById('v11_drawer') || Array.from(document.querySelectorAll('div')).find(d => /Меню\s*•\s*Знание 3D/i.test(d.textContent || '') && d.clientWidth > 180 && d.clientWidth < 370);
    if (drawer) {
      const isOpen = drawer.style.transform === 'translateX(0px)' || drawer.classList.contains('open') || drawer.getBoundingClientRect().left >= 0;
      drawer.style.setProperty('display', 'block', 'important');
      drawer.style.setProperty('transform', isOpen ? 'translateX(-110%)' : 'translateX(0px)', 'important');
      return;
    }

    const oldBurger = Array.from(document.querySelectorAll('button, div')).find(el => el.id !== 'v224_menu_burger' && !el.closest('#v224_top_red_bar') && (el.textContent || '').trim() === '☰');
    if (oldBurger) oldBurger.click();
  };

  setInterval(() => {
    // 3. Прячем старую громоздкую прыгающую красную шапку, чтобы не двоилась
    Array.from(document.querySelectorAll('div')).forEach(d => {
      if (d.id === 'v224_top_red_bar' || d.closest('#v224_top_red_bar')) return;
      if (/класс\s*•/i.test((d.textContent || '').trim()) && d.clientHeight >= 44 && d.clientHeight <= 115) {
        d.style.setProperty('display', 'none', 'important');
      }
    });

    // 4. Создаём и обновляем нашу компактную зафиксированную красную шапку 44px
    let bar = document.getElementById('v224_top_red_bar');
    if (!bar && document.body) {
      bar = document.createElement('div');
      bar.id = 'v224_top_red_bar';
      bar.innerHTML = `
        <button type="button" id="v224_menu_burger" onclick="v224ToggleSideMenu()">☰</button>
        <div id="v224_hdr_title" style="font-size:13px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">3 класс • 📚 Школа • Главная</div>
      `;
      document.body.appendChild(bar);
    }

    const titleEl = document.getElementById('v224_hdr_title');
    if (titleEl) {
      const grs = window.v11GetGrades ? v11GetGrades() : Array.of(3);
      const gStr = grs.length > 1 ? `${grs.join(', ')} кл.` : `${grs} класс`;
      titleEl.textContent = `${gStr} • 📚 Школа • Главная`;
    }
  }, 200);
})();
