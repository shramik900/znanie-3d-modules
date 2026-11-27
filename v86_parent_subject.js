(function(){
  if (window.__v86ParentSubj) return;
  window.__v86ParentSubj = true;

  const OLYMP_SUBJS = [
    { k:'all',  n:'🌐 Все предметы (микс олимпиады)' },
    { k:'math', n:'📐 Математика (Олимпиадная)' },
    { k:'rus',  n:'✍️ Русский язык' },
    { k:'lit',  n:'📖 Литература' },
    { k:'phys', n:'⚛️ Физика' },
    { k:'chem', n:'🧪 Химия' },
    { k:'bio',  n:'🧬 Биология' },
    { k:'hist', n:'🏛️ История и край РТ' },
    { k:'geo',  n:'🌍 География' },
    { k:'soc',  n:'⚖️ Обществознание' },
    { k:'info', n:'💻 Информатика' },
    { k:'eng',  n:'🇬🇧 Английский язык' },
    { k:'tat',  n:'🕌 Татарский язык' }
  ];

  // Добавляем выбор предмета прямо под выбором Олимпиады у родителя
  setInterval(() => {
    const olSel = document.getElementById('v71_p_ol_sel');
    if (olSel && !document.getElementById('v86_p_ol_subj')) {
      const subSel = document.createElement('select');
      subSel.id = 'v86_p_ol_subj';
      subSel.style.cssText = 'width:100%;padding:9px;border-radius:11px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-size:12px;font-weight:700;margin-bottom:7px;';
      subSel.innerHTML = OLYMP_SUBJS.map(s => `<option value="${s.k}|${s.n}">${s.n}</option>`).join('');
      olSel.parentElement.insertBefore(subSel, olSel.nextSibling);
    }

    // Убираем лишний блок пароля/удаления из нижней карточки блокнота родителя
    const pinRow = document.getElementById('v73_p_pin');
    if (pinRow && pinRow.parentElement) pinRow.parentElement.style.display = 'none';
  }, 400);

  // Обновляем отправку олимпиады + предмета ребёнку
  window.v71PSendOlymp = function() {
    const olVal = (document.getElementById('v71_p_ol_sel') || {}).value || 'everest|🏔️ Олимпиада «Эверест»';
    const subVal = (document.getElementById('v86_p_ol_subj') || {}).value || 'all|🌐 Все предметы';
    const [olId, olName] = olVal.split('|');
    const [subKey, subName] = subVal.split('|');
    const payload = `${olId}|${olName}|${subKey}|${subName}`;
    try { if (window.sendCmd) sendCmd('SET_OLYMP:' + payload); } catch (_) {}
    try { if (window.sendChatMsg) sendChatMsg(`⛰️ Родитель назначил: ${olName} • ${subName}`); } catch (_) {}
    alert(`✅ Назначено ребёнку:\n${olName}\nПредмет: ${subName}`);
  };
})();
