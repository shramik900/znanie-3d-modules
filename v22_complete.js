(function(){
  if (window.__v22Loaded) return new Array(9);
  window.__v22Loaded = true;

  const EXTRA_BANKS = {
    phys: {
      hi: [
        { q: 'Первая космическая скорость у поверхности Земли:', opts: ['7,9 км/с', '11,2 км/с', '3,0 км/с', '16,7 км/с'], ans: '7,9 км/с' },
        { q: 'Формула закона Ома для участка цепи:', opts: ['I = U / R', 'F = ma', 'E = mc²', 'P = F / S'], ans: 'I = U / R' }
      ],
      lo: [
        { q: 'В каких единицах в СИ измеряется сила?', opts: ['Ньютон (Н)', 'Джоуль (Дж)', 'Ватт (Вт)', 'Паскаль (Па)'], ans: 'Ньютон (Н)' },
        { q: 'Прибор для измерения атмосферного давления:', opts: ['Барометр', 'Термометр', 'Амперметр', 'Динамометр'], ans: 'Барометр' }
      ]
    },
    chem: {
      hi: [
        { q: 'Формула серной кислоты:', opts: ['H₂SO₄', 'HCl', 'HNO₃', 'H₂CO₃'], ans: 'H₂SO₄' },
        { q: 'Валентность кислорода в оксидах:', opts: ['II (2)', 'I (1)', 'III (3)', 'IV (4)'], ans: 'II (2)' }
      ],
      lo: [
        { q: 'Газ, необходимый человеку для дыхания:', opts: ['Кислород (O₂)', 'Азот (N₂)', 'Углекислый газ', 'Гелий'], ans: 'Кислород (O₂)' },
        { q: 'Химический символ золота в таблице Менделеева:', opts: ['Au', 'Ag', 'Fe', 'Cu'], ans: 'Au' }
      ]
    },
    bio: {
      hi: [
        { q: 'Органелла клетки, синтезирующая молекулы АТФ (энергию):', opts: ['Митохондрия', 'Рибосома', 'Лизосома', 'Вакуоль'], ans: 'Митохондрия' },
        { q: 'Где в клетке эукариот хранится наследственная информация (ДНК)?', opts: ['В ядре', 'В рибосоме', 'В клеточной стенке', 'В вакуоли'], ans: 'В ядре' }
      ],
      lo: [
        { q: 'Процесс создания органических веществ растениями на свету:', opts: ['Фотосинтез', 'Испарение', 'Дыхание', 'Брожение'], ans: 'Фотосинтез' },
        { q: 'Сколько камер в сердце человека?', opts: ['4 камеры', '2 камеры', '3 камеры', '5 камер'], ans: '4 камеры' }
      ]
    },
    hist: {
      hi: [
        { q: 'В каком году произошла Куликовская битва?', opts: ['1380 год', '1242 год', '1480 год', '1612 год'], ans: '1380 год' },
        { q: 'Год принятия действующей Конституции РФ:', opts: ['1993 год', '1991 год', '1996 год', '2000 год'], ans: '1993 год' }
      ],
      lo: [
        { q: 'Кто основал Санкт-Петербург в 1703 году?', opts: ['Пётр I', 'Иван IV', 'Екатерина II', 'Александр I'], ans: 'Пётр I' },
        { q: 'Древняя столица Волжской Булгарии в Татарстане:', opts: ['Болгар', 'Казань', 'Елабуга', 'Свияжск'], ans: 'Болгар' }
      ]
    },
    geo: {
      hi: [
        { q: 'Самое глубокое озеро на планете Земля:', opts: ['Байкал', 'Каспийское море', 'Виктория', 'Танганьика'], ans: 'Байкал' },
        { q: 'Столица Австралийского Союза:', opts: ['Канберра', 'Сидней', 'Мельбурн', 'Перт'], ans: 'Канберра' }
      ],
      lo: [
        { q: 'Самый большой материк по площади на Земле:', opts: ['Евразия', 'Африка', 'Северная Америка', 'Антарктида'], ans: 'Евразия' },
        { q: 'Две главные великие реки Республики Татарстан:', opts: ['Волга и Кама', 'Дон и Ока', 'Обь и Лена', 'Урал и Белая'], ans: 'Волга и Кама' }
      ]
    },
    soc: {
      hi: [
        { q: 'Высший орган законодательной власти в РФ:', opts: ['Федеральное Собрание', 'Правительство РФ', 'Верховный Суд', 'Центробанк'], ans: 'Федеральное Собрание' },
        { q: 'С какого возраста гражданин РФ имеет право избирать?', opts: ['С 18 лет', 'С 16 лет', 'С 21 года', 'С 14 лет'], ans: 'С 18 лет' }
      ],
      lo: [
        { q: 'Основной закон государства с высшей юридической силой:', opts: ['Конституция', 'Указ', 'Договор', 'Устав'], ans: 'Конституция' },
        { q: 'Денежная единица Российской Федерации:', opts: ['Рубль', 'Евро', 'Доллар', 'Юань'], ans: 'Рубль' }
      ]
    },
    info: {
      hi: [
        { q: 'Сколько бит содержится в одном байте?', opts: ['8 бит', '10 бит', '16 бит', '1024 бита'], ans: '8 бит' },
        { q: 'Двоичное число 1010₂ в десятичной системе:', opts: ['10', '12', '8', '14'], ans: '10' }
      ],
      lo: [
        { q: 'Главный вычислительный «мозг» компьютера:', opts: ['Процессор', 'Монитор', 'Принтер', 'Сканер'], ans: 'Процессор' },
        { q: 'Универсальный язык разметки веб-страниц:', opts: ['HTML', 'MP3', 'JPEG', 'ZIP'], ans: 'HTML' }
      ]
    }
  };

  window.v22GetQuestion = function(g, subjKey, seed) {
    const r = (seed * 37 + Math.floor(Math.random() * 97)) % 100;
    if (['math', 'rus', 'lit', 'eng', 'tat'].includes(subjKey) && window.v13BuildTask) {
      return window.v13BuildTask(g, subjKey, seed);
    }
    const b = EXTRA_BANKS[subjKey] || EXTRA_BANKS.phys;
    const arr = (g >= 8 ? b.hi : b.lo);
    const it = arr[r % arr.length];
    return { q: `[${g} кл.] ` + it.q, opts: it.opts, ans: it.ans };
  };
})();
(function(){
  window.v16OpenDailyLesson = function(forcedSubj) {
    const subjs = [
      { k:'math', n:'📐 Матем.' }, { k:'rus', n:'✍️ Русский' }, { k:'lit', n:'📖 Литер.' },
      { k:'phys', n:'⚛️ Физика' }, { k:'chem', n:'🧪 Химия' },   { k:'bio', n:'🧬 Биолог.' },
      { k:'hist', n:'🏛️ История' }, { k:'geo', n:'🌍 Геогр.' },   { k:'soc', n:'⚖️ Обществ.' },
      { k:'info', n:'💻 Информ.' }, { k:'tat', n:'🕌 Татар.' },   { k:'eng', n:'🇬🇧 Англ.' }
    ];
    const curSubj = forcedSubj || subjs[new Date().getDay() % subjs.length].k;
    const grs = window.v11GetGrades ? v11GetGrades() : [9];
    const g = grs[Math.floor(Math.random() * grs.length)];
    const cards = Array.from({length: 10}, (_, i) => {
      const qObj = v22GetQuestion(g, curSubj, (i + 1) * 13);
      const svg = (window.v16LessonIllustrations && (v16LessonIllustrations[curSubj] || v16LessonIllustrations.math)) || '';
      return { num: i + 1, svg, q: qObj.q, opts: qObj.opts, ans: qObj.ans };
    });

    let idx = 0, score = 0;
    function drawCard() {
      const c = cards[idx];
      const sh = c.opts.slice().sort(() => Math.random() - 0.5);
      const tabs = subjs.map(s => `<button onclick="v16OpenDailyLesson('${s.k}')" style="padding:5px 6px;border-radius:8px;border:none;background:${s.k===curSubj?'#2563eb':'#1e293b'};color:#fff;font-size:10px;font-weight:800;">${s.n}</button>`).join('');
      v11Modal(`<div id="v11_drag_card" style="background:#0b1120;border:1px solid #38bdf8;border-radius:24px;padding:14px;max-width:355px;width:100%;max-height:90vh;overflow-y:auto;">
        <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
          <div><b style="font-size:15px;">📚 Урок дня (${g} кл.) • ${c.num}/10</b><div style="font-size:11px;color:#38bdf8;">Верно: ${score} из ${idx}</div></div>
          <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;">${tabs}</div>
        <div style="border-radius:14px;overflow:hidden;border:1px solid #334155;margin-bottom:8px;">${c.svg}</div>
        <div style="background:#1e293b;padding:10px 12px;border-radius:14px;margin-bottom:8px;font-size:14px;font-weight:700;text-align:left;">${c.q}</div>
        <div style="display:grid;grid-template-columns:1fr;gap:6px;">
          ${sh.map(o => `<button onclick="v22PickLessonAns('${o.replace(/'/g,'')}','${c.ans.replace(/'/g,'')}')" style="padding:10px 12px;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:none;border-radius:12px;font-weight:700;font-size:13px;text-align:left;">${o}</button>`).join('')}
        </div>
      </div>`, true);
    }

    window.v22PickLessonAns = function(ch, ans) {
      if (ch === ans) { score++; localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+5)); }
      else alert('❌ Неверно! Правильный ответ: ' + ans);
      if (idx < 9) { idx++; drawCard(); }
      else {
        const tk = 'z3d_lesson10_' + new Date().toLocaleDateString();
        if (score === 10) {
          localStorage.setItem(tk, '1');
          localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+30));
          try { if (window.AndroidBridge && window.AndroidBridge.setAppDoneIcon) window.AndroidBridge.setAppDoneIcon(true); } catch (_) {}
          const c = localStorage.getItem('znanie_family_code') || '';
          if (c && window.gwWrite) {
            let chArr = JSON.parse(localStorage.getItem('z3d_chat_' + c) || '[]');
            chArr.push({ from:'kid', st:'sent', text:'🏆 Прошёл Урок дня на 10 из 10 и получил зелёную галочку ✅! (+30 🪙)', tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), ts:Date.now() });
            localStorage.setItem('z3d_chat_' + c, JSON.stringify(chArr.slice(-50)));
            window.gwWrite('chat_' + c, chArr.slice(-50));
          }
        }
        alert(`🎉 Урок дня (10 карточек) пройден! Верно: ${score} из 10! ${score===10?'✅ Идеально 10 из 10! Поставлена зелёная галочка!':'Чтобы получить зелёную галочку ✅, нужно ответить на все 10 из 10 без ошибок!'}`);
        v11Close();
      }
    };
    drawCard();
  };
})();
(function(){
  window.v15RunTicket = function(subjKey, subjName, ticketNum) {
    const grs = window.v11GetGrades ? v11GetGrades() : [9];
    let qIdx = 1, okCnt = 0;
    function step() {
      const g = grs[Math.floor(Math.random() * grs.length)];
      const t = v22GetQuestion(g, subjKey, ticketNum * 17 + qIdx);
      const sh = t.opts.slice().sort(() => Math.random() - 0.5);
      v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:16px;max-width:350px;width:100%;">
        <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
          <b>${subjName} • Билет №${ticketNum} (${qIdx}/10)</b>
          <button onclick="v11GoBack()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
        </div>
        <div style="background:#1e293b;padding:12px;border-radius:14px;margin-bottom:10px;font-size:14px;line-height:1.35;">${t.q}</div>
        <div style="display:grid;grid-template-columns:1fr;gap:7px;">${sh.map(o => `<button onclick="v15Ans('${o.replace(/'/g,'')}','${t.ans.replace(/'/g,'')}')" style="padding:11px;background:#2563eb;color:#fff;border:none;border-radius:12px;font-weight:700;font-size:13px;text-align:left;">${o}</button>`).join('')}</div>
      </div>`, qIdx > 1);
    }
    window.v15Ans = function(ch, ans) {
      if (ch === ans) { okCnt++; localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+5)); }
      else alert('❌ Правильный ответ: ' + ans);
      if (qIdx < 10) { qIdx++; step(); }
      else {
        const dm = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
        if (okCnt === 10) {
          dm[`${subjName} • Билет №${ticketNum}`] = true;
          dm[subjName] = true;
          try { if (window.AndroidBridge && window.AndroidBridge.setAppDoneIcon) window.AndroidBridge.setAppDoneIcon(true); } catch (_) {}
        }
        localStorage.setItem('z3d_done_tickets', JSON.stringify(dm));
        alert(`🏆 Билет №${ticketNum} завершён! Правильно: ${okCnt} из 10. ${okCnt===10?'✅ Идеально 10 из 10! Поставлена зелёная галочка!':'Для зелёной галочки ✅ нужно 10 из 10 без ошибок!'}`);
        v15OpenSubjectTickets(subjKey, subjName);
      }
    };
    step();
  };

  setInterval(() => {
    ['z_school_pill', 'z_grades_pill', 'z_quest_pill'].forEach(id => { const el = document.getElementById(id); if (el) el.remove(); });
    const hub = document.getElementById('v11_hub');
    if (hub) {
      const grTxt = (window.v11GetGrades ? v11GetGrades().join(',') : '9') + ' кл.';
      const lDone = localStorage.getItem('z3d_lesson10_' + new Date().toLocaleDateString()) ? ' ✅' : '';
      const sig = grTxt + lDone;
      if (hub.dataset.v24Sig !== sig) {
        hub.dataset.v24Sig = sig;
        hub.innerHTML = `
          <div class="v11_tile" onclick="v11OpenSchool('hw')" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">🏫 Школа • Фото-ДЗ</div>
          <div class="v11_tile" onclick="v11OpenSchool('bag')" style="background:linear-gradient(135deg,#d97706,#b45309);">🎒 Рюкзак и Таймер</div>
          <div class="v11_tile" onclick="v16OpenDailyLesson()" style="background:linear-gradient(135deg,#ec4899,#be185d);">📚 Урок дня (10 карт.)${lDone}</div>
          <div class="v11_tile" onclick="v11OpenTasks()" style="background:linear-gradient(135deg,#10b981,#047857);">📋 Задачи дня</div>
          <div class="v11_tile" onclick="v11OpenGrades()" style="grid-column:span 2;background:linear-gradient(135deg,#8b5cf6,#6d28d9);">🎓 Классы (мультивыбор): ${grTxt}</div>
        `;
      }
    }

    if (!document.getElementById('v22_subjects_list')) {
      const oldBox = document.getElementById('v21_subjects_list'); if (oldBox) oldBox.remove();
      const cards = Array.from(document.querySelectorAll('div')).filter(d => /500 билетов/i.test(d.textContent || '') && d.clientHeight > 65 && d.clientHeight < 160);
      const lastCard = cards.length ? cards[cards.length - 1] : null;
      if (lastCard && lastCard.parentNode) {
        const box = document.createElement('div');
        box.id = 'v22_subjects_list';
        box.style.cssText = 'display:flex;flex-direction:column;gap:12px;margin:12px 0 24px;';
        const dm = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
        const items = [
          { k:'phys', n:'Физика', ic:'⚛️', sub:'Законы, механика и оптика • 500 билетов', bg:'linear-gradient(135deg,#0284c7,#0369a1)' },
          { k:'chem', n:'Химия', ic:'🧪', sub:'Элементы, формулы и реакции • 500 билетов', bg:'linear-gradient(135deg,#059669,#047857)' },
          { k:'bio',  n:'Биология', ic:'🧬', sub:'Клетка, человек и природа • 500 билетов', bg:'linear-gradient(135deg,#16a34a,#15803d)' },
          { k:'hist', n:'История', ic:'🏛️', sub:'Даты, правители и события • 500 билетов', bg:'linear-gradient(135deg,#d97706,#b45309)' },
          { k:'geo',  n:'География', ic:'🌍', sub:'Материки, страны и Татарстан • 500 билетов', bg:'linear-gradient(135deg,#0d9488,#0f766e)' },
          { k:'soc',  n:'Обществознание', ic:'⚖️', sub:'Право, экономика и государство • 500 билетов', bg:'linear-gradient(135deg,#7c3aed,#5b21b6)' },
          { k:'info', n:'Информатика', ic:'💻', sub:'Алгоритмы, логика и код • 500 билетов', bg:'linear-gradient(135deg,#4f46e5,#3730a3)' }
        ];
        box.innerHTML = items.map(it => {
          const ok = dm[it.n] ? ' ✅' : '';
          return `<div onclick="v15OpenSubjectTickets('${it.k}','${it.n}')" style="background:${it.bg};border-radius:24px;padding:18px 20px;display:flex;align-items:center;gap:16px;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.35);cursor:pointer;">
            <div style="width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0;">${it.ic}</div>
            <div><div style="font-size:19px;font-weight:900;">${it.n}${ok}</div><div style="font-size:13px;opacity:0.9;margin-top:2px;">${it.sub}</div></div>
          </div>`;
        }).join('');
        lastCard.parentNode.insertBefore(box, lastCard.nextSibling);
      }
    }
  }, 450);
})();
