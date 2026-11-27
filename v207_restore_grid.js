(function(){
  if (window.__v208GridFix) return;
  window.__v208GridFix = true;

  const css = document.createElement('style');
  css.textContent = `
    #v11_hub, #v100_subjects_grid, #v208_forced_grid {
      display: flex !important;
      visibility: visible !important;
      opacity: 1 !important;
    }
    #v11_hub {
      display: grid !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);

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
    { k:'obzr', n:'ОБЗР (Безопасность)', d:'ПДД, первая помощь и защита • 1000 билетов', c:'#b91c1c', ic:'🛡️' },
    { k:'art', n:'ИЗО и Музыка', d:'Живопись, композиторы и ритм • 1000 билетов', c:'#c026d3', ic:'🎨' },
    { k:'tech', n:'Технология', d:'Труд, моделирование и проекты • 1000 билетов', c:'#475569', ic:'🛠️' }
  ];

  setInterval(() => {
    const oldGrid = document.getElementById('v100_subjects_grid');
    if (oldGrid && oldGrid.getBoundingClientRect().height > 150) return;
    if (document.getElementById('v208_forced_grid')) return;

    const leaf = Array.from(document.querySelectorAll('div, p, h2, h3')).find(el => el.children.length === 0 && /Выбери школьный предмет/i.test((el.textContent || '').trim()));
    if (!leaf) return;

    const grid = document.createElement('div');
    grid.id = 'v208_forced_grid';
    grid.style.cssText = 'display:flex;flex-direction:column;gap:10px;padding:12px 12px 120px;width:100%;box-sizing:border-box;position:relative;z-index:50;';
    grid.innerHTML = SUBJS.map(s => `
      <button type="button" onclick="if(window.v102OpenTickets)v102OpenTickets('${s.k}','${s.n}');else if(window.v15RunTicket)v15RunTicket('${s.k}','${s.n}',1);" style="display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border-radius:18px;border:1px solid rgba(255,255,255,0.28);background:${s.c};color:#fff;text-align:left;box-shadow:0 4px 12px rgba(0,0,0,0.35);">
        <div style="width:42px;height:42px;border-radius:12px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;flex-shrink:0;">${s.ic}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:16px;font-weight:900;">${s.n}</div>
          <div style="font-size:11px;opacity:0.92;margin-top:2px;">${s.d}</div>
        </div>
        <span style="font-size:20px;opacity:0.85;">›</span>
      </button>
    `).join('');
    leaf.insertAdjacentElement('afterend', grid);
  }, 250);
})();
