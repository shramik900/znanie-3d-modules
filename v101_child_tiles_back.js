(function(){
  if (window.__v101ChildTiles) return;
  window.__v101ChildTiles = true;

  setInterval(() => {
    const hub = document.getElementById('v11_hub');
    const grid = document.getElementById('v100_subjects_grid');
    if (!hub || !grid || !grid.parentElement) return;

    const inTicket = !!Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    if (inTicket) {
      hub.style.display = 'none';
      return;
    }

    // Ставим блок плиток #v11_hub строго ПЕРЕД списком предметов #v100_subjects_grid, чтобы оба были видны!
    if (hub.parentElement !== grid.parentElement || hub.nextElementSibling !== grid) {
      grid.parentElement.insertBefore(hub, grid);
      hub.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px 12px 4px;box-sizing:border-box;width:100%;';
    }
    if (hub.style.display === 'none') {
      hub.style.display = 'grid';
    }
  }, 260);
})();
