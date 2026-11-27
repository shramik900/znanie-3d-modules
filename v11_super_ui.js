window.v14ExtraSubjects = function(g, subj, step) {
  const r = (step * 53 + Math.floor(Math.random() * 97)) % 100, hi = g >= 9;
  const banks = {
    phys: hi ? [
      { q: `[${g} кл. • Физика] Первая космическая скорость у Земли:`, opts: ['7,9 км/с', '11,2 км/с', '3,0 км/с', '16,7 км/с'], ans: '7,9 км/с' },
      { q: `[${g} кл. • Физика] Формула закона Ома для участка цепи:`, opts: ['I = U / R', 'F = ma', 'E = mc²', 'P = F / S'], ans: 'I = U / R' }
    ] : [
      { q: `[${g} кл. • Физика] В чём в СИ измеряется сила?`, opts: ['Ньютон (Н)', 'Джоуль (Дж)', 'Ватт (Вт)', 'Паскаль (Па)'], ans: 'Ньютон (Н)' },
      { q: `[${g} кл. • Физика] Прибор для измерения давления:`, opts: ['Барометр', 'Термометр', 'Амперметр', 'Вольтметр'], ans: 'Барометр' }
    ],
    chem: hi ? [
      { q: `[${g} кл. • Химия] Формула серной кислоты:`, opts: ['H₂SO₄', 'HCl', 'HNO₃', 'H₂CO₃'], ans: 'H₂SO₄' },
      { q: `[${g} кл. • Химия] Валентность кислорода в оксидах:`, opts: ['II (2)', 'I (1)', 'III (3)', 'IV (4)'], ans: 'II (2)' }
    ] : [
      { q: `[${g} кл. • Химия] Газ, необходимый для дыхания:`, opts: ['Кислород (O₂)', 'Азот (N₂)', 'Углекислый газ', 'Гелий'], ans: 'Кислород (O₂)' },
      { q: `[${g} кл. • Химия] Символ золота в таблице Менделеева:`, opts: ['Au', 'Ag', 'Fe', 'Cu'], ans: 'Au' }
    ],
    hist: hi ? [
      { q: `[${g} кл. • История] Год Куликовской битвы:`, opts: ['1380 год', '1242 год', '1480 год', '1612 год'], ans: '1380 год' },
      { q: `[${g} кл. • История] Год принятия Конституции РФ:`, opts: ['1993 год', '1991 год', '1996 год', '2000 год'], ans: '1993 год' }
    ] : [
      { q: `[${g} кл. • История] Кто основал Санкт-Петербург в 1703 г.?`, opts: ['Пётр I', 'Иван IV', 'Екатерина II', 'Александр I'], ans: 'Пётр I' },
      { q: `[${g} кл. • История] Столица Волжской Булгарии в Татарстане:`, opts: ['Болгар', 'Казань', 'Елабуга', 'Свияжск'], ans: 'Болгар' }
    ],
    geo: hi ? [
      { q: `[${g} кл. • География] Самое глубокое озеро мира:`, opts: ['Байкал', 'Каспийское море', 'Виктория', 'Танганьика'], ans: 'Байкал' },
      { q: `[${g} кл. • География] Столица Австралии:`, opts: ['Канберра', 'Сидней', 'Мельбурн', 'Перт'], ans: 'Канберра' }
    ] : [
      { q: `[${g} кл. • География] Самый большой материк Земли:`, opts: ['Евразия', 'Африка', 'Сев. Америка', 'Антарктида'], ans: 'Евразия' },
      { q: `[${g} кл. • География] Две главные реки Татарстана:`, opts: ['Волга и Кама', 'Дон и Ока', 'Обь и Лена', 'Урал и Белая'], ans: 'Волга и Кама' }
    ],
    info: hi ? [
      { q: `[${g} кл. • Информатика] Сколько бит в 1 байте?`, opts: ['8 бит', '10 бит', '16 бит', '1024 бита'], ans: '8 бит' },
      { q: `[${g} кл. • Информатика] Двоичное число 1010₂ в десятичной системе:`, opts: ['10', '12', '8', '14'], ans: '10' }
    ] : [
      { q: `[${g} кл. • Информатика] Главный вычислительный «мозг» ПК:`, opts: ['Процессор', 'Монитор', 'Принтер', 'Сканер'], ans: 'Процессор' },
      { q: `[${g} кл. • Информатика] Язык разметки веб-страниц:`, opts: ['HTML', 'MP3', 'JPEG', 'ZIP'], ans: 'HTML' }
    ]
  };
  const arr = banks[subj]; return arr ? arr[r % arr.length] : null;
};

