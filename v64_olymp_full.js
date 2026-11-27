(function(){
  if (window.__v64Loaded) return;
  window.__v64Loaded = true;

  window.V64_OLYMP_LIST = [
    { id:'everest', title:'🏔️ Олимпиада «Эверест»', meta:'1–11 кл. • Все предметы Знание 3D', sub:'Главный турнир приложения • Кубки и рейтинг', subjs:['math','rus','lit','phys','chem','bio','hist','geo','soc','info','eng','tat'], bg:'linear-gradient(135deg,#0284c7,#1d4ed8)' },
    { id:'rocrt',   title:'🏛️ Республиканская олимпиада РОЦ РТ (роцрт.рф)', meta:'4–11 кл. • Татарский, История РТ, Геология', sub:'Официальные региональные олимпиады Татарстана', subjs:['tat','hist','geo','lit'], bg:'linear-gradient(135deg,#10b981,#047857)' },
    { id:'vsosh',   title:'🏆 ВсОШ • Муниципальный этап (Заинский район)', meta:'4–11 кл. • Математика, Русский, Физика, Химия, ИТ', sub:'Всероссийская олимпиада школьников в г. Заинск', subjs:['math','rus','phys','chem','bio','hist','geo','soc','info','eng','obzr'], bg:'linear-gradient(135deg,#f59e0b,#d97706)' },
    { id:'kfu',     title:'🎓 Межрегиональная олимпиада КФУ (Казань)', meta:'5–11 кл. • Математика, Физика, Химия, Языки', sub:'Олимпиада Казанского федерального университета', subjs:['math','phys','chem','bio','rus','eng','lit'], bg:'linear-gradient(135deg,#7c3aed,#5b21b6)' },
    { id:'inno',    title:'🚀 Олимпиада Университета Иннополис', meta:'7–11 кл. • Информатика, ИИ, Математика, Роботы', sub:'Innopolis Open • Программирование и логика', subjs:['info','math','phys'], bg:'linear-gradient(135deg,#2563eb,#0f172a)' },
    { id:'kai',     title:'✈️ Олимпиада КНИТУ-КАИ «Звезда»', meta:'6–11 кл. • Техника, Физика, Математика, ИТ', sub:'Инженерная олимпиада им. А. Н. Туполева', subjs:['phys','math','info','tech'], bg:'linear-gradient(135deg,#0369a1,#1e3a8a)' },
    { id:'khti',    title:'🧪 Олимпиада КНИТУ-КХТИ «Будущее химии»', meta:'8–11 кл. • Химия, Экология, Технология', sub:'Профильная олимпиада технологического ун-та', subjs:['chem','eco','tech'], bg:'linear-gradient(135deg,#0d9488,#115e59)' },
    { id:'euler',   title:'📐 Олимпиада им. Эйлера и Максвелла (РОЦ РТ)', meta:'7–8 кл. • Олимпиадная Математика и Физика', sub:'Региональный этап для 7–8 классов РТ', subjs:['math','phys'], bg:'linear-gradient(135deg,#4f46e5,#312e81)' },
    { id:'tat_int', title:'🕌 Международная олимпиада по татарскому языку', meta:'8–11 кл. • Татарский язык, Литература, История РТ', sub:'МОиН РТ • Культура и наследие Татарстана', subjs:['tat','lit','hist'], bg:'linear-gradient(135deg,#059669,#064e3b)' },
    { id:'zainsk',  title:'🌟 Олимпиада «Юные знатоки Заинска» (ЗМР)', meta:'1–8 кл. • Математика, Русский, Окр. мир, Край РТ', sub:'МКУ «Управление образования Заинского района»', subjs:['math','rus','geo','hist','bio'], bg:'linear-gradient(135deg,#ec4899,#be185d)' }
  ];
})();
(function(){
  const OLYMP_LIST = window.V64_OLYMP_LIST;
  window.V64_EXTRA_Q = [
    { subj:'📐 Математика (Олимпиада)', q:'Улитка ползёт вверх по столбу высотой 10 м. За день поднимается на 3 м, за ночь сползает на 2 м. На какой день она достигнет вершины?', opts:['На 8-й день','На 10-й день','На 7-й день','На 9-й день'], ans:'На 8-й день', hint:'За первые 7 суток улитка поднимется на 7 м, а на 8-й день проползёт оставшиеся 3 м.', proof:'7 × (3 − 2) + 3 = 10 метров — вершина достигнута на 8-й день.' },
    { subj:'🏛️ История Татарстана и Заинска', q:'На какой реке стоит город Заинск и в каком году он был основан как крепость Закамской засечной черты?', opts:['Река Степной Зай • 1652 год','Река Кама • 1703 год','Река Волга • 1552 год','Река Свияга • 1551 год'], ans:'Река Степной Зай • 1652 год', hint:'Название города связано с рекой Зай (Степной Зай).', proof:'Заинск основан в 1652 году как крепость на реке Степной Зай.' },
    { subj:'🧪 Химия (КНИТУ-КХТИ)', q:'Какой металл при комнатной температуре находится в жидком состоянии?', opts:['Ртуть (Hg)','Галлий (Ga)','Цезий (Cs)','Свинец (Pb)'], ans:'Ртуть (Hg)', hint:'Этот жидкий металл использовали в термометрах.', proof:'Ртуть (Hg) плавится при −38,83 °C, поэтому при комнатной температуре она жидкая.' },
    { subj:'🚀 Информатика (Иннополис)', q:'Сколько различных чисел можно закодировать с помощью 5 двоичных бит?', opts:['32 числа','10 чисел','16 чисел','64 числа'], ans:'32 числа', hint:'Количество комбинаций из N бит равно 2 в степени N.', proof:'2⁵ = 32 различных двоичных кода.' },
    { subj:'✈️ Физика (КНИТУ-КАИ)', q:'Почему самолёт держится в воздухе при горизонтальном полёте?', opts:['За счёт подъёмной силы крыла (разница давлений)','За счёт силы Архимеда в воздухе','Только за счёт реактивной тяги','Из-за отсутствия силы тяжести'], ans:'За счёт подъёмной силы крыла (разница давлений)', hint:'По закону Бернулли скорость потока над крылом выше, а давление ниже.', proof:'Разность давлений воздуха под крылом и над ним создаёт подъёмную силу.' },
    { subj:'🎓 Русский язык (КФУ)', q:'В каком слове есть приставка и корень, но нет суффикса?', opts:['Пригород','Лесник','Подорожник','Школьник'], ans:'Пригород', hint:'Разберите слово по составу: при-город-∅.', proof:'В слове «пригород» приставка при-, корень -город- и нулевое окончание.' }
  ];

  window.v63OpenOlympList = function() {
    const listHtml = OLYMP_LIST.map(o => `
      <button onclick="v64SelectOlymp('${o.id}')" style="width:100%;padding:12px 13px;border-radius:16px;border:1px solid rgba(255,255,255,0.22);background:${o.bg};color:#fff;text-align:left;box-shadow:0 5px 12px rgba(0,0,0,0.35);cursor:pointer;">
        <div style="font-size:14px;font-weight:900;">${o.title}</div>
        <div style="display:inline-block;background:rgba(0,0,0,0.32);padding:2px 8px;border-radius:8px;font-size:11px;font-weight:800;color:#fde68a;margin-top:4px;">🎓 ${o.meta}</div>
        <div style="font-size:11px;opacity:0.9;margin-top:3px;">${o.sub}</div>
      </button>
    `).join('');

    v11Modal(`<div id="v11_drag_card" style="background:#090d16;border:2px solid #f59e0b;border-radius:24px;padding:15px;max-width:358px;width:100%;max-height:88vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;cursor:move;">
        <div><b style="font-size:16px;color:#fbbf24;">⛰️ Олимпиады: Эверест • РТ • Заинск</b><div style="font-size:11px;color:#38bdf8;">Указаны классы и профильные предметы:</div></div>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">${listHtml}</div>
    </div>`);
  };
})();
(function(){
  const OLYMP_LIST = window.V64_OLYMP_LIST;
  const EXTRA_OLYMP_Q = window.V64_EXTRA_Q;
  const SUBJ_NAMES = {
    math:'📐 Математика', rus:'✍️ Русский язык', lit:'📖 Литература', phys:'⚛️ Физика',
    chem:'🧪 Химия', bio:'🧬 Биология', hist:'🏛️ История и край РТ', geo:'🌍 География',
    soc:'⚖️ Обществознание', info:'💻 Информатика', eng:'🇬🇧 Английский', tat:'🕌 Татарский язык',
    obzr:'🛡️ ОБЗР', tech:'🛠️ Технология', eco:'🌿 Экология'
  };

  window.v64SelectOlymp = function(olympId) {
    const ol = OLYMP_LIST.find(x => x.id === olympId) || OLYMP_LIST.at(0);
    if (olympId === 'everest') {
      v11Close();
      const evBtn = Array.from(document.querySelectorAll('button, div')).find(el => /Эверест/i.test((el.textContent || '').trim()) && el.id !== 'v62_rocrt_tile' && !el.closest('#v11_modal_ov'));
      if (evBtn) evBtn.click();
      else if (window.v62OpenRocrtCards) v62OpenRocrtCards();
      return;
    }

    const subjBtns = ol.subjs.map(sk => `
      <button onclick="v15OpenSubjectTickets('${sk}','${ol.title.replace(/'/g,'')} • ${SUBJ_NAMES[sk] || sk}')" style="padding:11px 12px;border-radius:13px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-weight:800;font-size:13px;text-align:left;display:flex;justify-content:space-between;">
        <span>${SUBJ_NAMES[sk] || sk}</span><span style="color:#facc15;">Билеты ›</span>
      </button>
    `).join('');

    v11Modal(`<div id="v11_drag_card" style="background:#090d16;border:2px solid #10b981;border-radius:24px;padding:15px;max-width:355px;width:100%;max-height:88vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
        <button onclick="v63OpenOlympList()" style="background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:10px;padding:4px 9px;font-size:11px;font-weight:800;">← Все олимпиады</button>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:28px;height:28px;">✕</button>
      </div>
      <b style="font-size:15px;color:#fbbf24;display:block;margin-bottom:3px;">${ol.title}</b>
      <div style="font-size:11px;color:#34d399;margin-bottom:10px;">🎓 ${ol.meta}</div>
      <button onclick="v64RunUniqueOlympDeck('${ol.title.replace(/'/g,'')}')" style="width:100%;padding:12px;margin-bottom:10px;border-radius:14px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-weight:900;font-size:13px;">🏅 Олимпиадные карточки с разбором жюри</button>
      <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;font-weight:700;">Профильные предметы этой олимпиады:</div>
      <div style="display:flex;flex-direction:column;gap:7px;">${subjBtns}</div>
    </div>`, true);
  };

  window.v64RunUniqueOlympDeck = function(olympTitle) {
    const deck = EXTRA_OLYMP_Q.slice().sort(() => Math.random() - 0.5);
    let idx = 0, ok = 0;
    function show() {
      const c = deck[idx];
      const sh = c.opts.slice().sort(() => Math.random() - 0.5);
      v11Modal(`<div id="v11_drag_card" style="background:#090d16;border:2px solid #f59e0b;border-radius:24px;padding:15px;max-width:355px;width:100%;max-height:88vh;overflow-y:auto;">
        <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
          <div><b style="font-size:13px;color:#fbbf24;">${olympTitle.slice(0,26)} • ${idx+1}/${deck.length}</b><div style="font-size:11px;color:#38bdf8;">${c.subj} • Баллы: ${ok*50}</div></div>
          <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:28px;height:28px;">✕</button>
        </div>
        <div style="background:#1e293b;padding:11px;border-radius:14px;margin-bottom:8px;font-size:14px;font-weight:700;text-align:left;">${c.q}</div>
        <button onclick="document.getElementById('v64_h').style.display='block'" style="width:100%;padding:7px;margin-bottom:7px;border-radius:10px;border:1px solid #f59e0b;background:rgba(245,158,11,0.16);color:#fde68a;font-size:12px;font-weight:800;">💡 Подсказка жюри</button>
        <div id="v64_h" style="display:none;background:#172554;border:1px solid #38bdf8;color:#bae6fd;padding:8px;border-radius:10px;font-size:12px;margin-bottom:8px;text-align:left;">${c.hint}</div>
        <div id="v64_p" style="display:none;background:rgba(16,185,129,0.2);border:1px solid #10b981;color:#a7f3d0;padding:8px;border-radius:10px;font-size:12px;margin-bottom:8px;text-align:left;"><b>📖 Решение:</b> ${c.proof}</div>
        <div style="display:grid;grid-template-columns:1fr;gap:7px;">
          ${sh.map(o => `<button onclick="v64Pick(this,'${o.replace(/'/g,'')}','${c.ans.replace(/'/g,'')}')" style="padding:11px;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:none;border-radius:12px;font-weight:800;font-size:13px;text-align:left;">${o}</button>`).join('')}
        </div>
        <button id="v64_nxt" onclick="v64Nxt()" style="display:none;width:100%;margin-top:9px;padding:11px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:900;">Следующее задание ›</button>
      </div>`, true);
    }
    window.v64Pick = function(b, ch, r) {
      if (ch === r) { b.style.background = '#10b981'; ok++; localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+50)); }
      else b.style.background = '#dc2626';
      document.getElementById('v64_p').style.display = 'block';
      document.getElementById('v64_nxt').style.display = 'block';
    };
    window.v64Nxt = function() {
      if (idx < deck.length - 1) { idx++; show(); }
      else { alert(`🏆 Олимпиада завершена! Верно: ${ok} из ${deck.length} (+${ok*50} 🪙)`); v63OpenOlympList(); }
    };
    show();
  };
})();
