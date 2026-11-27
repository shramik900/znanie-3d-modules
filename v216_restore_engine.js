(function(){
  if (window.__v216Restored) return;
  window.__v216Restored = true;

  // Возвращаем чистый заголовок в красной шапке, не трогая движок заданий, черновик, 50/50 и озвучку
  setInterval(() => {
    const topHdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && d.getBoundingClientRect().top < 40 && d.clientHeight >= 44 && d.clientHeight <= 95 && /Шпаргалка по предметам/i.test(d.textContent || ''));
    if (topHdr) {
      const grs = window.v11GetGrades ? v11GetGrades() : Array.of(3);
      const gText = grs.length > 1 ? `${grs.join(', ')} кл.` : `${grs} класс`;
      Array.from(topHdr.querySelectorAll('span, div, b')).forEach(el => {
        if (el.children.length === 0 && /Шпаргалка по предметам/i.test(el.textContent || '')) {
          el.textContent = `${gText} • Школа • Главная`;
        }
      });
    }
  }, 300);
})();
