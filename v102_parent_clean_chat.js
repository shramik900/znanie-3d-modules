(function(){
  if (window.__v102ParentCleanChat) return;
  window.__v102ParentCleanChat = true;

  // Жёстко прячем #v71_parent_hub на вкладках "Эфир и Лог" и "Мессенджер", оставляя его ТОЛЬКО внутри вкладки "🎛️ Пульт"!
  setInterval(() => {
    const hub = document.getElementById('v71_parent_hub');
    if (!hub) return;

    // Убираем лишние дубли внутри #v71_parent_hub (оставляем только Общее время и Подробный лог действий)
    Array.from(hub.children).forEach(ch => {
      const t = (ch.textContent || '').trim();
      if (/Управление обучением|Выберите классы|Назначить классы|Выберите Олимпиаду|Назначить выбранную|Блокнот ошибок/i.test(t) || ch.tagName === 'SELECT' || ch.tagName === 'BUTTON' || ch.id === 'v73_parent_notes_card') {
        ch.style.display = 'none';
      }
    });

    const pultCard = document.getElementById('v95_full_pult_card');
    if (pultCard && pultCard.parentElement && hub.parentElement !== pultCard.parentElement) {
      pultCard.parentElement.insertBefore(hub, pultCard.nextSibling);
    }

    // Показываем #v71_parent_hub ТОЛЬКО когда виден #v95_full_pult_card (то есть строго на вкладке "Пульт")
    const isPultOpen = !!(pultCard && pultCard.offsetParent);
    hub.style.display = isPultOpen ? 'block' : 'none';
  }, 180);
})();
