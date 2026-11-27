(function(){
  if (window.__v71ChildLoaded) return;
  window.__v71ChildLoaded = true;

  // 1. Записываем подробный лог действий ребёнка и отправляем в семейный канал для обоих родителей
  window.v71LogEvent = function(zone, title, detail) {
    const now = new Date();
    const tm = now.toTimeString().slice(0, 5);
    const logs = JSON.parse(localStorage.getItem('z3d_kid_logs') || '[]');
    logs.unshift({ ts: Date.now(), tm, zone, title, detail });
    if (logs.length > 60) logs.pop();
    localStorage.setItem('z3d_kid_logs', JSON.stringify(logs));
    try {
      if (window.sendCmd) {
        sendCmd('TELEMETRY:' + JSON.stringify({
          logs: logs.slice(0, 25),
          zones: JSON.parse(localStorage.getItem('z3d_zone_sec') || '{}'),
          grades: window.v11GetGrades ? v11GetGrades() : Array.of(6),
          olymp: localStorage.getItem('z3d_assigned_olymp_title') || '🏔️ Олимпиада «Эверест»'
        }));
      }
    } catch (_) {}
  };

  // 2. Считаем время пребывания ребёнка в каждом разделе (каждые 5 секунд)
  setInterval(() => {
    let zone = '🏠 Главный экран';
    const txt = document.body.innerText || '';
    const cm = document.getElementById('kid_chat_modal');
    const mod = document.getElementById('v11_modal_ov');
    if (cm && cm.style.display !== 'none') zone = '💬 Семейный чат';
    else if (Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /свернуть/i.test(b.textContent || ''))) zone = '✏️ Черновик';
    else if (mod && mod.style.display !== 'none') {
      const mt = mod.innerText || '';
      if (/Олимпиада|РОЦ РТ|ВсОШ|КФУ|Иннополис|Заинск/i.test(mt)) zone = '⛰️ Олимпиада';
      else if (/Обучающие карточки/i.test(mt)) zone = '🎮 Обучающие карточки 3D';
      else if (/Урок дня/i.test(mt)) zone = '📚 Урок дня (10 карт.)';
      else zone = '🏫 Школа и Портфель';
    } else if (Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''))) {
      zone = '📝 Решение билета';
    } else if (Array.from(document.querySelectorAll('input')).find(i => i.offsetParent && /номер билета/i.test(i.placeholder || ''))) {
      zone = '📋 Выбор билета';
    }

    const zMap = JSON.parse(localStorage.getItem('z3d_zone_sec') || '{}');
    zMap[zone] = (zMap[zone] || 0) + 5;
    localStorage.setItem('z3d_zone_sec', JSON.stringify(zMap));
    if ((zMap[zone] % 30) === 0) {
      window.v71LogEvent(zone, `Активность в разделе «${zone}»`, `Общее время в этом разделе: ${Math.round(zMap[zone]/60)} мин.`);
    }
  }, 5000);

  // 3. Приём команд от любого из родителей (назначение классов и олимпиады)
  const origAlert = window.alert;
  window.alert = function(msg) {
    const s = String(msg || '');
    if (/Верно|Ошибка|Неверно/i.test(s)) {
      window.v71LogEvent('📝 Проверка ответа', s.slice(0, 48), s);
    }
    return origAlert.apply(this, arguments);
  };

  // Перехватываем входящие сообщения с командами SET_GRADES / SET_OLYMP
  setInterval(() => {
    const rawMsgs = localStorage.getItem('z3d_chat_msgs') || '';
    const mGr = rawMsgs.match(/SET_GRADES:\[([0-9,\s]+)\]/g);
    if (mGr && mGr.length) {
      const last = mGr[mGr.length - 1];
      if (localStorage.getItem('z3d_last_p_gr') !== last) {
        localStorage.setItem('z3d_last_p_gr', last);
        const arr = JSON.parse(last.replace('SET_GRADES:', ''));
        if (Array.isArray(arr) && arr.length) {
          localStorage.setItem('z3d_multi_grades', JSON.stringify(arr));
          localStorage.setItem('znanie_grade', String(arr.at(0)));
          localStorage.setItem('z3d_parent_grade', String(arr.at(0)));
        }
      }
    }
    const mOl = rawMsgs.match(/SET_OLYMP:([a-z_]+)\|([^\n"<]+)/g);
    if (mOl && mOl.length) {
      const lastO = mOl[mOl.length - 1];
      if (localStorage.getItem('z3d_last_p_ol') !== lastO) {
        localStorage.setItem('z3d_last_p_ol', lastO);
        const parts = lastO.replace('SET_OLYMP:', '').split('|');
        localStorage.setItem('z3d_assigned_olymp_id', parts.at(0));
        localStorage.setItem('z3d_assigned_olymp_title', parts.at(1) || 'Олимпиада РТ');
      }
    }
  }, 800);

  // 4. Когда ребёнок заходит в Олимпиаду — ничего не выбирает, сразу запускается назначенная родителями олимпиада!
  window.v63OpenOlympList = function() {
    const olId = localStorage.getItem('z3d_assigned_olymp_id') || 'rocrt';
    const olTitle = localStorage.getItem('z3d_assigned_olymp_title') || '🏛️ Олимпиада РОЦ РТ (назначено родителями)';
    window.v71LogEvent('⛰️ Олимпиада', 'Запуск назначенной олимпиады', `Турнир: ${olTitle}`);
    if (olId === 'everest') {
      const evBtn = Array.from(document.querySelectorAll('button, div')).find(el => /Эверест/i.test((el.textContent || '').trim()) && el.id !== 'v62_rocrt_tile' && !el.closest('#v11_modal_ov'));
      if (evBtn) { evBtn.click(); return; }
    }
    if (window.v64RunUniqueOlympDeck) {
      window.v64RunUniqueOlympDeck(olTitle);
    } else if (window.v62OpenRocrtCards) {
      window.v62OpenRocrtCards();
    }
  };

  setInterval(() => {
    const tile = document.getElementById('v62_rocrt_tile');
    const olTitle = localStorage.getItem('z3d_assigned_olymp_title') || '🏛️ Олимпиада РОЦ РТ';
    if (tile) {
      const target = '⛰️ ' + olTitle.replace(/^[^\wА-Яа-я]+/, '') + ' (Старт ▶)';
      if (tile.textContent !== target) tile.textContent = target;
      tile.onclick = () => window.v63OpenOlympList();
    }
  }, 500);
})();