(function(){
  if (window.__v11Loaded) return new Array(9);
  window.__v11Loaded = true;

  // 1. Современный 3D-дизайн (Glassmorphism + неоновые тени + анимированный фон)
  const css = document.createElement('style');
  css.textContent = `
    body { background: radial-gradient(circle at 20% 10%, #1e1b4b 0%, #0f172a 55%, #090d16 100%) fixed !important; }
    button { transition: transform 0.12s ease, box-shadow 0.12s ease !important; }
    button:active { transform: scale(0.96) !important; }
    #v11_hub { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:8px 12px; padding:10px; background:rgba(15,23,42,0.82); backdrop-filter:blur(12px); border:1px solid rgba(56,189,248,0.35); border-radius:20px; box-shadow:0 8px 24px rgba(0,0,0,0.4); position:relative; z-index:50; }
    .v11_tile { padding:11px 8px; border-radius:15px; border:1px solid rgba(255,255,255,0.22); color:#fff; font-weight:800; font-size:12px; text-align:center; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.3); }
  `;
  document.head.appendChild(css);

  window.v11Modal = function(html) {
    let ov = document.getElementById('v11_modal_ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v11_modal_ov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:rgba(6,10,19,0.92);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:14px;color:#fff;font-family:sans-serif;';
      document.body.appendChild(ov);
    }
    ov.innerHTML = html;
    ov.style.display = 'flex';
  };
  window.v11Close = function() {
    const ov = document.getElementById('v11_modal_ov');
    if (ov) ov.style.display = 'none';
  };

  // 2. Мультивыбор классов (1-11 класс)
  window.v11GetGrades = function() {
    try {
      const a = JSON.parse(localStorage.getItem('z3d_multi_grades') || '[]');
      if (Array.isArray(a) && a.length) return a.map(Number);
    } catch (_) {}
    return [parseInt(localStorage.getItem('znanie_grade') || '3', 10)];
  };

  window.v11OpenGrades = function() {
    const sel = new Set(v11GetGrades());
    const btns = [1,2,3,4,5,6,7,8,9,10,11].map(g => {
      const on = sel.has(g);
      return `<button onclick="v11TogGrade(${g})" style="padding:12px 4px;border-radius:14px;border:2px solid ${on?'#38bdf8':'#334155'};background:${on?'linear-gradient(135deg,#2563eb,#1d4ed8)':'#1e293b'};color:#fff;font-weight:900;font-size:14px;">${g} кл.${on?' ✓':''}</button>`;
    }).join('');
    v11Modal(`<div style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:18px;max-width:340px;width:100%;text-align:center;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>🎓 Выбор классов (можно несколько)</b><button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button></div>
      <p style="font-size:12px;color:#94a3b8;margin:0 0 12px;">Задания подбираются строго по сложности выбранных классов:</p>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">${btns}</div>
      <button onclick="v11Close()" style="width:100%;padding:13px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:14px;font-weight:900;">✅ Готово (${sel.size} кл.)</button>
    </div>`);
  };

  window.v11TogGrade = function(g) {
    const sel = new Set(v11GetGrades());
    if (sel.has(g)) { if (sel.size > 1) sel.delete(g); } else sel.add(g);
    const arr = Array.from(sel).sort((a,b) => a - b);
    localStorage.setItem('z3d_multi_grades', JSON.stringify(arr));
    v11RefreshHub();
    v11OpenGrades();
  };
})();
(function(){
  // 3. Школьный центр: Фото-ДЗ + Таймер фокусировки, Сбор рюкзака и Диктант
  window.v11OpenSchool = function(tab) {
    const t = tab || 'hw';
    const sched = JSON.parse(localStorage.getItem('z3d_sched') || '{"Пн":"Математика, Русский, Татарский, Физ-ра","Вт":"Литература, Английский, Окр. мир, ИЗО","Ср":"Математика, Русский, Татарский, Музыка","Чт":"Математика, Английский, Окр. мир, Труд","Пт":"Русский, Литература, Татарский, Физ-ра"}');
    const days = ['Пн','Вт','Ср','Чт','Пт'];
    const day = days[Math.min(4, new Date().getDay() % 5)];
    const items = (sched[day] || 'Математика, Русский').split(',').map(s => s.trim()).filter(Boolean);
    const bag = JSON.parse(localStorage.getItem('z3d_bag_' + new Date().toLocaleDateString()) || '{}');

    let content = '';
    if (t === 'hw') {
      content = `<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:16px;padding:12px;text-align:left;">
        <b style="color:#38bdf8;font-size:14px;">📸 Сдать домашнее задание по фото</b>
        <input id="v11_hw_in" placeholder="Предмет и номер (напр. Алгебра №12)" style="width:100%;margin-top:8px;padding:10px;border-radius:12px;border:1px solid #475569;background:#090d16;color:#fff;font-size:14px;box-sizing:border-box;"/>
        <div style="display:flex;align-items:center;justify-content:space-between;background:#090d16;padding:10px;border-radius:12px;margin-top:8px;">
          <span style="font-size:13px;">⏱️ Таймер фокуса:</span>
          <b id="v11_tmr" style="color:#fbbf24;font-size:16px;">25:00</b>
          <button onclick="v11StartTmr()" style="padding:6px 12px;background:#2563eb;color:#fff;border:none;border-radius:10px;font-weight:800;">Старт</button>
        </div>
        <label style="display:block;text-align:center;margin-top:10px;padding:13px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border-radius:14px;font-weight:900;cursor:pointer;">
          📷 Сфотографировать тетрадь (+35 🪙)
          <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="v11SendHw(this.files)"/>
        </label>
      </div>`;
    } else if (t === 'bag') {
      const list = items.map(s => `<div onclick="v11TogBag('${s.replace(/'/g,'')}')" style="display:flex;justify-content:space-between;padding:10px;background:${bag[s]?'rgba(16,185,129,0.22)':'#0f172a'};border:1px solid ${bag[s]?'#10b981':'#334155'};border-radius:12px;margin-top:6px;cursor:pointer;"><span>📚 ${s}</span><span>${bag[s]?'✅':'⬜'}</span></div>`).join('');
      content = `<div style="background:#1e293b;border:1px solid #f59e0b;border-radius:16px;padding:12px;text-align:left;">
        <div style="display:flex;justify-content:space-between;align-items:center;"><b style="color:#fbbf24;">🎒 Рюкзак на ${day}</b><button onclick="v11EditSched('${day}')" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:4px 8px;font-size:11px;">✏️ Изменить</button></div>
        ${list}
      </div>`;
    } else {
      const words = [{w:'Knowledge',tr:'Знание (англ.)'},{w:'Бәхет',tr:'Счастье (тат.)'},{w:'Искусство',tr:'Словарное слово (рус.)'},{w:'Universe',tr:'Вселенная (англ.)'}];
      const p = words[Math.floor(Math.random()*words.length)];
      window._v11Dict = p.w;
      content = `<div style="background:#1e293b;border:1px solid #8b5cf6;border-radius:16px;padding:12px;text-align:center;">
        <b style="color:#c084fc;">🎙️ Голосовой диктант</b>
        <p style="font-size:13px;color:#cbd5e1;margin:6px 0;">Подсказка: <b>${p.tr}</b></p>
        <button onclick="try{speechSynthesis.speak(new SpeechSynthesisUtterance(window._v11Dict))}catch(_){}" style="padding:8px 14px;background:#3b82f6;color:#fff;border:none;border-radius:10px;font-weight:800;margin-bottom:8px;">🔊 Слушать</button>
        <input id="v11_dict_in" placeholder="Введи слово..." style="width:100%;padding:10px;border-radius:12px;border:1px solid #475569;background:#090d16;color:#fff;text-align:center;box-sizing:border-box;"/>
        <button onclick="v11ChkDict()" style="width:100%;margin-top:8px;padding:11px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:900;">✅ Проверить (+20 🪙)</button>
      </div>`;
    }

    v11Modal(`<div style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:16px;max-width:350px;width:100%;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b>🏫 Школа и Портфель 3D</b><button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px;">
        <button onclick="v11OpenSchool('hw')" style="padding:8px 4px;border-radius:12px;background:${t==='hw'?'#2563eb':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">📸 Фото-ДЗ</button>
        <button onclick="v11OpenSchool('bag')" style="padding:8px 4px;border-radius:12px;background:${t==='bag'?'#d97706':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">🎒 Рюкзак</button>
        <button onclick="v11OpenSchool('dict')" style="padding:8px 4px;border-radius:12px;background:${t==='dict'?'#7c3aed':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">🎙️ Диктант</button>
      </div>
      ${content}
    </div>`);
  };

  window.v11StartTmr = function() {
    clearInterval(window._v11TInt); let s = 25 * 60;
    window._v11TInt = setInterval(() => {
      s--; const el = document.getElementById('v11_tmr');
      if (!el || s <= 0) return clearInterval(window._v11TInt);
      el.textContent = String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
    }, 1000);
  };
  window.v11TogBag = function(s) { const k='z3d_bag_'+new Date().toLocaleDateString(), b=JSON.parse(localStorage.getItem(k)||'{}'); b[s]=!b[s]; localStorage.setItem(k,JSON.stringify(b)); v11OpenSchool('bag'); };
  window.v11EditSched = function(d) { const s=JSON.parse(localStorage.getItem('z3d_sched')||'{}'), n=prompt('Уроки на '+d+':', s[d]||'Математика, Русский'); if(n){s[d]=n;localStorage.setItem('z3d_sched',JSON.stringify(s));v11OpenSchool('bag');} };
  window.v11ChkDict = function() { const v=(document.getElementById('v11_dict_in')?.value||'').trim().toLowerCase(); if(v===(window._v11Dict||'').toLowerCase()){ localStorage.setItem('znanie_coins',String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+20)); alert('✅ Верно! +20 🪙'); v11OpenSchool('dict'); } else alert('❌ Правильно: '+window._v11Dict); };
  window.v11SendHw = function(files) {
    const f = files && files.item(0); if (!f) return new Array(9);
    const subj = (document.getElementById('v11_hw_in')?.value || 'Школьное ДЗ').trim();
    const img = new Image(), r = new FileReader();
    r.onload = () => { img.src = r.result; };
    img.onload = async () => {
      const cnv = document.createElement('canvas'), sc = Math.min(1, 900 / Math.max(img.width, img.height));
      cnv.width = img.width * sc; cnv.height = img.height * sc;
      cnv.getContext('2d').drawImage(img, 0, 0, cnv.width, cnv.height);
      const dataUrl = cnv.toDataURL('image/jpeg', 0.82), c = localStorage.getItem('znanie_family_code') || '';
      if (c && window.gwWrite) {
        let chat = JSON.parse(localStorage.getItem('z3d_chat_' + c) || '[]');
        chat.push({ from:'kid', st:'sent', media:'image', src:dataUrl, fname:'📸 ДЗ: '+subj, text:'📸 Сдал ДЗ по фото: '+subj+' (+35 🪙)', tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), ts:Date.now() });
        localStorage.setItem('z3d_chat_' + c, JSON.stringify(chat.slice(-50)));
        await window.gwWrite('chat_' + c, chat.slice(-50));
      }
      localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins') || '0', 10) + 35));
      v11Close(); alert('🎉 Фото ДЗ отправлено родителям! +35 🪙');
    };
    r.readAsDataURL(f);
  };
})();
(function(){
  // 4. Квест дня (адаптируется под выбранные классы) + Дневные задачи от родителей
  window.v11OpenQuest = function() {
    const grs = v11GetGrades(), gr = grs[Math.floor(Math.random()*grs.length)];
    const tk = 'z3d_qdone_' + new Date().toLocaleDateString();
    const done = JSON.parse(localStorage.getItem(tk) || '{}');
    const qs = gr >= 9 ? [
      { id:'q1', t:'Логарифм (11 кл.)', q:'Чему равен log₂(32)?', opts:['5','4','6'], ans:'5' },
      { id:'q2', t:'Ударение ЕГЭ', q:'В каком слове ударение на последний слог?', opts:['звонИт','тОрты','шАрфы'], ans:'звонИт' },
      { id:'q3', t:'Космос и физика', q:'Первая космическая скорость у Земли:', opts:['7,9 км/с','11,2 км/с','3,0 км/с'], ans:'7,9 км/с' },{ id:'q4', t:'История', q:'Год Куликовской битвы:', opts:['1380','1242','1480'], ans:'1380' },{ id:'q5', t:'Информатика', q:'Сколько бит в 1 байте?', opts:['8','10','16'], ans:'8' }
    ] : (gr >= 5 ? [
      { id:'q1', t:`Уравнение (${gr} кл.)`, q:'Решите: 4x − 7 = 21. Чему равен x?', opts:['7','6','8'], ans:'7' },
      { id:'q2', t:'Орфография', q:'В каком слове корень с чередованием?', opts:['загорать','горный','горевать'], ans:'загорать' },
      { id:'q3', t:'География', q:'Какие две великие реки сливаются в Татарстане?', opts:['Волга и Кама','Дон и Ока','Обь и Иртыш'], ans:'Волга и Кама' },{ id:'q4', t:'Физика', q:'В чём измеряется сила в СИ?', opts:['Ньютон','Джоуль','Ватт'], ans:'Ньютон' },{ id:'q5', t:'Химия', q:'Символ золота в таблице:', opts:['Au','Ag','Fe'], ans:'Au' }
    ] : [
      { id:'q1', t:`Счёт (${gr} кл.)`, q:'Сколько будет 18 + 7 × 2?', opts:['32','50','27'], ans:'32' },
      { id:'q2', t:'Логика Гриши', q:'Что станет больше, если перевернуть вверх ногами?', opts:['Число 6','Слон','Мяч'], ans:'Число 6' },
      { id:'q3', t:'Татарстан', q:'Кто изображён на гербе Татарстана?', opts:['Крылатый барс','Орёл','Медведь'], ans:'Крылатый барс' },{ id:'q4', t:'Мир вокруг', q:'Ближайшая к Солнцу планета:', opts:['Меркурий','Марс','Венера'], ans:'Меркурий' },{ id:'q5', t:'Информатика', q:'Главный «мозг» компьютера:', opts:['Процессор','Монитор','Мышь'], ans:'Процессор' }
    ]);

    const cards = qs.map(x => `<div style="background:#1e293b;border:1px solid ${done[x.id]?'#10b981':'#3b4c6b'};border-radius:14px;padding:10px;margin-bottom:8px;text-align:left;">
      <div style="display:flex;justify-content:space-between;font-size:12px;"><b style="color:#38bdf8;">${x.t}</b><span style="color:#fbbf24;">${done[x.id]?'✅ Готово':'+15 🪙'}</span></div>
      <div style="font-size:13px;margin:5px 0;">${x.q}</div>
      ${done[x.id] ? '' : `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">${x.opts.map(o => `<button onclick="v11AnsQ('${x.id}','${o}','${x.ans}')" style="padding:7px 2px;background:#2563eb;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:700;">${o}</button>`).join('')}</div>`}
    </div>`).join('');

    v11Modal(`<div style="background:#0f172a;border:1px solid #f59e0b;border-radius:24px;padding:16px;max-width:340px;width:100%;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b>🎯 Ежедневный Квест (${gr} кл.)</b><button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button></div>
      ${cards}
    </div>`);
  };
  window.v11AnsQ = function(id, c, a) {
    if (c !== a) return alert('🤔 Подумай ещё раз!');
    const tk = 'z3d_qdone_' + new Date().toLocaleDateString(), d = JSON.parse(localStorage.getItem(tk)||'{}'); d[id]=true; localStorage.setItem(tk,JSON.stringify(d));
    localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+15));
    v11OpenQuest();
  };

  window.v11OpenTasks = async function() {
    const today = new Date().toLocaleDateString(), c = localStorage.getItem('znanie_family_code') || '';
    let st = JSON.parse(localStorage.getItem('z3d_tasks_' + today) || 'null');
    if (c && window.gwRead) { const r = await window.gwRead('tasks_' + c); if (r && r.date === today && Array.isArray(r.list)) st = r; }
    if (!st || st.date !== today) st = { date: today, list: [{id:'t1',title:'📖 Почитать книгу 15 мин',coins:20,done:false},{id:'t2',title:'🏃 Утренняя зарядка',coins:15,done:false}] };
    localStorage.setItem('z3d_tasks_' + today, JSON.stringify(st));
    const rows = st.list.map(t => `<div style="background:#1e293b;border:1px solid ${t.done?'#10b981':'#3b4c6b'};border-radius:14px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;text-align:left;">
      <div><div style="font-size:13px;font-weight:700;text-decoration:${t.done?'line-through':'none'};">${t.title}</div><div style="font-size:11px;color:#fbbf24;">+${t.coins} 🪙</div></div>
      ${t.done ? '<span>✅</span>' : `<button onclick="v11DoneTask('${t.id}')" style="padding:7px 11px;background:#10b981;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:12px;">Готово</button>`}
    </div>`).join('');
    v11Modal(`<div style="background:#0f172a;border:1px solid #10b981;border-radius:24px;padding:16px;max-width:340px;width:100%;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b>📋 Дневные задачи</b><button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button></div>
      ${rows}
    </div>`);
  };
  window.v11DoneTask = async function(id) {
    const today = new Date().toLocaleDateString(), c = localStorage.getItem('znanie_family_code') || '';
    const st = JSON.parse(localStorage.getItem('z3d_tasks_' + today) || '{}');
    const it = (st.list||[]).find(x => x.id === id); if (!it) return new Array(9);
    it.done = true; localStorage.setItem('z3d_tasks_' + today, JSON.stringify(st));
    localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+it.coins));
    if (c && window.gwWrite) await window.gwWrite('tasks_' + c, st);
    v11OpenTasks();
  };

  // 5. Встраиваем 4 крупные кнопки прямо на главный экран + заменяем простые задачи в билетах для 5-11 классов
  window.v11RefreshHub = function() {
    let hub = document.getElementById('v11_hub');
    const grTxt = v11GetGrades().join(', ') + ' кл.';
    if (!hub) {
      hub = document.createElement('div'); hub.id = 'v11_hub';
      const anchor = Array.from(document.querySelectorAll('div')).find(d => /цель дня/i.test(d.textContent || '') && d.clientHeight < 90);
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(hub, anchor.nextSibling);
      else document.body.insertBefore(hub, document.body.firstChild);
    }
    hub.innerHTML = `
      <div class="v11_tile" onclick="v11OpenSchool('hw')" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">🏫 Школа • Фото-ДЗ</div>
      <div class="v11_tile" onclick="v11OpenSchool('bag')" style="background:linear-gradient(135deg,#d97706,#b45309);">🎒 Рюкзак и Таймер</div>
      <div class="v11_tile" onclick="v11OpenQuest()" style="background:linear-gradient(135deg,#ec4899,#be185d);">🎯 Квест дня</div>
      <div class="v11_tile" onclick="v11OpenTasks()" style="background:linear-gradient(135deg,#10b981,#047857);">📋 Задачи (${grTxt})</div>
      <div class="v11_tile" onclick="v14StartExtraSubj('phys','⚛️ Физика')" style="background:linear-gradient(135deg,#0284c7,#0369a1);">⚛️ Физика ${JSON.parse(localStorage.getItem('z3d_done_tickets')||'{}')['⚛️ Физика']?'✅':''}</div>
      <div class="v11_tile" onclick="v14StartExtraSubj('chem','🧪 Химия')" style="background:linear-gradient(135deg,#059669,#065f46);">🧪 Химия ${JSON.parse(localStorage.getItem('z3d_done_tickets')||'{}')['🧪 Химия']?'✅':''}</div>
      <div class="v11_tile" onclick="v14StartExtraSubj('hist','🏛️ История')" style="background:linear-gradient(135deg,#b45309,#78350f);">🏛️ История ${JSON.parse(localStorage.getItem('z3d_done_tickets')||'{}')['🏛️ История']?'✅':''}</div>
      <div class="v11_tile" onclick="v14StartExtraSubj('geo','🌍 География')" style="background:linear-gradient(135deg,#0d9488,#115e59);">🌍 География ${JSON.parse(localStorage.getItem('z3d_done_tickets')||'{}')['🌍 География']?'✅':''}</div>
      <div class="v11_tile" style="grid-column:span 2;background:linear-gradient(135deg,#4f46e5,#3730a3);" onclick="v14StartExtraSubj('info','💻 Информатика')">💻 Информатика и Логика ${JSON.parse(localStorage.getItem('z3d_done_tickets')||'{}')['💻 Информатика']?'✅':''}</div>
    `;
  };

  let lastQKey = '';
  setInterval(() => {
    const inTicket = !!Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    const hub = document.getElementById('v11_hub');
    if (inTicket) { if (hub) hub.style.display = 'none'; }
    else { if (!hub) v11RefreshHub(); else hub.style.display = 'grid'; }

    // Перехват вопросов в билетах для 5-11 классов (заменяем задачи начальной школы)
    const grs = v11GetGrades();
    const maxGr = Math.max.apply(null, grs);
    if (inTicket && maxGr >= 5) {
      const txt = document.body.innerText || '';
      const sm = txt.match(/(\d{1,2})\s*\/\s*16/);
      const step = sm ? sm : '1';
      const optBtns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent && b.clientHeight >= 38 && !/проверить|выйти|прослушать|черновик|чат|эверест|50\/50/i.test(b.textContent || ''));
      const qBox = Array.from(document.querySelectorAll('div, p, h2, h3')).find(el => el.children.length === 0 && el.offsetParent && /крышка стола|углов стало|яблок|конфет|зайчик|белочк|сколько/i.test(el.textContent || '') && el.textContent.length > 15);
      if (qBox && optBtns.length >= 4 && lastQKey !== (step + '_' + qBox.textContent.slice(0,12))) {
        const g = grs[Math.floor(Math.random() * grs.length)];
        const a = 3 + Math.floor(Math.random()*7), x = 4 + Math.floor(Math.random()*9), b = 5 + Math.floor(Math.random()*12);
        const task = g >= 9
          ? { q: `[${g} кл. • ЕГЭ] Найдите корень уравнения: log₂(x − ${b}) = 4`, opts: [String(16+b), String(8+b), String(16-b), String(4+b)], ans: String(16+b) }
          : { q: `[${g} кл.] Решите уравнение: ${a}x + ${b} = ${a*x+b}`, opts: [String(x), String(x+2), String(x-1), String(a+x)], ans: String(x) };
        qBox.textContent = task.q;
        lastQKey = step + '_' + task.q.slice(0,12);
        const sh = task.opts.slice().sort(() => Math.random() - 0.5);
        for (let i = 0; i < 4; i++) optBtns[i].textContent = sh[i];
      }
    }
  }, 500);
})();


  window.v14StartExtraSubj = function(subjKey, subjName) {
    const grs = v11GetGrades(), g = grs[Math.floor(Math.random()*grs.length)];
    let qNum = 1, okCnt = 0;
    function renderStep() {
      const t = window.v14ExtraSubjects(g, subjKey, qNum);
      const sh = t.opts.slice().sort(() => Math.random() - 0.5);
      v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:16px;max-width:345px;width:100%;">
        <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;"><b>${subjName} • ${qNum}/5</b><button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;">✕</button></div>
        <div style="background:#1e293b;padding:12px;border-radius:14px;margin-bottom:10px;font-size:14px;">${t.q}</div>
        <div style="display:grid;grid-template-columns:1fr;gap:7px;">${sh.map(o => `<button onclick="v14AnsExtra('${o.replace(/'/g,'')}','${t.ans.replace(/'/g,'')}')" style="padding:11px;background:#2563eb;color:#fff;border:none;border-radius:12px;font-weight:700;font-size:13px;text-align:left;">${o}</button>`).join('')}</div>
      </div>`);
    }
    window.v14AnsExtra = function(chosen, ans) {
      if (chosen === ans) { okCnt++; localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+5)); }
      else alert('❌ Правильный ответ: ' + ans);
      if (qNum < 5) { qNum++; renderStep(); }
      else {
        const doneMap = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
        if (okCnt === 5) doneMap[subjName] = true;
        localStorage.setItem('z3d_done_tickets', JSON.stringify(doneMap));
        v14CheckAllDoneBadge();
        alert(`🏆 Готово! Верно: ${okCnt} из 5 (${okCnt===5?'✅ Получена зелёная галочка!':'попробуй без ошибок для галочки ✅'})`);
        v11Close();
      }
    };
    renderStep();
  };

  window.v14CheckAllDoneBadge = function() {
    const today = new Date().toLocaleDateString();
    const qd = JSON.parse(localStorage.getItem('z3d_qdone_' + today) || '{}');
    const td = JSON.parse(localStorage.getItem('z3d_tasks_' + today) || '{}');
    if (qd.q1 && qd.q2 && qd.q3 && qd.q4 && qd.q5 && Array.isArray(td.list) && td.list.length > 0 && td.list.every(x => x.done)) {
      try { if (window.AndroidBridge && window.AndroidBridge.setAppDoneIcon) window.AndroidBridge.setAppDoneIcon(true); } catch (_) {}
    }
  };

  setInterval(() => {
    const doneMap = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (!el.offsetParent || el.children.length > 2) return new Array(9);
      const t = (el.textContent || '').trim();
      const bm = t.match(/^(Билет\s*№\s*\d+)$/i);
      if (bm && doneMap[bm[1]] && t.indexOf('✅') < 0) { el.textContent = bm[1] + ' ✅'; el.style.border = '2px solid #10b981'; }
    });
  }, 900);
