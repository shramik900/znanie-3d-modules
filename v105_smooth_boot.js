(function(){
  if (window.__v105SmoothBoot) return;
  window.__v105SmoothBoot = true;

  // 1. Мгновенно убираем белую вспышку при старте и скрываем старый пустой экран до отрисовки
  const bootStyle = document.createElement('style');
  bootStyle.id = 'v105_boot_css';
  bootStyle.textContent = `
    html, body {
      background: #090d16 !important;
      color: #ffffff !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    /* Заранее резервируем точную высоту под 7 верхних плиток, чтобы список предметов не прыгал вниз */
    #v11_hub {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 8px !important;
      padding: 8px 12px 4px !important;
      min-height: 192px !important;
      box-sizing: border-box !important;
      width: 100% !important;
    }
    /* Прячем старую текстовую заглушку, чтобы не мелькала на 00:02 */
    p, h1, h2, h3 {
      transition: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(bootStyle);

  // 2. Единоразово фиксируем состав и порядок всех 7 плиток без повторных перерисовок
  const lockHubTimer = setInterval(() => {
    const hub = document.getElementById('v11_hub');
    if (!hub) return;
    if (hub.children.length >= 7) {
      clearInterval(lockHubTimer);
      Array.from(hub.children).forEach(tile => {
        tile.style.transition = 'none';
        tile.style.animation = 'none';
      });
    }
  }, 120);
})();
