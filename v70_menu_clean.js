(function(){
  if (window.__v70Loaded) return;
  window.__v70Loaded = true;

  // 1. Отключаем тёмное дублирующее меню v38_side_drawer — открываем всегда родное светлое меню ("Меню • Знание 3D")
  window.v38OpenSideMenu = function() {
    const burger = Array.from(document.querySelectorAll('button')).find(b => {
      if (!b.offsetParent) return false;
      const r = b.getBoundingClientRect();
      return r.top < 90 && r.left < 75 && r.width >= 32;
    });
    if (burger) {
      burger.dataset.v70Bypass = '1';
      burger.click();
    }
  };

  setInterval(() => {
    const sd = document.getElementById('v38_side_drawer');
    if (sd) sd.remove();

    // Убираем перехватчик v39MenuHook с жёлтой кнопки меню в левом верхнем углу
    Array.from(document.querySelectorAll('div, button, span')).forEach(el => {
      if (el.dataset && el.dataset.v39MenuHook === '1') {
        const clone = el.cloneNode(true);
        el.parentNode.replaceChild(clone, el);
      }
    });

    // 2. Красим ВСЕ 5 кнопок раздела "2. ПРОГРАММЫ ОБУЧЕНИЯ" в жёлтый цвет (включая 1-й пункт "Школьная программа"!), а выбранный — в зелёный ✓
    const btns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent);
    const activeId = localStorage.getItem('z3d_menu_exam_mode') || 'school';
    const progList = [
      { id: 'school', re: /Школьная программа/i },
      { id: 'olymp',  re: /Олимпиада\s*\(РТ\)/i },
      { id: 'ex_all', re: /Экзамен:\s*По всем/i },
      { id: 'ex_subj',re: /Экзамен:\s*По предмету/i },
      { id: 'blitz',  re: /Блиц-турнир/i }
    ];

    progList.forEach(p => {
      const b = btns.find(x => p.re.test(x.textContent || ''));
      if (!b) return;
      const on = (activeId === p.id);
      b.style.setProperty('background', on ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#facc15,#eab308)', 'important');
      b.style.setProperty('color', on ? '#ffffff' : '#1e293b', 'important');
      b.style.setProperty('box-shadow', on ? '0 5px 0 #065f46' : '0 5px 0 #a16207', 'important');
      b.style.setProperty('border', on ? '2px solid #34d399' : '1px solid #ca8a04', 'important');
    });

    // 3. При нажатии на "🚀 ПОЕХАЛИ!", если выбрана "Олимпиада (РТ)" — закрываем боковое меню и открываем полный список олимпиад с уроками!
    const poehali = document.getElementById('v51_side_poehali');
    if (poehali && !poehali.dataset.v70GoHook) {
      poehali.dataset.v70GoHook = '1';
      poehali.addEventListener('click', ev => {
        const mode = localStorage.getItem('z3d_menu_exam_mode') || 'school';
        if (mode === 'olymp') {
          ev.stopImmediatePropagation();
          ev.preventDefault();
          poehali.style.display = 'none';
          const closeX = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && b.getBoundingClientRect().left > 190 && b.getBoundingClientRect().left < 320 && b.getBoundingClientRect().top < 100);
          if (closeX) closeX.click();
          setTimeout(() => { if (window.v63OpenOlympList) v63OpenOlympList(); }, 80);
        }
      }, true);
    }
  }, 220);
})();
