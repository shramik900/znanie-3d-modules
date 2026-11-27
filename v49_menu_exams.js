(function(){
  if (window.__v51Loaded) return;
  window.__v51Loaded = true;

  function patchMenuV51() {
    const btns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent);
    const schoolBtn = btns.find(b => /Школьная программа/i.test(b.textContent || ''));
    const olympBtn = btns.find(b => /Олимпиада\s*\(РТ\)/i.test(b.textContent || ''));
    const exAll = btns.find(b => /Экзамен:\s*По всем/i.test(b.textContent || ''));
    const exSubj = btns.find(b => /Экзамен:\s*По предмету/i.test(b.textContent || ''));
    const blitz = btns.find(b => /Блиц-турнир/i.test(b.textContent || ''));

    // Если меню закрыто — прячем боковую кнопку ПОЕХАЛИ
    let sideGo = document.getElementById('v51_side_poehali');
    if (!olympBtn || !schoolBtn) {
      if (sideGo) sideGo.style.display = 'none';
      return;
    }

    // 1. Прячем старый заголовок "4. ЭКЗАМЕНЫ" и старую нижнюю кнопку запуска
    const oldGo = document.getElementById('v49_launch_exam_btn');
    if (oldGo) oldGo.remove();
    Array.from(document.querySelectorAll('div, span, b, p')).forEach(el => {
      if (el.offsetParent && el.children.length <= 1 && /^4\.\s*ЭКЗАМЕНЫ/i.test((el.textContent || '').trim())) {
        el.style.display = 'none';
      }
    });

    // 2. Переносим все 3 кнопки (Экзамен: По всем, Экзамен: По предмету, Блиц-турнир) строго сразу после "Олимпиада (РТ)"
    const host = olympBtn.parentElement;
    const toMove = [exAll, exSubj, blitz].filter(Boolean);
    let anchor = olympBtn;
    toMove.forEach(b => {
      if (host && anchor.nextElementSibling !== b) {
        host.insertBefore(b, anchor.nextSibling);
      }
      anchor = b;
    });

    // 3. Делаем все 5 программ/экзаменов объёмными (3D тень) и выбираемыми зелёным без закрытия меню
    const items = [
      { id: 'school', btn: schoolBtn, label: '📘 Школьная программа', baseBg: 'linear-gradient(135deg,#2563eb,#1d4ed8)', baseCol: '#ffffff', baseSh: '0 5px 0 #1e3a8a' },
      { id: 'olymp',  btn: olympBtn,  label: '⛰️ Олимпиада (РТ)',    baseBg: 'linear-gradient(135deg,#f97316,#ea580c)', baseCol: '#ffffff', baseSh: '0 5px 0 #9a3412' },
      { id: 'ex_all', btn: exAll,     label: '🌐 Экзамен: По всем',   baseBg: 'linear-gradient(135deg,#facc15,#eab308)', baseCol: '#1e293b', baseSh: '0 5px 0 #a16207' },
      { id: 'ex_subj',btn: exSubj,    label: '📘 Экзамен: По предмету',baseBg: 'linear-gradient(135deg,#facc15,#eab308)', baseCol: '#1e293b', baseSh: '0 5px 0 #a16207' },
      { id: 'blitz',  btn: blitz,     label: '⚡ Блиц-турнир (5 вопр.)',baseBg: 'linear-gradient(135deg,#facc15,#eab308)', baseCol: '#1e293b', baseSh: '0 5px 0 #a16207' }
    ].filter(x => !!x.btn);

    const activeId = localStorage.getItem('z3d_menu_exam_mode') || 'school';

    items.forEach(it => {
      const on = (activeId === it.id);
      it.btn.style.background = on ? 'linear-gradient(135deg,#10b981,#059669)' : it.baseBg;
      it.btn.style.color = on ? '#ffffff' : it.baseCol;
      it.btn.style.boxShadow = on ? '0 5px 0 #065f46, 0 8px 16px rgba(16,185,129,0.4)' : it.baseSh;
      it.btn.style.border = on ? '2px solid #34d399' : 'none';
      it.btn.style.fontWeight = '900';

      const txt = it.label + (on ? ' ✓' : '');
      if (it.btn.firstChild && it.btn.firstChild.nodeType === 3) it.btn.firstChild.textContent = txt;
      else if (it.btn.children.length === 0) it.btn.textContent = txt;

      if (!it.btn.dataset.v51Hook) {
        it.btn.dataset.v51Hook = '1';
        it.btn.addEventListener('click', ev => {
          if (it.btn.dataset.v51Launch === '1') {
            it.btn.dataset.v51Launch = '0';
            return;
          }
          ev.stopImmediatePropagation();
          ev.preventDefault();
          localStorage.setItem('z3d_menu_exam_mode', it.id);
          patchMenuV51();
        }, true);
      }
    });

    // 4. Выводим большую зелёную 3D-кнопку "🚀 ПОЕХАЛИ!" на пустом месте рядом с меню (по центру справа)
    if (!sideGo) {
      sideGo = document.createElement('button');
      sideGo.id = 'v51_side_poehali';
      sideGo.style.cssText = 'position:fixed;right:8px;top:50%;transform:translateY(-50%);z-index:9999999;width:82px;height:126px;border-radius:22px;border:2px solid #6ee7b7;background:linear-gradient(180deg,#10b981,#047857);color:#fff;font-weight:900;font-size:12px;line-height:1.25;box-shadow:0 6px 0 #064e3b, 0 10px 25px rgba(16,185,129,0.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:6px;text-align:center;cursor:pointer;';
      document.body.appendChild(sideGo);
    }
    sideGo.style.display = 'flex';
    sideGo.innerHTML = '<span style="font-size:28px;">🚀</span><span>ПОЕХАЛИ!</span>';
    sideGo.onclick = () => {
      const selId = localStorage.getItem('z3d_menu_exam_mode') || 'school';
      const found = items.find(x => x.id === selId) || items.at(0);
      if (found && found.btn) {
        found.btn.dataset.v51Launch = '1';
        found.btn.click();
      }
    };
  }

  setInterval(patchMenuV51, 250);
})();
