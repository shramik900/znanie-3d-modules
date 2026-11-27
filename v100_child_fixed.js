(function(){
  if (window.__v100Child) return;
  window.__v100Child = true;

  const ALL_SUBJS = [
    { k:'math', n:'Математика', ic:'📐', sub:'Арифметика, алгебра и геометрия • 1000 билетов', bg:'linear-gradient(135deg,#2563eb,#1d4ed8)', minG:1 },
    { k:'rus',  n:'Русский язык', ic:'✍️', sub:'Орфография, пунктуация и грамматика • 1000 билетов', bg:'linear-gradient(135deg,#059669,#047857)', minG:1 },
    { k:'lit',  n:'Литература', ic:'📖', sub:'Сказки, поэзия и классика ФГОС • 1000 билетов', bg:'linear-gradient(135deg,#d97706,#b45309)', minG:1 },
    { k:'env',  n:'Окружающий мир', ic:'🌍', sub:'Природа, космос и родной край • 1000 билетов', bg:'linear-gradient(135deg,#0d9488,#0f766e)', minG:1 },
    { k:'phys', n:'Физика', ic:'⚛️', sub:'Механика, оптика и электричество • 1000 билетов', bg:'linear-gradient(135deg,#7c3aed,#5b21b6)', minG:7 },
    { k:'chem', n:'Химия', ic:'🧪', sub:'Элементы, реакции и формулы • 1000 билетов', bg:'linear-gradient(135deg,#db2777,#9d174d)', minG:8 },
    { k:'bio',  n:'Биология', ic:'🧬', sub:'Растения, животные и человек • 1000 билетов', bg:'linear-gradient(135deg,#16a34a,#15803d)', minG:5 },
    { k:'hist', n:'История', ic:'🏛️', sub:'История России и Татарстана • 1000 билетов', bg:'linear-gradient(135deg,#ea580c,#c2410c)', minG:5 },
    { k:'geo',  n:'География', ic:'🗺️', sub:'Материки, океаны и регионы • 1000 билетов', bg:'linear-gradient(135deg,#0284c7,#0369a1)', minG:5 },
    { k:'soc',  n:'Обществознание', ic:'⚖️', sub:'Право, экономика и общество • 1000 билетов', bg:'linear-gradient(135deg,#4f46e5,#3730a3)', minG:6 },
    { k:'info', n:'Информатика', ic:'💻', sub:'Алгоритмы, логика и кодирование • 1000 билетов', bg:'linear-gradient(135deg,#0891b2,#155e75)', minG:5 },
    { k:'eng',  n:'Английский язык', ic:'🇬🇧', sub:'Слова, времена и грамматика • 1000 билетов', bg:'linear-gradient(135deg,#e11d48,#9f1239)', minG:2 },
    { k:'tat',  n:'Татарский язык', ic:'🕌', sub:'Татар теле һәм әдәбияты • 1000 билетов', bg:'linear-gradient(135deg,#10b981,#065f46)', minG:1 },
    { k:'obzr', n:'ОБЗР (Безопасность)', ic:'🛡️', sub:'ПДД, первая помощь и защита • 1000 билетов', bg:'linear-gradient(135deg,#dc2626,#991b1b)', minG:1 },
    { k:'art',  n:'ИЗО и Музыка', ic:'🎨', sub:'Живопись, композиторы и промыслы • 1000 билетов', bg:'linear-gradient(135deg,#c026d3,#86198f)', minG:1 },
    { k:'tech', n:'Технология и Экология', ic:'🛠️', sub:'Чертежи, труд и Красная книга • 1000 билетов', bg:'linear-gradient(135deg,#0f766e,#115e59)', minG:1 }
  ];

  function renderCleanSubjects(anchorEl) {
    let grid = document.getElementById('v100_subjects_grid');
    if (!grid) {
      grid = document.createElement('div');
      grid.id = 'v100_subjects_grid';
      grid.style.cssText = 'display:flex;flex-direction:column;gap:10px;padding:6px 12px 130px;box-sizing:border-box;width:100%;';
      anchorEl.parentElement.insertBefore(grid, anchorEl.nextSibling);
    }

    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    const maxG = Math.max.apply(null, grs);
    let hiddenSet = new Set();
    try {
      const pol = JSON.parse(localStorage.getItem('z3d_parent_policy') || '{}');
      if (Array.isArray(pol.hiddenSubj)) hiddenSet = new Set(pol.hiddenSubj);
    } catch (_) {}

    const visible = ALL_SUBJS.filter(s => maxG >= s.minG && !hiddenSet.has(s.k));
    const sig = visible.map(s => s.k).join(',');
    if (grid.dataset.sig === sig) return;
    grid.dataset.sig = sig;

    grid.innerHTML = visible.map(s => `
      <div onclick="v15OpenSubjectTickets('${s.k}','${s.n}')" style="background:${s.bg};border-radius:20px;padding:14px 16px;display:flex;align-items:center;gap:14px;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,0.35);cursor:pointer;">
        <div style="width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;">${s.ic}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:17px;font-weight:900;line-height:1.2;">${s.n}</div>
          <div style="font-size:12px;opacity:0.9;margin-top:2px;">${s.sub}</div>
        </div>
        <div style="font-size:20px;opacity:0.85;">›</div>
      </div>
    `).join('');
  }

  setInterval(() => {
    // 1. Стабилизируем положение плиток #v11_hub ровно один раз без прыжков
    const hub = document.getElementById('v11_hub');
    const redHdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /класс\s*•/i.test((d.textContent || '').trim()) && d.clientHeight >= 45 && d.clientHeight <= 105);
    if (hub && redHdr && redHdr.parentElement) {
      if (!hub.dataset.v100Stable) {
        hub.dataset.v100Stable = '1';
        redHdr.parentElement.insertBefore(hub, redHdr.nextSibling);
        hub.style.margin = '8px 10px';
      }
      // 2. Рендерим карточки предметов сразу под плитками, чтобы экран никогда не был пустым
      const inTicket = !!Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
      const grid = document.getElementById('v100_subjects_grid');
      if (inTicket) {
        if (grid) grid.style.display = 'none';
      } else {
        if (grid) grid.style.display = 'flex';
        renderCleanSubjects(hub);
      }
    }

    // 3. Очищаем обрезанный текст в красной шапке ("о Экзаме По всем" -> "Главная")
    if (redHdr) {
      Array.from(redHdr.querySelectorAll('span, div, b')).forEach(el => {
        if (el.children.length === 0 && /о Экзаме/i.test(el.textContent || '')) {
          el.textContent = el.textContent.replace(/о Экзаме[\s\S]*/i, 'Главная');
        }
      });
    }
  }, 300);
})();
