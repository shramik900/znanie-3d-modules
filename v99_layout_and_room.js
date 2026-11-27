(function(){
  if (window.__v99ChildLayout) return;
  window.__v99ChildLayout = true;

  // 1. Синхронизируем все ключи семейного кода ребёнка (kid_room <-> z3d_room <-> znanie_room)
  setInterval(() => {
    const rm = (localStorage.getItem('kid_room') || localStorage.getItem('z3d_room') || localStorage.getItem('znanie_room') || '').trim();
    if (rm && rm !== 'Нет кода') {
      if (localStorage.getItem('kid_room') !== rm) localStorage.setItem('kid_room', rm);
      if (localStorage.getItem('z3d_room') !== rm) localStorage.setItem('z3d_room', rm);
      if (localStorage.getItem('znanie_room') !== rm) localStorage.setItem('znanie_room', rm);
    }

    // 2. Ставим красную шапку строго первой сверху, затем плитки #v11_hub, затем список предметов #v22_subjects_list!
    const hub = document.getElementById('v11_hub');
    const redHdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /класс\s*•.*Главная/i.test((d.textContent || '').trim()) && d.clientHeight >= 45 && d.clientHeight <= 95);
    if (hub && redHdr && redHdr.parentElement) {
      if (redHdr.compareDocumentPosition(hub) & Node.DOCUMENT_POSITION_PRECEDING) {
        redHdr.parentElement.insertBefore(hub, redHdr.nextSibling);
      }
      hub.style.marginTop = '8px';
      hub.style.marginBottom = '8px';
    }

    // Если список предметов пустой или скрыт — принудительно отрисовываем его под плитками
    const subjBox = document.getElementById('v22_subjects_list');
    if (subjBox && subjBox.style.display === 'none') {
      subjBox.style.display = 'flex';
    }
  }, 240);
})();
