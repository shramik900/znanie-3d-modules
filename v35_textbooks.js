(function(){
  if (window.__v35Loaded) return;
  window.__v35Loaded = true;

  // Полные оглавления школьных учебников по классам (1-4, 5-6, 7-9, 10-11 кл.)
  window.V35_BOOKS = {
    math: {
      low: [
        { id: 'all', name: '📚 Все главы учебника (микс)' },
        { id: 'num', name: '🔢 §1. Числа и разряды' },
        { id: 'add', name: '➕ §2. Сложение и вычитание' },
        { id: 'mul', name: '✖️ §3. Таблица умножения и деления' },
        { id: 'geo', name: '📐 §4. Периметр и площадь фигур' },
        { id: 'mov', name: '🚂 §5. Задачи на движение и время' }
      ],
      mid: [
        { id: 'all', name: '📚 Все главы учебника (микс)' },
        { id: 'frc', name: '🍰 §1. Обыкновенные и десятичные дроби' },
        { id: 'prc', name: '💯 §2. Проценты и пропорции' },
        { id: 'alg', name: '⚖️ §3. Линейные уравнения и модули' },
        { id: 'geo', name: '📐 §4. Треугольники, углы и окружность' },
        { id: 'deg', name: '🚀 §5. Степени и многочлены' }
      ],
      hi: [
        { id: 'all', name: '📚 Все главы учебника (микс)' },
        { id: 'alg', name: '⚖️ §1. Квадратные и рациональные уравнения' },
        { id: 'fun', name: '📈 §2. Логарифмы и показательные функции' },
        { id: 'trg', name: '🌀 §3. Тригонометрия (sin, cos, tg)' },
        { id: 'der', name: '📉 §4. Производная и исследование функций' },
        { id: 'geo', name: '🧊 §5. Планиметрия и Стереометрия (ЕГЭ)' }
      ]
    },
    rus: {
      low: [
        { id: 'all', name: '📚 Все главы учебника (микс)' },
        { id: 'fon', name: '🔤 §1. Звуки и буквы, жи-ши, ча-ща' },
        { id: 'kor', name: '🌱 §2. Безударные гласные в корне слова' },
        { id: 'prt', name: '🏷️ §3. Части речи (сущ., прил., глагол)' },
        { id: 'snt', name: '✍️ §4. Главные члены предложения' }
      ],
      mid: [
        { id: 'all', name: '📚 Все главы учебника (микс)' },
        { id: 'orf', name: '🌱 §1. Чередующиеся гласные (гор/гар, кос/кас)' },
        { id: 'pre', name: '🚪 §2. Правописание приставок ПРЕ- и ПРИ-' },
        { id: 'par', name: '⚡ §3. Причастие и деепричастие' },
        { id: 'nn',  name: '🔠 §4. Правописание Н и НН в разных частях речи' },
        { id: 'sin', name: '🔗 §5. Словосочетание и простое предложение' }
      ],
      hi: [
        { id: 'all', name: '📚 Все главы учебника (микс)' },
        { id: 'udr', name: '🗣️ §1. Орфоэпия и нормы ударения (ЕГЭ №4)' },
        { id: 'par', name: '📖 §2. Паронимы и лексические нормы (ЕГЭ №5)' },
        { id: 'orf', name: '✍️ §3. Орфография корней, приставок и Н/НН' },
        { id: 'sin', name: '🔗 §4. Сложноподчинённые и бессоюзные предложения' },
        { id: 'grm', name: '⚖️ §5. Синтаксические нормы речи (ЕГЭ №8)' }
      ]
    },
    lit: {
      low: [
        { id: 'all', name: '📚 Все разделы хрестоматии' },
        { id: 'skz', name: '👑 §1. Русские народные и авторские сказки' },
        { id: 'bsn', name: '🦊 §2. Басни И. А. Крылова' },
        { id: 'pri', name: '🌿 §3. Стихи о родной природе' }
      ],
      mid: [
        { id: 'all', name: '📚 Все разделы учебника' },
        { id: 'psh', name: '✒️ §1. Повести и поэмы А. С. Пушкина' },
        { id: 'lrm', name: '⛰️ §2. Творчество М. Ю. Лермонтова («Мцыри»)' },
        { id: 'gog', name: '🎭 §3. Произведения Н. В. Гоголя («Тарас Бульба», «Ревизор»)' },
        { id: 'teo', name: '🪶 §4. Роды литературы и стихотворные размеры' }
      ],
      hi: [
        { id: 'all', name: '📚 Все разделы учебника (ЕГЭ)' },
        { id: 'cls', name: '📖 §1. Романы XIX века (Достоевский, Толстой, Тургенев)' },
        { id: 'drm', name: '🎭 §2. Русская драматургия (Островский, Чехов)' },
        { id: 'sil', name: '🌙 §3. Поэзия Серебряного века' },
        { id: 'teo', name: '🪶 §4. Тропы и средства выразительности (ЕГЭ)' }
      ]
    },
    phys: {
      low: [
        { id: 'all', name: '📚 Все главы учебника' },
        { id: 'meh', name: '⚙️ §1. Механическое движение, масса и сила' },
        { id: 'dav', name: '🎈 §2. Давление твёрдых тел, жидкостей и газов' },
        { id: 'wrk', name: '⚡ §3. Работа, мощность и энергия' }
      ],
      mid: [
        { id: 'all', name: '📚 Все главы учебника' },
        { id: 'meh', name: '⚙️ §1. Механическое движение, масса и сила' },
        { id: 'dav', name: '🎈 §2. Давление и закон Архимеда' },
        { id: 'ter', name: '🌡️ §3. Тепловые явления и агрегатные состояния' },
        { id: 'elc', name: '⚡ §4. Электрический ток и закон Ома' }
      ],
      hi: [
        { id: 'all', name: '📚 Все главы учебника (ЕГЭ)' },
        { id: 'meh', name: '🚀 §1. Кинематика, динамика и законы Ньютона' },
        { id: 'mkt', name: '🌡️ §2. Молекулярная физика и термодинамика' },
        { id: 'elc', name: '⚡ §3. Электродинамика и магнетизм' },
        { id: 'opt', name: '🔭 §4. Оптика, квантовая физика и астрономия' }
      ]
    }
  };
})();
(function(){
  const B = window.V35_BOOKS;
  B.chem = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'tbl', name:'⚛️ §1. Вещества, атомы и таблица Менделеева' }, { id:'frm', name:'🧪 §2. Валентность и химические формулы' }],
    mid: [{ id:'all', name:'📚 Все главы учебника' }, { id:'tbl', name:'⚛️ §1. Периодический закон и строение атома' }, { id:'frm', name:'🧪 §2. Оксиды, кислоты, основания и соли' }, { id:'rea', name:'🔥 §3. Типы химических реакций и растворы' }],
    hi:  [{ id:'all', name:'📚 Все главы учебника (ЕГЭ)' }, { id:'org', name:'🧬 §1. Органическая химия (углеводороды, спирты)' }, { id:'frm', name:'🧪 §2. Неорганическая химия и электролиз' }, { id:'rea', name:'🔥 §3. Скорость реакций и химическое равновесие' }]
  };
  B.bio = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'bot', name:'🌿 §1. Царство растений и грибов' }, { id:'zoo', name:'🐾 §2. Мир животных и природа' }],
    mid: [{ id:'all', name:'📚 Все главы учебника' }, { id:'bot', name:'🌿 §1. Ботаника и строение растений' }, { id:'zoo', name:'🐾 §2. Зоология: беспозвоночные и позвоночные' }, { id:'ana', name:'🫀 §3. Анатомия и здоровье человека' }],
    hi:  [{ id:'all', name:'📚 Все главы учебника (ЕГЭ)' }, { id:'cel', name:'🔬 §1. Цитология: строение клетки и обмен веществ' }, { id:'gen', name:'🧬 §2. Генетика, законы Менделя и селекция' }, { id:'evo', name:'🌍 §3. Эволюция и экология' }]
  };
  B.hist = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'old', name:'🏰 §1. Древняя Русь и первые князья' }, { id:'tat', name:'🕌 §2. История родного края и Татарстана' }],
    mid: [{ id:'all', name:'📚 Все главы учебника' }, { id:'old', name:'🏰 §1. Русь в IX–XVI веках' }, { id:'imp', name:'👑 §2. Российская империя в XVII–XIX веках' }, { id:'tat', name:'🕌 §3. Волжская Булгария и Казанское ханство' }],
    hi:  [{ id:'all', name:'📚 Все главы учебника (ЕГЭ)' }, { id:'imp', name:'👑 §1. Россия в XIX веке: реформы и войны' }, { id:'xx',  name:'🏛️ §2. Россия и СССР в XX веке' }, { id:'mod', name:'🇷🇺 §3. Современная Россия и Республика Татарстан' }]
  };
  B.geo = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'mat', name:'🌍 §1. Материки, океаны и стороны света' }, { id:'tat', name:'🏞️ §2. Природа России и Татарстана' }],
    mid: [{ id:'all', name:'📚 Все главы учебника' }, { id:'mat', name:'🌍 §1. Литосфера, атмосфера и гидросфера' }, { id:'rus', name:'🇷🇺 §2. Физическая география России' }, { id:'tat', name:'🏞️ §3. География Республики Татарстан' }],
    hi:  [{ id:'all', name:'📚 Все главы учебника (ЕГЭ)' }, { id:'cap', name:'🗺️ §1. Политическая карта, страны и столицы' }, { id:'eco', name:'🏭 §2. Мировое хозяйство и ресурсы' }, { id:'rus', name:'🇷🇺 §3. Регионы России и Поволжье' }]
  };
  B.soc = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'law', name:'⚖️ §1. Правила общества и права ребёнка' }],
    mid: [{ id:'all', name:'📚 Все главы учебника' }, { id:'soc', name:'👥 §1. Человек, семья и общество' }, { id:'eco', name:'💰 §2. Основы экономики и бюджета' }, { id:'law', name:'⚖️ §3. Закон и правопорядок' }],
    hi:  [{ id:'all', name:'📚 Все главы учебника (ЕГЭ)' }, { id:'law', name:'⚖️ §1. Конституция РФ и отрасли права' }, { id:'eco', name:'💰 §2. Рыночная экономика, налоги и банки' }, { id:'pol', name:'🏛️ §3. Политика и социальные отношения' }]
  };
  B.info = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'net', name:'💻 §1. Устройство компьютера и безопасность' }, { id:'alg', name:'🤖 §2. Алгоритмы и исполнители' }],
    mid: [{ id:'all', name:'📚 Все главы учебника' }, { id:'sys', name:'🔢 §1. Системы счисления и измерение информации' }, { id:'alg', name:'💻 §2. Алгоритмизация и программирование' }, { id:'net', name:'🌐 §3. Компьютерные сети и HTML' }],
    hi:  [{ id:'all', name:'📚 Все главы учебника (ЕГЭ)' }, { id:'sys', name:'🔢 §1. Кодирование информации и алгебра логики' }, { id:'alg', name:'💻 §2. Программирование (Python) и массивы' }, { id:'db',  name:'📊 §3. Базы данных и информационная безопасность' }]
  };
  B.eng = {
    low: [{ id:'all', name:'📚 Все разделы учебника' }, { id:'lex', name:'🍎 §1. Базовая лексика (семья, школа, цвета)' }, { id:'grm', name:'🔤 §2. Глагол to be, артикли и числа' }],
    mid: [{ id:'all', name:'📚 Все разделы учебника' }, { id:'grm', name:'⏳ §1. Времена Present, Past и Future Simple' }, { id:'lex', name:'🗣️ §2. Лексика и перевод текстов' }, { id:'mod', name:'🔑 §3. Модальные глаголы и предлоги' }],
    hi:  [{ id:'all', name:'📚 Все разделы учебника (ЕГЭ)' }, { id:'cnd', name:'🎓 §1. Conditionals (условные предложения) и Passive' }, { id:'wrd', name:'🧩 §2. Словообразование и фразовые глаголы' }, { id:'lex', name:'🗣️ §3. Лексика и грамматика формата ЕГЭ' }]
  };
  B.tat = {
    low: [{ id:'all', name:'📚 Дәреслекнең барлык бүлекләре' }, { id:'lex', name:'💬 §1. Сүзлек: гаилә, мәктәп, табигать' }, { id:'fon', name:'🔤 §2. Татар хәрефләре һәм авазлары' }],
    mid: [{ id:'all', name:'📚 Дәреслекнең барлык бүлекләре' }, { id:'grm', name:'📝 §1. Исем һәм килешләр (падежи)' }, { id:'vrb', name:'⏳ §2. Фигыль заманнары (времена глагола)' }, { id:'lit', name:'📖 §3. Габдулла Тукай иҗаты' }],
    hi:  [{ id:'all', name:'📚 Дәреслекнең барлык бүлекләре' }, { id:'grm', name:'📝 §1. Морфология, сингармонизм һәм басым' }, { id:'sin', name:'🔗 §2. Синтаксис һәм җөмлә кисәкләре' }, { id:'lit', name:'📖 §3. Татар классик әдәбияты (Г. Тукай, М. Җәлил)' }]
  };
  B.sci = {
    low: [{ id:'all', name:'📚 Все главы учебника' }, { id:'cos', name:'🪐 §1. Земля, Солнце и планеты' }, { id:'ana', name:'🫀 §2. Организм человека и здоровье' }, { id:'pri', name:'🌿 §3. Природа и материки Земли' }],
    mid: B.phys.mid,
    hi:  B.phys.hi
  };

  // Подключаем оглавления учебников по выбранному классу к окну выбора темы при нажатии на предмет
  window.v34OpenDirPicker = function(subjKey, subjTitle, onChosen) {
    const grs = window.v11GetGrades ? v11GetGrades() : new Array(9);
    const maxG = Math.max.apply(null, grs);
    const tier = maxG <= 4 ? 'low' : (maxG <= 8 ? 'mid' : 'hi');
    const pack = window.V35_BOOKS[subjKey] || window.V35_BOOKS.math;
    const dirs = pack[tier] || pack.mid;
    const cur = window.v34GetDir ? v34GetDir(subjKey) : 'all';

    const listHtml = dirs.map(d => {
      const on = (d.id === cur);
      return `<button onclick="v34PickDirAndGo('${subjKey}','${d.id}')" style="width:100%;padding:12px 13px;border-radius:14px;border:2px solid ${on?'#38bdf8':'#334155'};background:${on?'linear-gradient(135deg,#2563eb,#1d4ed8)':'#1e293b'};color:#fff;font-weight:800;font-size:13px;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span>${d.name}</span><span style="flex-shrink:0;">${on?'✅':'›'}</span>
      </button>`;
    }).join('');

    window.__v34AfterPick = onChosen || null;
    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:16px;max-width:350px;width:100%;max-height:85vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
        <div><b style="font-size:16px;">📖 ${subjTitle} (${grs.join(', ')} кл.)</b><div style="font-size:12px;color:#38bdf8;">Выбери тему из школьного учебника:</div></div>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">${listHtml}</div>
    </div>`);
  };
})();
(function(){
  // v36.0: Смена названия семейного чата у ребёнка прямо из шапки чата
  window.v36OpenRenameChat = function() {
    const cur = localStorage.getItem('z3d_kid_chat_title') || 'Гаилә';
    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:18px;max-width:320px;width:100%;text-align:center;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;cursor:move;">
        <b>✏️ Название чата</b>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button>
      </div>
      <input id="v36_chat_name_in" value="${cur.replace(/"/g, '&quot;')}" placeholder="Введи название чата..." style="width:100%;padding:11px;border-radius:12px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-size:15px;font-weight:700;text-align:center;box-sizing:border-box;margin-bottom:12px;"/>
      <button onclick="v36SaveChatName()" style="width:100%;padding:12px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:14px;font-weight:900;font-size:14px;">✅ Сохранить</button>
    </div>`);
  };

  window.v36SaveChatName = function() {
    const inp = document.getElementById('v36_chat_name_in');
    const val = (inp ? inp.value : '').trim();
    if (!val) return;
    localStorage.setItem('z3d_kid_chat_title', val);
    v11Close();
  };

  setInterval(() => {
    const cm = document.getElementById('kid_chat_modal');
    if (!cm || cm.style.display === 'none') return;
    const savedTitle = localStorage.getItem('z3d_kid_chat_title') || 'Гаилә';
    // Находим элемент заголовка в шапке чата ребёнка
    const hdrTitle = Array.from(cm.querySelectorAll('b, div, span')).find(el => {
      if (el.children.length > 0) return false;
      const t = (el.textContent || '').trim();
      return (t === 'Гаилә' || t === 'Гаилә ✏️' || el.dataset.v36Title === '1');
    });
    if (hdrTitle) {
      hdrTitle.dataset.v36Title = '1';
      const targetTxt = savedTitle + ' ✏️';
      if (hdrTitle.textContent !== targetTxt) hdrTitle.textContent = targetTxt;
      hdrTitle.style.cursor = 'pointer';
      if (!hdrTitle.dataset.v36Hook) {
        hdrTitle.dataset.v36Hook = '1';
        hdrTitle.onclick = () => v36OpenRenameChat();
      }
    }
  }, 400);
})();
