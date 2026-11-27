(function(){
  if (window.__v205Loaded) return;
  window.__v205Loaded = true;

  const antiBlinkCss = document.createElement('style');
  antiBlinkCss.textContent = `
    button[data-v205-prog="1"] {
      background: linear-gradient(180deg, #facc15, #eab308) !important;
      color: #1e1b08 !important;
      border: 1px solid #fef08a !important;
      box-shadow: 0 4px 0 #ca8a04 !important;
      transition: none !important;
      animation: none !important;
    }
    button[data-v205-prog="1"].v205_prog_sel {
      background: linear-gradient(180deg, #10b981, #059669) !important;
      color: #ffffff !important;
      border: 1px solid #6ee7b7 !important;
      box-shadow: 0 4px 0 #065f46 !important;
    }
  `;
  (document.head || document.documentElement).appendChild(antiBlinkCss);

  setInterval(() => {
    Array.from(document.querySelectorAll('button')).forEach(btn => {
      const t = (btn.textContent || '').trim();
      if (/^(📘|⛰️|🌐|⚡|📚)?\s*(Школьная программа|Олимпиада\s*\(РТ\)|Экзамен:\s*По всем|Экзамен:\s*По предмету|Блиц-турнир)/i.test(t) && btn.clientHeight < 90) {
        if (!btn.dataset.v205Prog) btn.dataset.v205Prog = '1';
        if (/✓/.test(t)) btn.classList.add('v205_prog_sel');
        else btn.classList.remove('v205_prog_sel');
      }
    });
  }, 400);
})();
(function(){
  window.V205_P_MENU = [
    { k:'school', n:'📘 Школьная программа' }, { k:'olymp', n:'⛰️ Олимпиада (РТ)' },
    { k:'ex_all', n:'🌐 Экзамен: По всем' }, { k:'ex_subj', n:'📘 Экзамен: По предмету' },
    { k:'blitz', n:'⚡ Блиц-турнир (5 вопр.)' }, { k:'errors', n:'❌ Работа над ошибками' },
    { k:'cheat', n:'📖 Обучающая шпаргалка' }, { k:'chess', n:'♟️ 3D Шахматы и Игры' },
    { k:'cubes', n:'🎲 Кубики и монеты' }
  ];
  window.V205_P_SUBJ = [
    { k:'math', n:'📐 Математика' }, { k:'rus', n:'✍️ Русский' },
    { k:'lit', n:'📖 Литература' }, { k:'env', n:'🌍 Окр. мир' },
    { k:'phys', n:'⚛️ Физика' }, { k:'chem', n:'🧪 Химия' },
    { k:'bio', n:'🧬 Биология' }, { k:'hist', n:'🏛️ История' },
    { k:'geo', n:'🗺️ География' }, { k:'soc', n:'⚖️ Общество' },
    { k:'info', n:'💻 Информатика' }, { k:'eng', n:'🇬🇧 Английский' },
    { k:'tat', n:'🕌 Татарский' }, { k:'obzr', n:'🛡️ ОБЗР' },
    { k:'art', n:'🎨 ИЗО/Музыка' }, { k:'tech', n:'🛠️ Технология' }
  ];
  window.V205_P_OLYMPS = [
    'everest|🏔️ Олимпиада «Эверест» (1–11 кл.)',
    'rocrt|🏛️ Республиканская олимпиада РОЦ РТ (4–11 кл.)',
    'vsosh|🏆 ВсОШ • Заинский район (4–11 кл.)',
    'kfu|🎓 Межрегиональная олимпиада КФУ (5–11 кл.)',
    'inno|🚀 Олимпиада Иннополис (7–11 кл.)'
  ];

  window.v205GetPol = function() {
    let p = { grades: Array.of(3), hiddenMenu: Array.of(), hiddenSubj: Array.of(), olympId: 'everest', olympTitle: '🏔️ Олимпиада «Эверест»', olympSubjKey: 'all', olympSubjName: 'Все предметы' };
    try { p = Object.assign(p, JSON.parse(localStorage.getItem('z3d_p_policy_state') || '{}')); } catch (_) {}
    return p;
  };

  window.v205PushPol = function(pol) {
    localStorage.setItem('z3d_p_policy_state', JSON.stringify(pol));
    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || '').trim().toLowerCase();
    const msg = 'PARENT_POLICY:' + JSON.stringify(pol);
    const smsUrl = localStorage.getItem('z3d_p_sms_url') || '';
    if (smsUrl && room) {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', smsUrl, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify({ room, sender: 'Родитель', text: msg, message: msg, ts: Date.now() }));
      } catch (_) {}
    }
    const chatInp = document.getElementById('msgInput') || Array.from(document.querySelectorAll('input, textarea')).find(el => /Сообщение/i.test(el.placeholder || ''));
    if (chatInp && chatInp.parentElement) {
      const btn = Array.from(chatInp.parentElement.querySelectorAll('button')).at(-1);
      if (btn) {
        const prev = chatInp.value;
        chatInp.value = msg;
        chatInp.dispatchEvent(new Event('input', { bubbles: true }));
        btn.click();
        chatInp.value = prev;
      }
    }
    if (window.v205DrawFullPult) window.v205DrawFullPult(room ? `✅ Отправлено в канал (${room})` : '⚠️ Введите семейный код на вкладке «Эфир и Лог»');
  };

  window.v205Act = function(type, val) {
    const pol = window.v205GetPol();
    if (type === 'g') {
      const s = new Set(pol.grades);
      if (s.has(val)) { if (s.size > 1) s.delete(val); } else s.add(val);
      pol.grades = Array.from(s).sort((a, b) => a - b);
    } else if (type === 'm') {
      const s = new Set(pol.hiddenMenu);
      if (s.has(val)) s.delete(val); else s.add(val);
      pol.hiddenMenu = Array.from(s);
    } else if (type === 's') {
      const s = new Set(pol.hiddenSubj);
      if (s.has(val)) s.delete(val); else s.add(val);
      pol.hiddenSubj = Array.from(s);
    } else if (type === 'ol') {
      const oVal = (document.getElementById('v205_ol_s') || {}).value || window.V205_P_OLYMPS.at(0);
      const sVal = (document.getElementById('v205_ol_sub') || {}).value || 'all|🌐 Все предметы';
      pol.olympId = oVal.split('|').at(0); pol.olympTitle = oVal.split('|').at(1);
      pol.olympSubjKey = sVal.split('|').at(0); pol.olympSubjName = sVal.split('|').at(1);
    }
    window.v205PushPol(pol);
  };
})();
(function(){
  window.v205DrawFullPult = function(statusText) {
    const card = document.getElementById('v200_pult_card');
    if (!card) return;
    const pol = window.v205GetPol();
    const grSet = new Set(pol.grades);
    const hidM = new Set(pol.hiddenMenu);
    const hidS = new Set(pol.hiddenSubj);
    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('p_room') || 'нет кода').trim();

    const grHtml = Array.from({length: 11}, (_, i) => i + 1).map(g => {
      const on = grSet.has(g);
      return `<button type="button" onclick="v205Act('g',${g})" style="padding:7px 2px;border-radius:9px;border:1px solid ${on?'#fca5a5':'#334155'};background:${on?'#ef4444':'#0f172a'};color:#fff;font-size:11px;font-weight:900;">${g} кл.</button>`;
    }).join('');

    const mHtml = window.V205_P_MENU.map(m => {
      const vis = !hidM.has(m.k);
      return `<div onclick="v205Act('m','${m.k}')" style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:#0f172a;border:1px solid ${vis?'#10b981':'#334155'};cursor:pointer;">
        <span style="font-size:12px;font-weight:700;color:${vis?'#fff':'#64748b'};">${m.n}</span>
        <span style="padding:3px 9px;border-radius:99px;font-size:11px;font-weight:900;background:${vis?'#10b981':'#334155'};color:#fff;">${vis?'ВКЛ':'СКРЫТО'}</span>
      </div>`;
    }).join('');

    const sHtml = window.V205_P_SUBJ.map(s => {
      const vis = !hidS.has(s.k);
      return `<div onclick="v205Act('s','${s.k}')" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:10px;background:#0f172a;border:1px solid ${vis?'#38bdf8':'#334155'};cursor:pointer;">
        <span style="font-size:12px;font-weight:700;color:${vis?'#fff':'#64748b'};">${s.n}</span>
        <span style="padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900;background:${vis?'#0284c7':'#334155'};color:#fff;">${vis?'✓':'✕'}</span>
      </div>`;
    }).join('');

    const olOpts = window.V205_P_OLYMPS.map(o => `<option value="${o}" ${o.startsWith(pol.olympId+'|')?'selected':''}>${o.split('|').at(1)}</option>`).join('');
    const subOpts = ['all|🌐 Все предметы (микс)'].concat(window.V205_P_SUBJ.map(x => `${x.k}|${x.n}`)).map(x => `<option value="${x}" ${x.startsWith(pol.olympSubjKey+'|')?'selected':''}>${x.split('|').at(1)}</option>`).join('');

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <b style="font-size:15px;color:#38bdf8;">🎛️ Пульт • Канал: ${room}</b>
        <span style="padding:2px 8px;border-radius:8px;font-size:11px;font-weight:900;background:${grSet.size>1?'#10b981':'#334155'};color:#fff;">Мультивыбор</span>
      </div>
      <div style="font-size:12px;color:#6ee7b7;margin-bottom:8px;font-weight:800;">${statusText || 'Управление экраном и меню ребёнка'}</div>
      <div style="font-size:12px;color:#fca5a5;font-weight:800;margin-bottom:5px;">1. Классы ребёнка (горят красным у ребёнка):</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:12px;">${grHtml}</div>
      <div style="font-size:12px;color:#fbbf24;font-weight:800;margin-bottom:5px;">2. Олимпиада и предмет:</div>
      <select id="v205_ol_s" onchange="v205Act('ol')" style="width:100%;padding:8px;border-radius:10px;border:1px solid #f59e0b;background:#0f172a;color:#fff;font-size:12px;margin-bottom:6px;">${olOpts}</select>
      <select id="v205_ol_sub" onchange="v205Act('ol')" style="width:100%;padding:8px;border-radius:10px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:12px;margin-bottom:12px;">${subOpts}</select>
      <div style="font-size:12px;color:#34d399;font-weight:800;margin-bottom:5px;">3. Разделы бокового меню (выкл — исчезает):</div>
      <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:12px;">${mHtml}</div>
      <div style="font-size:12px;color:#38bdf8;font-weight:800;margin-bottom:5px;">4. Предметы (выкл — исчезает, вкл — появляется):</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:12px;">${sHtml}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button type="button" onclick="if(window.v201SendSuperReward)v201SendSuperReward('🚀 Салют +50 монет',50)" style="padding:9px 6px;border-radius:11px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-weight:900;font-size:11px;">🚀 Салют +50 🪙</button>
        <button type="button" onclick="if(window.v201SendSuperReward)v201SendSuperReward('👑 Кубок Чемпиона',100)" style="padding:9px 6px;border-radius:11px;border:none;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;font-weight:900;font-size:11px;">👑 Кубок +100 🪙</button>
      </div>
    `;
  };

  setInterval(() => {
    const card = document.getElementById('v200_pult_card');
    if (card && !card.querySelector('button[onclick^="v205Act"]')) {
      window.v205DrawFullPult();
    }
  }, 300);
})();
