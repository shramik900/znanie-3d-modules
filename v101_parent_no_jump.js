(function(){
  if (window.__v101ParentNoJump) return;
  window.__v101ParentNoJump = true;

  // Переопределяем старые конфликтующие интервалы, чтобы ничего не прыгало
  window.__v90Loaded = true;
  window.__v93ParentTabs = true;
  window.__v99ParentEfir = true;
  window.__v100ParentMove = true;

  let curTab = 'efir';

  function syncParentView() {
    const hub = document.getElementById('v71_parent_hub');
    const giftsCard = Array.from(document.querySelectorAll('div')).find(d => /Подарки и сюрпризы/i.test(d.textContent || '') && d.clientHeight > 100 && d.clientHeight < 380);

    if (hub && giftsCard && giftsCard.parentElement) {
      if (hub.parentElement !== giftsCard.parentElement) {
        giftsCard.parentElement.insertBefore(hub, giftsCard);
        hub.style.margin = '0 0 12px 0';
      }
      const oldNote = document.getElementById('v73_parent_notes_card');
      if (oldNote) oldNote.style.display = 'none';
      hub.style.display = (curTab === 'pult') ? 'block' : 'none';
    }
  }

  // Отслеживаем клик по нижним вкладкам ("Эфир и Лог", "Мессенджер", "Пульт") без циклического мерцания
  document.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const t = (btn.textContent || '').trim();
    if (/Эфир и Лог/i.test(t)) { curTab = 'efir'; setTimeout(syncParentView, 40); }
    else if (/Мессенджер/i.test(t)) { curTab = 'chat'; setTimeout(syncParentView, 40); }
    else if (/Пульт/i.test(t)) { curTab = 'pult'; setTimeout(syncParentView, 40); }
  }, true);

  setInterval(syncParentView, 600);
})();
