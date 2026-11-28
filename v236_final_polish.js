(function(){
  if (window.__v237FinalPolish) return;
  window.__v237FinalPolish = true;

  // 1. Жёсткий перехват нажатия на "Билет №X" -> открываем большую светлую белую карточку v226
  document.addEventListener('click', function(ev) {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();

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

    const mTicket = txt.match(/^Билет\s*№\s*(\d+)/i);
    if (mTicket && typeof window.v15RunTicket === 'function') {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      const num = parseInt(mTicket, 10) || 1;
      const listModal = btn.closest('div[style*="position: fixed"], div[style*="position:fixed"]');
      if (listModal) listModal.style.display = 'none';
      window.v15RunTicket(window.__activeSubjectKey || 'math', window.__activeSubjectName || 'Математика', num);
    }
  }, true);

  setInterval(() => {
    const isParent = !!document.getElementById('v200_pult_card') || /Пульт 3D PRO|Подробный лог билетов/i.test((document.body ? document.body.innerText : '').slice(0, 350));

    if (!isParent) {
      // 2. У РЕБЁНКА: удаляем нижний дублирующий блок (с надписью "Выбери школьный предмет" внизу и красной кнопкой "Поиск...")
      Array.from(document.querySelectorAll('div, button')).forEach(el => {
        if (el.closest('#v11_drawer') || el.closest('#v226_white_ov')) return;
        const t = (el.textContent || '').trim();
        if (/^Выбери школьный предмет/i.test(t) && el.getBoundingClientRect().top > 450) {
          const wrap = el.parentElement;
          if (wrap && wrap !== document.body && wrap.clientHeight < 900) wrap.style.setProperty('display', 'none', 'important');
          else el.style.setProperty('display', 'none', 'important');
        }
        if (/Поиск\.\.\./i.test(t) && el.clientHeight < 65 && el.getBoundingClientRect().top > 400) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    } else {
      // 3. У РОДИТЕЛЯ: крепим панели Плиток, Онлайн/Оффлайн и Минут прямо в верхнюю часть вкладки "Эфир и Лог"
      const statusLine = Array.from(document.querySelectorAll('div, span')).find(el => el.offsetParent && /Был в сети|В сети|Пульт 3D PRO/i.test((el.textContent || '').trim()) && el.getBoundingClientRect().top > 30 && el.getBoundingClientRect().top < 160);
      if (statusLine && statusLine.parentElement && !document.getElementById('v237_parent_hub')) {
        const hub = document.createElement('div');
        hub.id = 'v237_parent_hub';
        hub.style.cssText = 'width:100%;box-sizing:border-box;padding:4px 10px;';
        statusLine.parentElement.insertAdjacentElement('afterend', hub);
      }
      const hub = document.getElementById('v237_parent_hub');
      if (hub) {
        ['v228_parent_tiles_box', 'v216_online_box', 'v205_parent_stats_box'].forEach(id => {
          const box = document.getElementById(id);
          if (box && box.parentElement !== hub) hub.appendChild(box);
        });
      }
    }
  }, 220);
})();
