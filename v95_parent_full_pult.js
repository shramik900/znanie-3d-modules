(function(){
  if (window.__v95ParentPult) return;
  window.__v95ParentPult = true;

  window.V95_MENU_ITEMS = [
    { k:'school',  n:'📘 Школьная программа' },
    { k:'olymp',   n:'⛰️ Олимпиада (РТ)' },
    { k:'ex_all',  n:'🌐 Экзамен: По всем' },
    { k:'ex_subj', n:'📘 Экзамен: По предмету' },
    { k:'blitz',   n:'⚡ Блиц-турнир (5 вопр.)' },
    { k:'errors',  n:'❌ Работа над ошибками' },
    { k:'cheat',   n:'📖 Обучающая шпаргалка' },
    { k:'chess',   n:'♟️ 3D Шахматы и Игры' },
    { k:'cubes',   n:'🎲 Кубики и мини-игры' }
  ];

  window.V95_SUBJ_ITEMS = [
    { k:'math', n:'📐 Математика' },
    { k:'rus',  n:'✍️ Русский язык' },
    { k:'lit',  n:'📖 Литература' },
    { k:'env',  n:'🌍 Окружающий мир' },
    { k:'phys', n:'⚛️ Физика' },
    { k:'chem', n:'🧪 Химия' },
    { k:'bio',  n:'🧬 Биология' },
    { k:'hist', n:'🏛️ История' },
    { k:'geo',  n:'🗺️ География' },
    { k:'soc',  n:'⚖️ Обществознание' },
    { k:'info', n:'💻 Информатика' },
    { k:'eng',  n:'🇬🇧 Английский' },
    { k:'tat',  n:'🕌 Татарский' },
    { k:'obzr', n:'🛡️ ОБЗР' },
    { k:'art',  n:'🎨 ИЗО и Музыка' },
    { k:'tech', n:'🛠️ Технология и Экология' }
  ];

  window.V95_OLYMP_OPTS = [
    'everest|🏔️ Олимпиада «Эверест» (1–11 кл.)',
    'rocrt|🏛️ Республиканская олимпиада РОЦ РТ (4–11 кл.)',
    'vsosh|🏆 ВсОШ • Муниципальный этап Заинский р-н (4–11 кл.)',
    'kfu|🎓 Межрегиональная олимпиада КФУ (5–11 кл.)',
    'inno|🚀 Олимпиада Университета Иннополис (7–11 кл.)',
    'kai|✈️ Олимпиада КНИТУ-КАИ «Звезда» (6–11 кл.)',
    'khti|🧪 Олимпиада КНИТУ-КХТИ «Будущее химии» (8–11 кл.)',
    'euler|📐 Олимпиада им. Эйлера и Максвелла (7–8 кл.)',
    'tat_int|🕌 Международная олимпиада по татарскому яз. (8–11 кл.)',
    'zainsk|🌟 Олимпиада «Юные знатоки Заинска» (1–8 кл.)'
  ];

  window.v95GetPolicy = function() {
    try {
      const p = JSON.parse(localStorage.getItem('z3d_p_policy_state') || '{}');
      return {
        grades: Array.isArray(p.grades) && p.grades.length ? p.grades : Array.of(3),
        hiddenMenu: Array.isArray(p.hiddenMenu) ? p.hiddenMenu : Array.of(),
        hiddenSubj: Array.isArray(p.hiddenSubj) ? p.hiddenSubj : Array.of(),
        olympId: p.olympId || 'everest',
        olympTitle: p.olympTitle || '🏔️ Олимпиада «Эверест»',
        olympSubjKey: p.olympSubjKey || 'all',
        olympSubjName: p.olympSubjName || 'Все предметы'
      };
    } catch (_) {
      return { grades: Array.of(3), hiddenMenu: Array.of(), hiddenSubj: Array.of(), olympId: 'everest', olympTitle: '🏔️ Олимпиада «Эверест»', olympSubjKey: 'all', olympSubjName: 'Все предметы' };
    }
  };

  window.v95BroadcastPolicy = function(pol) {
    localStorage.setItem('z3d_p_policy_state', JSON.stringify(pol));
    const msg = 'PARENT_POLICY:' + JSON.stringify(pol);
    const inp = Array.from(document.querySelectorAll('input')).find(i => /ildar/i.test((i.value || '') + (i.placeholder || '')));
    const room = ((inp && inp.value) || localStorage.getItem('z3d_room') || 'ildar20').trim().toLowerCase();
    try { fetch(`https://ntfy.sh{room}`, { method: 'POST', body: msg }).catch(() => {}); } catch (_) {}
    try { if (window.sendCmd) sendCmd(msg); } catch (_) {}
    if (window.v95RenderPultControls) v95RenderPultControls();
  };
})();
(function(){
  window.v95ToggleGrade = function(g) {
    const pol = v95GetPolicy();
    const set = new Set(pol.grades);
    if (set.has(g)) { if (set.size > 1) set.delete(g); }
    else set.add(g);
    pol.grades = Array.from(set).sort((a, b) => a - b);
    v95BroadcastPolicy(pol);
  };

  window.v95ToggleMenu = function(key) {
    const pol = v95GetPolicy();
    const set = new Set(pol.hiddenMenu);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    pol.hiddenMenu = Array.from(set);
    v95BroadcastPolicy(pol);
  };

  window.v95ToggleSubj = function(key) {
    const pol = v95GetPolicy();
    const set = new Set(pol.hiddenSubj);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    pol.hiddenSubj = Array.from(set);
    v95BroadcastPolicy(pol);
  };

  window.v95SetOlymp = function() {
    const pol = v95GetPolicy();
    const olVal = (document.getElementById('v95_ol_sel') || {}).value || window.V95_OLYMP_OPTS.at(0);
    const subVal = (document.getElementById('v95_ol_sub_sel') || {}).value || 'all|🌐 Все предметы';
    const [oId, oName] = olVal.split('|');
    const [sKey, sName] = subVal.split('|');
    pol.olympId = oId; pol.olympTitle = oName;
    pol.olympSubjKey = sKey; pol.olympSubjName = sName;
    v95BroadcastPolicy(pol);
  };

  window.v95RenderPultControls = function() {
    const box = document.getElementById('v95_full_pult_card');
    if (!box) return;
    const pol = v95GetPolicy();
    const grSet = new Set(pol.grades);
    const hidM = new Set(pol.hiddenMenu);
    const hidS = new Set(pol.hiddenSubj);

    const grHtml = Array.from({length: 11}, (_, i) => i + 1).map(g => {
      const on = grSet.has(g);
      return `<button type="button" onclick="v95ToggleGrade(${g})" style="padding:7px 2px;border-radius:9px;border:1px solid ${on?'#fca5a5':'#334155'};background:${on?'#ef4444':'#1e293b'};color:#fff;font-size:11px;font-weight:900;">${g} кл.</button>`;
    }).join('');

    const menuHtml = window.V95_MENU_ITEMS.map(it => {
      const vis = !hidM.has(it.k);
      return `<div onclick="v95ToggleMenu('${it.k}')" style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:#0f172a;border:1px solid ${vis?'#10b981':'#334155'};cursor:pointer;">
        <span style="font-size:12px;font-weight:700;color:${vis?'#fff':'#64748b'};">${it.n}</span>
        <span style="padding:3px 9px;border-radius:99px;font-size:11px;font-weight:900;background:${vis?'#10b981':'#334155'};color:#fff;">${vis?'ВКЛ':'СКРЫТО'}</span>
      </div>`;
    }).join('');

    const subjHtml = window.V95_SUBJ_ITEMS.map(it => {
      const vis = !hidS.has(it.k);
      return `<div onclick="v95ToggleSubj('${it.k}')" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:10px;background:#0f172a;border:1px solid ${vis?'#38bdf8':'#334155'};cursor:pointer;">
        <span style="font-size:12px;font-weight:700;color:${vis?'#fff':'#64748b'};">${it.n}</span>
        <span style="padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900;background:${vis?'#0284c7':'#334155'};color:#fff;">${vis?'✓':'✕'}</span>
      </div>`;
    }).join('');

    const olOptsHtml = window.V95_OLYMP_OPTS.map(o => `<option value="${o}" ${o.startsWith(pol.olympId+'|')?'selected':''}>${o.split('|').at(1)}</option>`).join('');
    const olSubOptsHtml = ['all|🌐 Все предметы (микс)'].concat(window.V95_SUBJ_ITEMS.map(s => `${s.k}|${s.n}`)).map(s => `<option value="${s}" ${s.startsWith(pol.olympSubjKey+'|')?'selected':''}>${s.split('|').at(1)}</option>`).join('');

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <b style="font-size:15px;color:#38bdf8;">🎛️ Полное управление экраном ребёнка</b>
        <span style="padding:2px 8px;border-radius:8px;font-size:11px;font-weight:900;background:${grSet.size>1?'#10b981':'#334155'};color:#fff;">Мультивыбор</span>
      </div>
      <div style="font-size:12px;color:#fca5a5;font-weight:800;margin-bottom:5px;">1. Классы ребёнка (горят красным у ребёнка):</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:12px;">${grHtml}</div>
      <div style="font-size:12px;color:#fbbf24;font-weight:800;margin-bottom:5px;">2. Олимпиада и предмет:</div>
      <select id="v95_ol_sel" onchange="v95SetOlymp()" style="width:100%;padding:8px;border-radius:10px;border:1px solid #f59e0b;background:#0f172a;color:#fff;font-size:12px;margin-bottom:6px;">${olOptsHtml}</select>
      <select id="v95_ol_sub_sel" onchange="v95SetOlymp()" style="width:100%;padding:8px;border-radius:10px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:12px;margin-bottom:12px;">${olSubOptsHtml}</select>
      <div style="font-size:12px;color:#34d399;font-weight:800;margin-bottom:5px;">3. Разделы бокового меню (выкл — исчезает):</div>
      <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:12px;">${menuHtml}</div>
      <div style="font-size:12px;color:#38bdf8;font-weight:800;margin-bottom:5px;">4. Предметы (выкл — исчезает, вкл — появляется):</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">${subjHtml}</div>
    `;
  };

  setInterval(() => {
    const giftsCard = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /Подарки и сюрпризы/i.test(d.textContent || '') && d.clientHeight > 120 && d.clientHeight < 360);
    if (giftsCard && !document.getElementById('v95_full_pult_card')) {
      const card = document.createElement('div');
      card.id = 'v95_full_pult_card';
      card.style.cssText = 'background:#1e293b;border:1px solid #38bdf8;border-radius:18px;padding:13px;margin-bottom:12px;color:#fff;';
      giftsCard.parentElement.insertBefore(card, giftsCard);
      v95RenderPultControls();
    }
  }, 600);
})();
