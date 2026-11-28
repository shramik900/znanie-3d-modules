(function(){
  if (window.__v242Cards) return;
  window.__v242Cards = true;

  const TILES = [
    { t: '📸 Школа • Фото-ДЗ', c: 'linear-gradient(135deg,#2563eb,#1d4ed8)', fn: "if(window.v43OpenPhotoHw)v43OpenPhotoHw();else{var i=document.createElement('input');i.type='file';i.accept='image/*';i.capture='environment';i.click();}" },
    { t: '🎒 Рюкзак и Таймер', c: 'linear-gradient(135deg,#d97706,#b45309)', fn: "if(window.v11OpenBackpack)v11OpenBackpack();" },
    { t: '⭐ Урок дня (10 карт.)', c: 'linear-gradient(135deg,#059669,#047857)', fn: "if(window.v58StartDailyLesson)v58StartDailyLesson();" },
    { t: '📋 Задачи дня', c: 'linear-gradient(135deg,#7c3aed,#6d28d9)', fn: "if(window.v58StartDailyLesson)v58StartDailyLesson();" },
    { t: '🎮 Обучающие карточки 3D', c: 'linear-gradient(135deg,#0284c7,#0369a1)', fn: "if(window.v34OpenCardsTrainer)v34OpenCardsTrainer();" },
    { t: '⛰️ Олимпиада РТ', c: 'linear-gradient(135deg,#dc2626,#b91c1c)', fn: "if(window.v64OpenOlympFull)v64OpenOlympFull('everest');" }
  ];

  const SUBJS = [
    { k:'math', n:'Математика', d:'Арифметика, алгебра и геометрия • 1000 билетов', c:'#1d4ed8', ic:'123' },
    { k:'rus', n:'Русский язык', d:'Орфография, пунктуация и грамматика • 1000 билетов', c:'#047857', ic:'Ая' },
    { k:'lit', n:'Литература', d:'Сказки, поэзия и классика ФГОС • 1000 билетов', c:'#b45309', ic:'📖' },
    { k:'env', n:'Окружающий мир', d:'Природа, космос и родной край • 1000 билетов', c:'#0f766e', ic:'🌍' },
    { k:'eng', n:'Английский язык', d:'Слова, времена и грамматика • 1000 билетов', c:'#be123c', ic:'🇬🇧' },
    { k:'tat', n:'Татарский язык', d:'Татар теле һәм әдәбияты • 1000 билетов', c:'#15803d', ic:'🕌' },
    { k:'phys', n:'Физика', d:'Механика, электричество и оптика • 1000 билетов', c:'#4338ca', ic:'⚛️' },
    { k:'chem', n:'Химия', d:'Элементы, реакции и формулы • 1000 билетов', c:'#6d28d9', ic:'🧪' },
    { k:'bio', n:'Биология', d:'Растения, животные и человек • 1000 билетов', c:'#059669', ic:'🧬' },
    { k:'hist', n:'История', d:'История России и мира • 1000 билетов', c:'#92400e', ic:'🏛️' },
    { k:'geo', n:'География', d:'Материки, океаны и страны • 1000 билетов', c:'#0369a1', ic:'🗺️' },
    { k:'soc', n:'Обществознание', d:'Человек, право и экономика • 1000 билетов', c:'#7e22ce', ic:'⚖️' },
    { k:'info', n:'Информатика', d:'Алгоритмы, логика и ПК • 1000 билетов', c:'#0284c7', ic:'💻' },
    { k:'obzr', n:'ОБЗР (безопасность)', d:'ПДД, первая помощь и защита • 1000 билетов', c:'#b91c1c', ic:'🛡️' },
    { k:'art', n:'ИЗО и Музыка', d:'Живопись, композиторы и ритм • 1000 билетов', c:'#c026d3', ic:'🎨' },
    { k:'tech', n:'Технология и Экология', d:'Труд, моделирование и природа • 1000 билетов', c:'#475569', ic:'🛠️' }
  ];

  function renderCleanCards() {
    const isParent = !!document.getElementById('v200_pult_card') || /Пульт 3D PRO|Подробный лог билетов/i.test((document.body ? document.body.innerText : '').slice(0, 300));
    if (isParent) return;

    const existing = document.getElementById('v242_main_cards');
    if (existing && existing.getBoundingClientRect().height > 200) return;

    const leaf = Array.from(document.querySelectorAll('div, p, h2, h3')).find(el => el.children.length === 0 && /Выбери школьный предмет/i.test((el.textContent || '').trim()));
    if (!leaf || !leaf.parentElement) return;

    const box = existing || document.createElement('div');
    box.id = 'v242_main_cards';
    box.style.cssText = 'width:100%;box-sizing:border-box;padding:10px 12px 120px;display:flex;flex-direction:column;gap:10px;';

    const tilesGrid = document.createElement('div');
    tilesGrid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:4px;';
    tilesGrid.innerHTML = TILES.map(t => `<button type="button" onclick="${t.fn}" style="padding:11px 8px;border-radius:15px;border:1px solid rgba(255,255,255,0.28);background:${t.c};color:#fff;font-weight:900;font-size:12px;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,0.35);">${t.t}</button>`).join('');
    box.appendChild(tilesGrid);

    SUBJS.forEach(s => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v242_subj_card';
      btn.style.cssText = `display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border-radius:19px;border:1px solid rgba(255,255,255,0.28);background:${s.c};color:#fff;text-align:left;box-shadow:0 6px 16px rgba(0,0,0,0.4);`;
      btn.innerHTML = `<div style="width:42px;height:42px;border-radius:12px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;flex-shrink:0;">${s.ic}</div><div style="flex:1;min-width:0;"><div style="font-size:16px;font-weight:900;">${s.n}</div><div style="font-size:11px;opacity:0.92;margin-top:2px;">${s.d}</div></div><span style="font-size:20px;opacity:0.85;">›</span>`;
      btn.onclick = () => {
        window.__activeSubjectKey = s.k;
        window.__activeSubjectName = s.n;
        if (typeof window.v15RunTicket === 'function') window.v15RunTicket(s.k, s.n, 1);
      };
      box.appendChild(btn);
    });

    if (!existing) leaf.insertAdjacentElement('afterend', box);
  }

  setInterval(renderCleanCards, 200);
})();
