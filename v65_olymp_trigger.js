(function(){
  if (window.__v65Loaded) return;
  window.__v65Loaded = true;

  setInterval(() => {
    // 1. Привязываем запуск списка олимпиад v63OpenOlympList() при нажатии на "🚀 ПОЕХАЛИ!", если активна "Олимпиада (РТ)"
    const poehali = document.getElementById('v51_side_poehali');
    if (poehali && !poehali.dataset.v65Hook) {
      poehali.dataset.v65Hook = '1';
      poehali.addEventListener('click', ev => {
        const mode = localStorage.getItem('z3d_menu_exam_mode') || 'school';
        if (mode === 'olymp') {
          ev.stopImmediatePropagation();
          ev.preventDefault();
          // Закрываем боковое меню перед открытием списка олимпиад
          const closeMenu = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && b.getBoundingClientRect().left > 200 && b.getBoundingClientRect().left < 310 && b.getBoundingClientRect().top < 90);
          if (closeMenu) closeMenu.click();
          if (window.v63OpenOlympList) v63OpenOlympList();
        }
      }, true);
    }

    // 2. Также добавляем под кнопкой "Олимпиада (РТ)" компактную кнопку "📋 Выбрать олимпиаду (Эверест, РТ, Заинск...)"
    const olympBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Олимпиада\s*\(РТ\)/i.test(b.textContent || ''));
    if (olympBtn && !document.getElementById('v65_pick_olymp_sub')) {
      const subBtn = document.createElement('button');
      subBtn.id = 'v65_pick_olymp_sub';
      subBtn.style.cssText = 'width:100%;padding:9px 12px;margin:-2px 0 4px;border-radius:12px;border:1px dashed #fbbf24;background:rgba(245,158,11,0.18);color:#fde68a;font-weight:800;font-size:12px;text-align:center;cursor:pointer;';
      subBtn.textContent = '📋 Открыть список всех 10 олимпиад ›';
      subBtn.onclick = ev => {
        ev.stopPropagation();
        const closeMenu = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && b.getBoundingClientRect().left > 200 && b.getBoundingClientRect().left < 310 && b.getBoundingClientRect().top < 90);
        if (closeMenu) closeMenu.click();
        if (window.v63OpenOlympList) v63OpenOlympList();
      };
      olympBtn.parentElement.insertBefore(subBtn, olympBtn.nextSibling);
    }
  }, 250);
})();
