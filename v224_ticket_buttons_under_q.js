(function(){
  if (window.__v224TicketOrder) return;
  window.__v224TicketOrder = true;

  setInterval(() => {
    const modal = document.getElementById('v11_modal_ov');
    if (!modal || modal.style.display === 'none') return;

    const exitBtn = Array.from(modal.querySelectorAll('button')).find(b => b.offsetParent && /Выйти/i.test((b.textContent || '').trim()));
    if (!exitBtn) return;

    // 1. Убираем фиолетовый баннер "Учебное 3D-задание" и аналогичные баннеры над вопросом
    Array.from(modal.querySelectorAll('div')).forEach(d => {
      if (d.offsetParent && /Учебное 3D-задание|3D Кубики грамоты|3D-тренажёр/i.test((d.textContent || '').trim()) && d.clientHeight > 36 && d.clientHeight < 140) {
        d.style.setProperty('display', 'none', 'important');
      }
    });

    // 2. Находим текст вопроса и 3 кнопки (Прослушать, Черновик, 50/50)
    const qDiv = Array.from(modal.querySelectorAll('div')).find(d => d.offsetParent && d.children.length === 0 && (d.textContent || '').trim().length > 14 && !/Билет №|сек|Внимательно|50\/50|Черновик|Прослушать|Выйти/i.test(d.textContent || ''));
    const listenBtn = Array.from(modal.querySelectorAll('button')).find(b => b.offsetParent && /Прослушать задание/i.test(b.textContent || ''));
    const draftBtn = Array.from(modal.querySelectorAll('button')).find(b => b.offsetParent && /Черновик/i.test(b.textContent || ''));
    const halfBtn = Array.from(modal.querySelectorAll('button')).find(b => b.offsetParent && /50\s*\/\s*50/i.test(b.textContent || ''));

    // 3. Переносим "Прослушать задание", "Черновик" и "50/50" строго ПОД текст вопроса (перед 4 вариантами ответа)
    if (qDiv && qDiv.parentElement && (listenBtn || draftBtn || halfBtn)) {
      let bar = document.getElementById('v224_under_q_btns');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'v224_under_q_btns';
        bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;width:100%;margin:8px 0 10px;';
      }
      if (qDiv.nextElementSibling !== bar) {
        qDiv.insertAdjacentElement('afterend', bar);
      }
      [listenBtn, draftBtn, halfBtn].forEach(btn => {
        if (btn && btn.parentElement !== bar) {
          btn.style.margin = '0';
          btn.style.flex = '1 1 auto';
          btn.style.fontSize = '12px';
          btn.style.padding = '8px 8px';
          bar.appendChild(btn);
        }
      });
    }
  }, 200);
})();
