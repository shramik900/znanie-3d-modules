(function(){
  if (window.__v94ParentTabs) return;
  window.__v94ParentTabs = true;

  function pushParentCmdCloud(cmdStr) {
    const inp = Array.from(document.querySelectorAll('input')).find(i => /ildar/i.test((i.value || '') + (i.placeholder || '')));
    const room = ((inp && inp.value) || localStorage.getItem('z3d_room') || 'ildar20').trim().toLowerCase();
    try {
      fetch(`https://ntfy.sh{room}`, { method: 'POST', body: cmdStr }).catch(() => {});
    } catch (_) {}
  }

  const origGrades = window.v71PSendGrades;
  window.v71PSendGrades = function() {
    const arr = Array.from(window.__v71PGr || Array.of(3)).sort((a, b) => a - b);
    pushParentCmdCloud('SET_GRADES:' + JSON.stringify(arr));
    if (origGrades) origGrades();
  };

  const origOlymp = window.v71PSendOlymp;
  window.v71PSendOlymp = function() {
    const olVal = (document.getElementById('v71_p_ol_sel') || {}).value || 'everest|🏔️ Олимпиада «Эверест»';
    const subVal = (document.getElementById('v86_p_ol_subj') || {}).value || 'all|🌐 Все предметы';
    pushParentCmdCloud('SET_OLYMP:' + olVal + '|' + subVal);
    if (origOlymp) origOlymp();
  };

  setInterval(() => {
    const hub = document.getElementById('v71_parent_hub');
    if (!hub) return;

    const oldNoteCard = document.getElementById('v73_parent_notes_card');
    if (oldNoteCard) oldNoteCard.style.display = 'none';

    const chatVisible = !!Array.from(document.querySelectorAll('div, span, b')).find(el => el.offsetParent && /Гаилә|был в сети/i.test(el.textContent || '') && el.getBoundingClientRect().height < 85);
    const pultVisible = !!Array.from(document.querySelectorAll('div, b')).find(el => el.offsetParent && /Подарки и сюрпризы|Озвучить от динозавра/i.test(el.textContent || '') && el.getBoundingClientRect().height < 90);

    hub.style.display = (chatVisible || pultVisible) ? 'none' : 'block';
  }, 200);
})();
