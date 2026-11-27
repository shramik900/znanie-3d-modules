(function(){
  if (window.__v80Loaded) return;
  window.__v80Loaded = true;

  setInterval(() => {
    // 1. Ищем любой элемент в правом верхнем углу (x > ширина - 80, y < 100) с текстом или символом шестерёнки ⚙️ и превращаем его в кнопку Блокнота 📒
    Array.from(document.querySelectorAll('button, div, span')).forEach(el => {
      if (!el.offsetParent || el.closest('#v11_modal_ov')) return;
      const r = el.getBoundingClientRect();
      const t = (el.textContent || '').trim();
      if (r.top >= 15 && r.top <= 95 && r.right >= window.innerWidth - 75 && r.width >= 26 && r.width <= 70 && r.height >= 26 && r.height <= 70) {
        if (t === '⚙️' || t === '⚙' || (el.children.length === 0 && t === '')) {
          const target = (el.parentElement && el.parentElement.getBoundingClientRect().width <= 72) ? el.parentElement : el;
          if (target.textContent.trim() !== '📒') {
            target.innerHTML = '📒';
            target.style.fontSize = '22px';
            target.style.display = 'flex';
            target.style.alignItems = 'center';
            target.style.justifyContent = 'center';
            target.style.cursor = 'pointer';
          }
          if (!target.dataset.v80Bound) {
            target.dataset.v80Bound = '1';
            target.addEventListener('click', ev => {
              ev.stopImmediatePropagation();
              ev.preventDefault();
              if (window.v73OpenNotebook) v73OpenNotebook();
            }, true);
          }
        }
      }
    });
  }, 200);
})();
