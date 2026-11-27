(function(){
  if (window.__v220Three) return;
  window.__v220Three = true;

  // 1. Убираем лишние кнопки и карточки шлюзов (оставляем только штатную плашку онлайн)
  const hideGwCss = document.createElement('style');
  hideGwCss.textContent = `
    #v116_top_gw_pill, #v211_kid_hdr_gw, #v211_par_gw_btn, #v212_p_gw {
      display: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(hideGwCss);

  setInterval(() => {
    // Прячем карточку "Шлюзы связи и Код" на Пульте родителя
    Array.from(document.querySelectorAll('div')).forEach(d => {
      if (d.offsetParent && /Шлюзы связи и Код/i.test(d.textContent || '') && d.clientHeight > 40 && d.clientHeight < 220) {
        d.style.setProperty('display', 'none', 'important');
      }
    });

    // 2. Очищаем мессенджер (чат) у обоих от системных команд PARENT_POLICY / TELEMETRY / NOTES_SYNC
    Array.from(document.querySelectorAll('div, span, p')).forEach(el => {
      if (el.children.length === 0) {
        const txt = (el.textContent || '').trim();
        if (/^(PARENT_POLICY:|TELEMETRY:|NOTES_SYNC:|PAUSE_ON|PAUSE_OFF)/.test(txt)) {
          const msgBubble = el.closest('div[style*="border-radius"]') || el.parentElement;
          if (msgBubble) msgBubble.style.setProperty('display', 'none', 'important');
        }
      }
    });

    // 3. Если у ребёнка после надписи "Выбери школьный предмет" пустой экран — принудительно строим сетку всех 16 предметов!
    const anchor = Array.from(document.querySelectorAll('div, p, h2, h3')).find(el => el.offsetParent && /Выбери школьный предмет/i.test(el.textContent || ''));
    if (anchor && !document.getElementById('v100_subjects_grid') && !document.getElementById('v220_subjects_grid')) {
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
      const grid = document.createElement('div');
      grid.id = 'v220_subjects_grid';
      grid.style.cssText = 'display:flex;flex-direction:column;gap:10px;padding:10px 12px 90px;';
      grid.innerHTML = SUBJS.map(s => `
        <button type="button" onclick="if(window.v102OpenTickets)v102OpenTickets('${s.k}','${s.n}')" style="display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border-radius:18px;border:1px solid rgba(255,255,255,0.22);background:${s.c};color:#fff;text-align:left;box-shadow:0 4px 12px rgba(0,0,0,0.35);">
          <div style="width:42px;height:42px;border-radius:12px;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;flex-shrink:0;">${s.ic}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:16px;font-weight:900;">${s.n}</div>
            <div style="font-size:11px;opacity:0.9;margin-top:2px;">${s.d}</div>
          </div>
          <span style="font-size:18px;opacity:0.8;">›</span>
        </button>
      `).join('');
      anchor.parentElement.appendChild(grid);
    }
  }, 260);
})();
