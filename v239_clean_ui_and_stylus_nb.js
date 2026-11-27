(function(){
  if (window.__v239Clean) return;
  window.__v239Clean = true;

  // 1. Жёсткий CSS: убираем лишние оверлеи, успокаиваем кнопку ПОЕХАЛИ, чистим столбик значков
  const css = document.createElement('style');
  css.textContent = `
    #v236_col_icons {
      position: fixed !important;
      top: 38px !important;
      right: 6px !important;
      z-index: 999990 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 6px !important;
      pointer-events: none !important;
    }
    .v236_col_btn {
      width: 34px !important;
      height: 34px !important;
      border-radius: 11px !important;
      border: 1.5px solid rgba(255,255,255,0.5) !important;
      background: linear-gradient(145deg, #1e293b, #0f172a) !important;
      box-shadow: 0 4px 12px rgba(0,0,0,0.55) !important;
      color: #fff !important;
      font-size: 16px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 !important;
      pointer-events: auto !important;
      cursor: pointer !important;
    }
    /* Успокаиваем кнопку ПОЕХАЛИ: обычный размер, без самонажатий и прыжков */
    .v239_calm_go {
      transform: none !important;
      animation: none !important;
      transition: transform 0.15s ease !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

  // 2. Переопределяем открытие 3 значков: 🟢 (шлюз/код), 💬 (чат), 📒 (полноценный блокнот с ручкой и рисованием)
  window.v239OpenIcon = function(key) {
    // Закрываем боковое меню, если открыто
    const drawer = Array.from(document.querySelectorAll('div')).find(d => /Меню\s*•\s*Знание 3D/i.test(d.textContent || '') && d.clientWidth > 140 && d.clientWidth < 380);
    if (drawer) drawer.style.setProperty('transform', 'translateX(-110%)', 'important');

    if (key === 'gw') {
      if (window.v238OpenIconDirect) window.v238OpenIconDirect('gw');
    } else if (key === 'chat') {
      if (typeof window.v209OpenFamilyChat === 'function') {
        window.v209OpenFamilyChat();
        const chOv = document.getElementById('v209_chat_ov');
        if (chOv) chOv.style.setProperty('z-index', '99999999', 'important');
      }
    } else if (key === 'nb') {
      // Открываем многофункциональный блокнот с ручкой/стилусом (v80OpenNotebook), а не примитивную текстовую коробку!
      if (typeof window.v80OpenNotebook === 'function') { window.v80OpenNotebook(); return; }
      if (typeof window.v200OpenChildNotebook === 'function') { window.v200OpenChildNotebook(); return; }
      if (typeof window.v229OpenSmartDraft === 'function') { window.v229OpenSmartDraft(); return; }
    }
  };

  setInterval(() => {
    // 1. Находим реальный контейнер бокового меню ("Меню • Знание 3D") и уменьшаем его в 2 раза с красивым градиентом и тенями
    const drawer = Array.from(document.querySelectorAll('div')).find(d => /Меню\s*•\s*Знание 3D/i.test(d.textContent || '') && d.clientWidth > 140 && d.clientWidth < 390);
    if (drawer) {
      drawer.style.setProperty('width', '175px', 'important');
      drawer.style.setProperty('max-width', '50vw', 'important');
      drawer.style.setProperty('background', 'linear-gradient(180deg, #1e293b 0%, #090d16 100%)', 'important');
      drawer.style.setProperty('border-right', '2px solid #38bdf8', 'important');
      drawer.style.setProperty('box-shadow', '10px 0 30px rgba(0, 0, 0, 0.8)', 'important');
      drawer.style.setProperty('padding', '6px', 'important');

      Array.from(drawer.querySelectorAll('button')).forEach(btn => {
        btn.style.setProperty('padding', '4px 6px', 'important');
        btn.style.setProperty('min-height', '24px', 'important');
        btn.style.setProperty('font-size', '10px', 'important');
        btn.style.setProperty('border-radius', '8px', 'important');
        btn.style.setProperty('box-shadow', '0 2px 6px rgba(0,0,0,0.4)', 'important');
        btn.style.setProperty('margin-bottom', '2px', 'important');
      });
    }

    // 2. Убираем самонажатие и пульсацию с кнопки "🚀 ПОЕХАЛИ!", оставляя её спокойной и обычного размера
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (/ПОЕХАЛИ!/i.test((el.textContent || '').trim()) && el.clientHeight > 45 && el.clientWidth < 135) {
        el.classList.add('v239_calm_go');
      }
    });

    // 3. Обновляем столбик значков справа: убираем Эверест ⛰️, оставляем ровно 3 кликабельных значка (🟢, 💬, 📒)
    const col = document.getElementById('v236_col_icons');
    if (col && col.dataset.v239Ready !== '1') {
      col.dataset.v239Ready = '1';
      col.innerHTML = '';
      [
        { k: 'gw',   ico: '🟢' },
        { k: 'chat', ico: '💬' },
        { k: 'nb',   ico: '📒' }
      ].forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v236_col_btn';
        b.textContent = it.ico;
        b.onclick = ev => { ev.stopImmediatePropagation(); ev.preventDefault(); window.v239OpenIcon(it.k); };
        col.appendChild(b);
      });
    }

    // 4. Аудит слоёв: снимаем блокировку касаний с любых невидимых прозрачных оверлеев
    Array.from(document.querySelectorAll('div')).forEach(d => {
      if (d.id === 'v236_col_icons' || d.id === 'v224_top_red_bar') return;
      const st = window.getComputedStyle(d);
      if (st.position === 'fixed' && (st.display === 'none' || st.opacity === '0' || st.visibility === 'hidden')) {
        d.style.pointerEvents = 'none';
      }
    });
  }, 220);
})();
(function(){
  const scrollDrawerCss = document.createElement('style');
  scrollDrawerCss.textContent = `
    #v11_drawer {
      overflow-y: auto !important;
      overflow-x: hidden !important;
      -webkit-overflow-scrolling: touch !important;
      touch-action: pan-y !important;
      max-height: 100vh !important;
      height: 100vh !important;
      padding-bottom: 70px !important;
      box-sizing: border-box !important;
    }
  `;
  (document.head || document.documentElement).appendChild(scrollDrawerCss);

  setInterval(() => {
    const drawer = Array.from(document.querySelectorAll('div')).find(d => /Меню\s*•\s*Знание 3D/i.test(d.textContent || '') && d.clientWidth > 140 && d.clientWidth < 390);
    if (drawer) {
      drawer.style.setProperty('overflow-y', 'auto', 'important');
      drawer.style.setProperty('overflow-x', 'hidden', 'important');
      drawer.style.setProperty('-webkit-overflow-scrolling', 'touch', 'important');
      drawer.style.setProperty('touch-action', 'pan-y', 'important');
      drawer.style.setProperty('height', '100vh', 'important');
      drawer.style.setProperty('max-height', '100vh', 'important');
      drawer.style.setProperty('padding-bottom', '70px', 'important');
    }
  }, 220);
})();
