(function(){
  if (window.__v236FinalPolish) return;
  window.__v236FinalPolish = true;

  // 1. Жёсткий перехват нажатия на "Билет №X" и "Открыть" ДО v102, чтобы открывалась ТОЛЬКО светлая белая карточка v226!
  document.addEventListener('click', function(ev) {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();

    // Запоминаем выбранный предмет при клике на карточку предмета
    const subjMap = [
      ['Математика','math'],['Русский язык','rus'],['Литература','lit'],['Окружающий мир','env'],
      ['Английский язык','eng'],['Татарский язык','tat'],['Физика','phys'],['Химия','chem'],
      ['Биология','bio'],['История','hist'],['География','geo'],['Обществознание','soc'],
      ['Информатика','info'],['ОБЗР','obzr'],['ИЗО и Музыка','art'],['Технология','tech']
    ];
    const hitSubj = subjMap.find(([label]) => txt.includes(label));
    if (hitSubj) {
      window.__activeSubjectKey = hitSubj;
      window.__activeSubjectName = hitSubj;
    }

    // Если нажали на "Билет №..." — открываем большую светлую белую карточку v226 и блокируем старый тёмный v102!
    const mTicket = txt.match(/^Билет\s*№\s*(\d+)/i);
    if (mTicket && typeof window.v15RunTicket === 'function') {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      const num = parseInt(mTicket, 10) || 1;
      const sKey = window.__activeSubjectKey || 'math';
      const sName = window.__activeSubjectName || 'Математика';
      // Закрываем окно списка билетов
      const listModal = btn.closest('div[style*="position: fixed"], div[style*="position:fixed"]');
      if (listModal) listModal.style.display = 'none';
      window.v15RunTicket(sKey, sName, num);
    }
  }, true);

  // 2. Убираем нижний дублирующий блок "Выбери школьный предмет" и кнопку "Поиск..." на главном экране ребёнка
  setInterval(() => {
    const isParent = !!document.getElementById('v200_pult_card') || /Пульт 3D PRO|Подробный лог билетов/i.test((document.body ? document.body.innerText : '').slice(0, 350));

    if (!isParent) {
      Array.from(document.querySelectorAll('div, button')).forEach(el => {
        if (el.closest('#v11_drawer') || el.closest('#v226_white_ov')) return;
        const t = (el.textContent || '').trim();
        if (/^Выбери школьный предмет\s*\(в каждом/i.test(t) && el.getBoundingClientRect().top > 450) {
          el.style.setProperty('display', 'none', 'important');
        }
        if (/^🔍?\s*Поиск\.\.\.$/i.test(t) && el.getBoundingClientRect().top > 400) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    } else {
      // 3. У РОДИТЕЛЯ: гарантированно крепим панели Плиток, Онлайн/Оффлайн и Минут прямо над "Подробный лог билетов"
      const logHeader = Array.from(document.querySelectorAll('div, b, span, h3')).find(el => el.offsetParent && /Подробный лог билетов/i.test((el.textContent || '').trim()));
      if (logHeader && logHeader.parentElement && !document.getElementById('v236_parent_hub')) {
        const hub = document.createElement('div');
        hub.id = 'v236_parent_hub';
        hub.style.cssText = 'width:100%;box-sizing:border-box;margin-bottom:10px;';
        logHeader.parentElement.insertBefore(hub, logHeader);

        // Переносим панели Плиток, Онлайн/Оффлайн и Минут внутрь этого хаба
        ['v228_parent_tiles_box', 'v216_online_box', 'v205_parent_stats_box'].forEach(id => {
          const box = document.getElementById(id);
          if (box) hub.appendChild(box);
        });
      }
      const hub = document.getElementById('v236_parent_hub');
      if (hub) {
        ['v228_parent_tiles_box', 'v216_online_box', 'v205_parent_stats_box'].forEach(id => {
          const box = document.getElementById(id);
          if (box && box.parentElement !== hub) hub.appendChild(box);
        });
      }
    }
  }, 250);
})();
