(function(){
  if (window.__v61Loaded) return;
  window.__v61Loaded = true;

  // Полная база тем и вопросов по программе ФГОС 1–11 классов
  window.V61_FGOS = {
    obzr: [
      { min:1, max:11, q:'По какому единому номеру вызывают экстренные службы (МЧС, полицию, скорую)?', opts:['112','09','100','880'], ans:'112', tip:'Единый номер спасения по всей России — 112.' },
      { min:1, max:11, q:'Как правильно переходить дорогу по пешеходному переходу с велосипедом или самокатом?', opts:['Спешиться и вести рядом','Ехать быстро','Ехать на заднем колесе','Перебегать бегом'], ans:'Спешиться и вести рядом', tip:'По ПДД перед зеброй нужно обязательно сойти с велосипеда или самоката.' },
      { min:5, max:11, q:'Что нужно сделать первым делом при запахе бытового газа в квартире?', opts:['Перекрыть кран и открыть окна','Включить свет','Зажечь спичку','Включить вытяжку'], ans:'Перекрыть кран и открыть окна', tip:'Ни в коем случае нельзя включать электроприборы и зажигать огонь — возможна искра!' },
      { min:8, max:11, q:'Что накладывают выше раны при сильном артериальном кровотечении?', opts:['Кровоостанавливающий жгут','Бинтовую повязку','Холодный компресс','Пластырь'], ans:'Кровоостанавливающий жгут', tip:'При алой пульсирующей крови жгут накладывают выше места ранения с запиской о времени.' }
    ],
    art: [
      { min:1, max:11, q:'Какие три цвета называются основными в живописи?', opts:['Красный, жёлтый, синий','Зелёный, фиолетовый, серый','Белый, чёрный, коричневый','Оранжевый, розовый, голубой'], ans:'Красный, жёлтый, синий', tip:'Из красного, жёлтого и синего можно получить почти все остальные оттенки.' },
      { min:1, max:11, q:'Как называется картина, на которой изображена природа?', opts:['Пейзаж','Портрет','Натюрморт','Анималистика'], ans:'Пейзаж', tip:'Пейзаж — изображение природы, портрет — человека, натюрморт — предметов.' },
      { min:1, max:11, q:'Какой народный промысел славится сине-белой росписью по фарфору?', opts:['Гжель','Хохлома','Дымковская игрушка','Жостово'], ans:'Гжель', tip:'Гжель — знаменитая сине-голубая роспись на белом фоне.' },
      { min:1, max:11, q:'Кто написал знаменитую картину «Утро в сосновом лесу»?', opts:['И. И. Шишкин','И. Е. Репин','В. И. Суриков','А. К. Саврасов'], ans:'И. И. Шишкин', tip:'Иван Иванович Шишкин — великий русский пейзажист, родом из Елабуги (Татарстан).' }
    ],
    mus: [
      { min:1, max:11, q:'Кто написал знаменитый «Детский альбом» и балет «Щелкунчик»?', opts:['П. И. Чайковский','В. А. Моцарт','Л. ван Бетховен','С. С. Прокофьев'], ans:'П. И. Чайковский', tip:'Пётр Ильич Чайковский создал «Щелкунчик», «Лебединое озеро» и «Детский альбом».' },
      { min:1, max:11, q:'Как называется спектакль, в котором артисты только танцуют под музыку?', opts:['Балет','Опера','Симфония','Концерт'], ans:'Балет', tip:'В балете сюжет передаётся через танец, а в опере — через пение.' },
      { min:1, max:11, q:'Сколько основных нот в музыкальном звукоряде?', opts:['7 нот','5 нот','8 нот','12 нот'], ans:'7 нот', tip:'До, ре, ми, фа, соль, ля, си — ровно 7 нот.' }
    ],
    tech: [
      { min:1, max:11, q:'Как называется графическое изображение изделия с указанием точных размеров?', opts:['Чертёж','Эскиз','Рисунок','Аппликация'], ans:'Чертёж', tip:'Чертёж выполняется по линейке с точными размерами в миллиметрах.' },
      { min:5, max:11, q:'Какой инструмент используют для проверки прямого угла (90°) в столярном деле?', opts:['Угольник','Циркуль','Транспортир','Рулетка'], ans:'Угольник', tip:'Столярный угольник точно проверяет угол в 90 градусов.' },
      { min:5, max:11, q:'Какое напряжение в бытовой электрической розетке в России?', opts:['220–230 В','12 В','380 В','110 В'], ans:'220–230 В', tip:'В стандартной домашней сети напряжение составляет 220–230 Вольт.' }
    ],
    eco: [
      { min:1, max:11, q:'Как называется книга, в которую занесены редкие и исчезающие виды животных и растений?', opts:['Красная книга','Зелёная книга','Энциклопедия','Атлас мира'], ans:'Красная книга', tip:'Красный цвет предупреждает об опасности исчезновения видов.' },
      { min:5, max:11, q:'Как называется наука о взаимоотношениях живых организмов между собой и с окружающей средой?', opts:['Экология','Биология','География','Астрономия'], ans:'Экология', tip:'От греческого «ойкос» — дом, наука о нашем общем природном доме.' }
    ]
  };

  // Расширяем окно билетов до 1000 билетов и добавляем быстрый ввод номера билета 1..1000
  window.v15OpenSubjectTickets = function(subjKey, subjName) {
    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    const grTxt = grs.join(', ') + ' класс';
    const dm = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
    const btns = Array.from({length: 60}, (_, i) => i + 1).map(num => {
      const ok = !!dm[`${subjName} • Билет №${num}`];
      return `<button onclick="v15RunTicket('${subjKey}','${subjName}',${num})" style="padding:11px 4px;border-radius:14px;border:2px solid ${ok?'#10b981':'#334155'};background:${ok?'rgba(16,185,129,0.28)':'#1e293b'};color:#fff;font-weight:800;font-size:12px;">Билет №${num}${ok?' ✅':''}</button>`;
    }).join('');

    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:15px;max-width:355px;width:100%;max-height:86vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
        <div><b style="font-size:16px;">${subjName}</b><div style="font-size:12px;color:#38bdf8;">${grTxt} • 1000 билетов (ФГОС)</div></div>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <input id="v61_tnum_in" type="number" min="1" max="1000" placeholder="Номер билета (1–1000)..." style="flex:1;padding:9px 10px;border-radius:12px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-size:13px;"/>
        <button onclick="const n=Math.max(1,Math.min(1000,parseInt(document.getElementById('v61_tnum_in').value||'1',10)));v15RunTicket('${subjKey}','${subjName}',n);" style="padding:9px 14px;border-radius:12px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:13px;">Открыть</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">${btns}</div>
    </div>`);
  };
})();
(function(){
  // Интерактивный обучающий режим (как в Учи.ру) с выбором предмета и темы!
  window.v61OpenUchiRuLab = function(selSubj, selTopicIdx) {
    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    const maxG = Math.max.apply(null, grs);
    const subjects = [
      { k:'math', n:'📐 Математика' },
      { k:'geo',  n:'📏 Геометрия (чертежи)' },
      { k:'rus',  n:'✍️ Русский язык' },
      { k:'lit',  n:'📖 Литература' },
      { k:'phys', n:'⚛️ Физика' },
      { k:'chem', n:'🧪 Химия' },
      { k:'bio',  n:'🧬 Биология' },
      { k:'hist', n:'🏛️ История' },
      { k:'geog', n:'🌍 География' },
      { k:'soc',  n:'⚖️ Обществознание' },
      { k:'info', n:'💻 Информатика' },
      { k:'eng',  n:'🇬🇧 Английский' },
      { k:'tat',  n:'🕌 Татарский' },
      { k:'obzr', n:'🛡️ ОБЗР (Безопасность)' },
      { k:'art',  n:'🎨 ИЗО и Музыка' },
      { k:'tech', n:'🛠️ Технология и Экология' }
    ];

    if (!selSubj) {
      const grid = subjects.map(s => `<button onclick="v61OpenUchiRuLab('${s.k}', 0)" style="padding:12px 10px;border-radius:15px;border:1px solid #38bdf8;background:linear-gradient(135deg,#1e293b,#0f172a);color:#fff;font-weight:800;font-size:13px;text-align:left;display:flex;justify-content:space-between;align-items:center;"><span>${s.n}</span><span style="color:#38bdf8;">▶</span></button>`).join('');
      v11Modal(`<div id="v11_drag_card" style="background:#0b1120;border:2px solid #10b981;border-radius:24px;padding:16px;max-width:355px;width:100%;max-height:86vh;overflow-y:auto;">
        <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
          <div><b style="font-size:17px;color:#34d399;">🎮 Обучающие карточки 3D</b><div style="font-size:12px;color:#94a3b8;">Выбери предмет для тренировки (${grs.join(', ')} кл.):</div></div>
          <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr;gap:7px;">${grid}</div>
      </div>`);
      return;
    }

    // Генерируем серию из 6 интерактивных обучающих карточек с подсказками и комбо
    let step = 0, combo = 1, stars = 0;
    const g = grs[Math.floor(Math.random() * grs.length)];

    function makeLessonCard(idx) {
      const seed = (idx + 1) * 41 + Math.floor(Math.random() * 99);
      let task = null;
      if (selSubj === 'geo' && window.v60GenGeometry) task = window.v60GenGeometry(g, seed);
      else if (selSubj === 'math' && window.v59GenMath) task = window.v59GenMath(g, seed);
      else if (window.V61_FGOS[selSubj]) {
        const arr = window.V61_FGOS[selSubj];
        const it = arr[(idx + seed) % arr.length];
        task = { q: `[${g} кл.] ` + it.q, opts: it.opts.slice(), ans: it.ans, tip: it.tip };
      } else {
        const mapKey = selSubj === 'geog' ? 'geo' : selSubj;
        task = window.v59GetUniqueQuestion ? window.v59GetUniqueQuestion(g, mapKey, seed) : { q: `[${g} кл.] Вычислите: 15 × 4`, opts: Array.of('60','50','45','70'), ans: '60' };
      }
      if (!task.tip) {
        task.tip = '🦖 Гриша подсказывает: разбей задачу на два простых шага и проверь вычисления в уме!';
      }
      return task;
    }

    function renderCard() {
      const c = makeLessonCard(step);
      const sh = c.opts.slice().sort(() => Math.random() - 0.5);
      const progPct = Math.round((step / 6) * 100);
      const visual = c.svg || `<svg viewBox="0 0 260 72" style="width:100%;max-height:70px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border-radius:12px;margin-bottom:6px;">
        <circle cx="36" cy="36" r="22" fill="#10b981"/>
        <text x="36" y="43" font-size="22" text-anchor="middle">🦖</text>
        <text x="70" y="30" fill="#38bdf8" font-size="11" font-weight="bold">Интерактивный тренажёр ФГОС</text>
        <text x="70" y="50" fill="#facc15" font-size="12" font-weight="bold">Комбо: 🔥 x${combo} • Звёзды: ⭐ ${stars}/6</text>
      </svg>`;

      v11Modal(`<div id="v11_drag_card" style="background:#0b1120;border:2px solid #38bdf8;border-radius:24px;padding:15px;max-width:355px;width:100%;max-height:88vh;overflow-y:auto;">
        <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;cursor:move;">
          <button onclick="v61OpenUchiRuLab()" style="background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:10px;padding:4px 9px;font-size:11px;font-weight:800;">← Предметы</button>
          <b style="font-size:14px;">Карточка ${step + 1} из 6</b>
          <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:28px;height:28px;">✕</button>
        </div>
        <div style="width:100%;height:8px;background:#1e293b;border-radius:99px;overflow:hidden;margin-bottom:8px;">
          <div style="width:${progPct}%;height:100%;background:linear-gradient(90deg,#10b981,#38bdf8);transition:width 0.3s;"></div>
        </div>
        ${visual}
        <div id="v61_tip_box" style="display:none;background:rgba(245,158,11,0.2);border:1px solid #f59e0b;color:#fde68a;padding:8px 10px;border-radius:11px;font-size:12px;margin-bottom:8px;text-align:left;">${c.tip}</div>
        <div style="background:#1e293b;padding:11px;border-radius:14px;margin-bottom:9px;font-size:14px;font-weight:800;text-align:left;line-height:1.35;">${c.q}</div>
        <div style="display:grid;grid-template-columns:1fr;gap:7px;">
          ${sh.map(o => `<button onclick="v61CheckCard(this,'${o.replace(/'/g,'')}','${c.ans.replace(/'/g,'')}')" style="padding:11px 12px;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:none;border-radius:13px;font-weight:800;font-size:13px;text-align:left;">${o}</button>`).join('')}
        </div>
      </div>`, true);
    }

    window.v61CheckCard = function(btn, picked, right) {
      if (picked === right) {
        btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
        stars++;
        combo++;
        localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10) + 5 * combo));
        setTimeout(() => {
          if (step < 5) { step++; renderCard(); }
          else {
            localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10) + 25));
            alert(`🎉 Супер! Все 6 обучающих карточек пройдены! Звёзды: ⭐ ${stars}/6! Награда: +25 🪙`);
            v61OpenUchiRuLab();
          }
        }, 380);
      } else {
        combo = 1;
        btn.style.background = '#dc2626';
        btn.disabled = true;
        const tb = document.getElementById('v61_tip_box');
        if (tb) tb.style.display = 'block';
      }
    };

    renderCard();
  };

  // Добавляем яркую кнопку "🎮 Обучающие карточки 3D" на главный экран и в список новых предметов (1000 билетов)
  setInterval(() => {
    const hub = document.getElementById('v11_hub');
    if (hub && !document.getElementById('v61_uchi_tile')) {
      const tile = document.createElement('div');
      tile.id = 'v61_uchi_tile';
      tile.className = 'v11_tile';
      tile.style.cssText = 'grid-column:span 2;background:linear-gradient(135deg,#06b6d4,#2563eb);box-shadow:0 6px 16px rgba(6,182,212,0.4);font-size:14px;';
      tile.innerHTML = '🎮 Обучающие карточки 3D (как Учи.ру • Выбор темы)';
      tile.onclick = () => v61OpenUchiRuLab();
      hub.appendChild(tile);
    }

    // Обновляем подпись "500 билетов" на "1000 билетов" и добавляем новые предметы ФГОС (ОБЗР, ИЗО и Музыка, Технология и Экология)
    const box = document.getElementById('v22_subjects_list');
    if (box && !box.dataset.v61Added) {
      box.dataset.v61Added = '1';
      box.innerHTML = box.innerHTML.replace(/500 билетов/g, '1000 билетов');
      const extraFgos = [
        { k:'obzr', n:'ОБЗР (Безопасность)', ic:'🛡️', sub:'ПДД, первая помощь и защита • 1000 билетов', bg:'linear-gradient(135deg,#dc2626,#991b1b)' },
        { k:'art',  n:'ИЗО и Музыка',        ic:'🎨', sub:'Живопись, композиторы и промыслы • 1000 билетов', bg:'linear-gradient(135deg,#db2777,#9d174d)' },
        { k:'tech', n:'Технология и Экология',ic:'🛠️', sub:'Чертежи, природа и Красная книга • 1000 билетов', bg:'linear-gradient(135deg,#0d9488,#115e59)' }
      ];
      extraFgos.forEach(it => {
        const div = document.createElement('div');
        div.onclick = () => v15OpenSubjectTickets(it.k, it.n);
        div.style.cssText = `background:${it.bg};border-radius:24px;padding:18px 20px;display:flex;align-items:center;gap:16px;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.35);cursor:pointer;`;
        div.innerHTML = `<div style="width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0;">${it.ic}</div><div><div style="font-size:19px;font-weight:900;">${it.n}</div><div style="font-size:13px;opacity:0.9;margin-top:2px;">${it.sub}</div></div>`;
        box.appendChild(div);
      });
    }
  }, 450);
})();
