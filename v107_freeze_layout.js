(function(){
  if (window.__v107Freeze) return;
  window.__v107Freeze = true;

  // 1. Жёсткий CSS для плавающих кнопок и контейнеров, чтобы ни один таймер не мог их сдвинуть
  const st = document.createElement('style');
  st.textContent = `
    * {
      scroll-behavior: auto !important;
    }
    #kid_sync_pill {
      position: fixed !important;
      right: 10px !important;
      bottom: 14px !important;
      left: auto !important;
      top: auto !important;
      transform: none !important;
    }
    #kid_chat_fab {
      position: fixed !important;
      right: 10px !important;
      bottom: 104px !important;
      left: auto !important;
      top: auto !important;
      width: 110px !important;
      transform: none !important;
    }
    #v11_hub, #v100_subjects_grid {
      transform: none !important;
      transition: none !important;
      animation: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(st);

  // 2. Запрещаем повторные перестановки #v11_hub и #v100_subjects_grid после того, как они встали на место
  const origInsertBefore = Element.prototype.insertBefore;
  Element.prototype.insertBefore = function(newNode, refNode) {
    if (newNode && (newNode.id === 'v11_hub' || newNode.id === 'v100_subjects_grid')) {
      if (newNode.dataset && newNode.dataset.v107Locked === '1') {
        return newNode;
      }
      if (newNode.dataset) newNode.dataset.v107Locked = '1';
    }
    return origInsertBefore.call(this, newNode, refNode);
  };

  // 3. Держим заставку 1.1 сек, пока все стартовые скрипты полностью завершат работу
  setTimeout(() => {
    const splash = document.getElementById('v106_boot_splash');
    if (splash) {
      splash.style.opacity = '0';
      setTimeout(() => splash.remove(), 200);
    }
  }, 1100);
})();
