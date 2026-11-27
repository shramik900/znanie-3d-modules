(function(){
  if (window.__v208RedLock) return;
  window.__v208RedLock = true;
  const st = document.createElement('style');
  st.textContent = `.v200_hidden_by_parent{display:revert!important;}.v208_locked_red{display:flex!important;background:linear-gradient(135deg,#ef4444,#dc2626)!important;color:#fff!important;border:2px solid #fca5a5!important;}button.v208_locked_red{display:inline-flex!important;}`;
  (document.head || document.documentElement).appendChild(st);
  document.addEventListener('click', ev => {
    if (ev.target.closest('.v208_locked_red')) { ev.stopImmediatePropagation(); ev.preventDefault(); alert('🔒 Заблокировано родителями!'); }
  }, true);
  const M_KEYS = [{k:'school',re:/Школьная программа/i},{k:'olymp',re:/Олимпиада/i},{k:'ex_all',re:/Экзамен:\s*По всем/i},{k:'ex_subj',re:/Экзамен:\s*По предмету/i},{k:'blitz',re:/Блиц-турнир/i},{k:'errors',re:/Работа над ошибками/i},{k:'cheat',re:/Обучающая шпаргалка/i},{k:'chess',re:/3D Шахматы/i},{k:'cubes',re:/Кубики/i}];
  const S_KEYS = [{k:'math',re:/Математика/i},{k:'rus',re:/Русский/i},{k:'lit',re:/Литература/i},{k:'env',re:/Окружающий/i},{k:'phys',re:/Физика/i},{k:'chem',re:/Химия/i},{k:'bio',re:/Биология/i},{k:'hist',re:/История/i},{k:'geo',re:/География/i},{k:'soc',re:/Обществознание/i},{k:'info',re:/Информатика/i},{k:'eng',re:/Английский/i},{k:'tat',re:/Татарский/i},{k:'obzr',re:/ОБЗР/i},{k:'art',re:/ИЗО и Музыка/i},{k:'tech',re:/Технология/i}];
  function markLock(el, on) {
    let b = el.querySelector('.v208_lock_ico');
    if (on) { el.classList.add('v208_locked_red'); if (!b) { b = document.createElement('span'); b.className='v208_lock_ico'; b.textContent='🔒'; b.style.cssText='margin-left:auto;padding-left:6px;'; el.appendChild(b); } }
    else { el.classList.remove('v208_locked_red'); if (b) b.remove(); }
  }
  setInterval(() => {
    const pc = document.getElementById('v200_pult_card');
    if (pc) Array.from(pc.querySelectorAll('span')).forEach(s => { if (s.textContent==='СКРЫТО'){s.textContent='🔒 Блок';s.style.background='#ef4444';} });
    const raw = localStorage.getItem('z3d_parent_policy');
    if (!raw) return;
    try {
      const pol = JSON.parse(raw), lm = new Set(pol.hiddenMenu||[]), ls = new Set(pol.hiddenSubj||[]);
      Array.from(document.querySelectorAll('button,div.v11_tile')).forEach(el => {
        if (el.closest('#v200_pult_card') || el.clientHeight > 95) return;
        const r = M_KEYS.find(x => x.re.test(el.textContent||''));
        if (r) markLock(el, lm.has(r.k));
      });
      const g = document.getElementById('v100_subjects_grid');
      if (g) Array.from(g.children).forEach(c => { const r = S_KEYS.find(x => x.re.test(c.textContent||'')); if (r) markLock(c, ls.has(r.k)); });
    } catch(_){}
  }, 260);
})();
