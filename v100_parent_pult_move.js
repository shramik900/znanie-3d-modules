(function(){
  if (window.__v100ParentMove) return;
  window.__v100ParentMove = true;

  // Переносим весь блок #v71_parent_hub (классы, общее время и подробный лог действий) на вкладку "🎛️ Пульт", оставляя "📊 Эфир и Лог" полностью чистым!
  setInterval(() => {
    const hub = document.getElementById('v71_parent_hub');
    if (!hub) return;

    // Возвращаем видимость всех дочерних элементов внутри #v71_parent_hub (кроме старой карточки блокнота)
    Array.from(hub.children).forEach(ch => {
      if (ch.id === 'v73_parent_notes_card') ch.style.display = 'none';
      else ch.style.display = '';
    });

    // Перемещаем #v71_parent_hub внутрь контейнера вкладки "🎛️ Пульт" (перед карточкой "Подарки и сюрпризы")
    const giftsCard = Array.from(document.querySelectorAll('div')).find(d => /Подарки и сюрпризы/i.test(d.textContent || '') && d.clientHeight > 100 && d.clientHeight < 380);
    if (giftsCard && giftsCard.parentElement && hub.parentElement !== giftsCard.parentElement) {
      giftsCard.parentElement.insertBefore(hub, giftsCard);
      hub.style.margin = '0 0 12px 0';
    }

    // Скрываем #v71_parent_hub, если мы не на вкладке "Пульт"
    const pultActive = !!Array.from(document.querySelectorAll('div, b')).find(el => el.offsetParent && /Подарки и сюрпризы|Режим и сигналы/i.test(el.textContent || '') && el.getBoundingClientRect().height < 90);
    hub.style.display = pultActive ? 'block' : 'none';
  }, 250);
})();
