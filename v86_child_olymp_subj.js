(function(){
  if (window.__v86ChildOlympSubj) return;
  window.__v86ChildOlympSubj = true;

  // Приём команды с олимпиадой и выбранным предметом от родителей
  setInterval(() => {
    const rawMsgs = localStorage.getItem('z3d_chat_msgs') || '';
    const mOl = rawMsgs.match(/SET_OLYMP:([^\n"<]+)/g);
    if (mOl && mOl.length) {
      const lastO = mOl[mOl.length - 1];
      if (localStorage.getItem('z3d_v86_last_ol') !== lastO) {
        localStorage.setItem('z3d_v86_last_ol', lastO);
        const parts = lastO.replace('SET_OLYMP:', '').split('|');
        if (parts.at(0)) localStorage.setItem('z3d_assigned_olymp_id', parts.at(0));
        if (parts.at(1)) localStorage.setItem('z3d_assigned_olymp_title', parts.at(1));
        if (parts.at(2)) localStorage.setItem('z3d_assigned_olymp_subj_key', parts.at(2));
        if (parts.at(3)) localStorage.setItem('z3d_assigned_olymp_subj_name', parts.at(3));
      }
    }
  }, 700);

  // Когда ребёнок запускает Олимпиаду — сразу открывается назначенный родителями предмет!
  window.v63OpenOlympList = function() {
    const olTitle = localStorage.getItem('z3d_assigned_olymp_title') || '🏔️ Олимпиада «Эверест»';
    const subKey = localStorage.getItem('z3d_assigned_olymp_subj_key') || 'all';
    const subName = localStorage.getItem('z3d_assigned_olymp_subj_name') || 'Все предметы';
    if (window.v71LogEvent) v71LogEvent('⛰️ Олимпиада', `Старт: ${olTitle}`, `Предмет: ${subName}`);

    if (subKey && subKey !== 'all' && window.v15RunTicket) {
      v15RunTicket(subKey, `${olTitle} • ${subName}`, 1);
    } else if (window.v64RunUniqueOlympDeck) {
      v64RunUniqueOlympDeck(`${olTitle} • ${subName}`);
    }
  };
})();
