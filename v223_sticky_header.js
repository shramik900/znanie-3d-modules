(function(){
  if (window.__v223StickyHdr) return;
  window.__v223StickyHdr = true;

  // 1. Отменяем скрытие красной шапки из v222
  const st = document.createElement('style');
  st.textContent = `
    .v222_dup_hdr { display: flex !important; }
  `;
  (document.head || document.documentElement).appendChild(st);

  // 2. Всегда держим красную верхнюю шапку с кнопкой меню ☰ видимой на самом верху при входе и выходе из билета
  setInterval(() => {
    const allDivs = Array.from(document.querySelectorAll('div'));
    const redHdr = allDivs.find(d => {
      const txt = (d.textContent || '').trim();
      return /класс\s*•/i.test(txt) && d.clientHeight >= 42 && d.clientHeight <= 110;
    });

    if (redHdr) {
      redHdr.classList.remove('v222_dup_hdr');
      redHdr.style.setProperty('display', 'flex', 'important');
      redHdr.style.setProperty('visibility', 'visible', 'important');
      redHdr.style.setProperty('opacity', '1', 'important');

      // Если шапка оказалась ниже плашки профиля — ставим её самой первой сверху
      const profileBar = allDivs.find(d => d.offsetParent && /\(\d{1,2}\s*кл\.\)/.test(d.textContent || '') && d.clientHeight < 90);
      if (profileBar && profileBar.parentElement && (profileBar.compareDocumentPosition(redHdr) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        profileBar.parentElement.insertBefore(redHdr, profileBar);
      }
    }
  }, 200);
})();
