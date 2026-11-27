(function(){
  if (window.__v28Loaded) return new Array(9);
  window.__v28Loaded = true;

  window.v27MakeExamTask = function(g, subj, step) {
    const r = (step * 47 + Math.floor(Math.random() * 131)) % 1000;
    const lvl = g <= 2 ? 'g12' : (g <= 4 ? 'g34' : (g <= 6 ? 'g56' : (g <= 8 ? 'g78' : (g === 9 ? 'g9' : 'g11'))));

    if (subj === 'rus') {
      const banks = {
        g12: [{ q: `[${g} кл.] В каком слове пишется буква И после шипящей?`, opts: ['машина', 'мышы', 'камышы', 'ландышы'], ans: 'машина' }],
        g34: [{ q: `[${g} кл.] Укажи проверочное слово к слову «г..ра»:`, opts: ['горы', 'горка', 'горный', 'пригорок'], ans: 'горы' }],
        g56: [{ q: `[${g} кл.] Укажите слово с чередующейся гласной в корне:`, opts: ['загорать', 'горный', 'горевать', 'гористый'], ans: 'загорать' }],
        g78: [{ q: `[${g} кл.] Укажите деепричастие совершенного вида:`, opts: ['прочитав', 'читая', 'прочитанный', 'читать'], ans: 'прочитав' }],
        g9:  [{ q: `[9 кл. • ОГЭ] Вид связи в словосочетании «деревянный дом»:`, opts: ['Согласование', 'Управление', 'Примыкание', 'Сочинение'], ans: 'Согласование' }],
        g11: [{ q: `[${g} кл. • ЕГЭ] Укажите слово с ВЕРНЫМ ударением:`, opts: ['звонИт', 'звОнит', 'тОрты', 'шАрфы'], ans: 'звонИт' },
              { q: `[${g} кл. • ЕГЭ] В каком слове пишется НН?`, opts: ['стеклянный', 'ветреный', 'серебряный', 'песчаный'], ans: 'стеклянный' }]
      };
      return banks[lvl][r % banks[lvl].length];
    }
    if (subj === 'lit') {
      const banks = {
        g12: [{ q: `[${g} кл.] Кто написал сказку «Мойдодыр»?`, opts: ['К. И. Чуковский', 'А. С. Пушкин', 'С. Я. Маршак', 'А. Л. Барто'], ans: 'К. И. Чуковский' }],
        g34: [{ q: `[${g} кл.] Кто автор басни «Ворона и Лисица»?`, opts: ['И. А. Крылов', 'Л. Н. Толстой', 'А. С. Пушкин', 'М. Ю. Лермонтов'], ans: 'И. А. Крылов' }],
        g56: [{ q: `[${g} кл.] Как звали сына Тараса Бульбы, предавшего Родину?`, opts: ['Андрий', 'Остап', 'Вакула', 'Гринёв'], ans: 'Андрий' }],
        g78: [{ q: `[${g} кл.] Кто написал поэму «Мцыри»?`, opts: ['М. Ю. Лермонтов', 'А. С. Пушкин', 'Н. В. Гоголь', 'И. С. Тургенев'], ans: 'М. Ю. Лермонтов' }],
        g9:  [{ q: `[9 кл. • ОГЭ] Кому принадлежат слова: «Служить бы рад, прислуживаться тошно»?`, opts: ['А. А. Чацкому', 'Евгению Онегину', 'Печорину', 'Ленскому'], ans: 'А. А. Чацкому' }],
        g11: [{ q: `[${g} кл. • ЕГЭ] Кто автор романа «Преступление и наказание»?`, opts: ['Ф. М. Достоевский', 'Л. Н. Толстой', 'А. П. Чехов', 'М. А. Булгаков'], ans: 'Ф. М. Достоевский' }]
      };
      return banks[lvl][r % banks[lvl].length];
    }
    if (subj === 'sci') {
      const banks = {
        g12: [{ q: `[${g} кл.] Какая планета ближе всего к Солнцу?`, opts: ['Меркурий', 'Венера', 'Марс', 'Юпитер'], ans: 'Меркурий' }],
        g34: [{ q: `[${g} кл.] Какой орган перекачивает кровь по сосудам?`, opts: ['Сердце', 'Лёгкие', 'Желудок', 'Печень'], ans: 'Сердце' }],
        g56: [{ q: `[${g} кл.] Какой газ нужен растениям для фотосинтеза?`, opts: ['Углекислый газ (CO₂)', 'Азот (N₂)', 'Гелий (He)', 'Кислород (O₂)'], ans: 'Углекислый газ (CO₂)' }],
        g78: [{ q: `[${g} кл.] В каких единицах в СИ измеряется сила?`, opts: ['Ньютон (Н)', 'Джоуль (Дж)', 'Ватт (Вт)', 'Паскаль (Па)'], ans: 'Ньютон (Н)' }],
        g9:  [{ q: `[9 кл. • ОГЭ] Формула закона Ома для участка цепи:`, opts: ['I = U / R', 'F = ma', 'E = mc²', 'P = F / S'], ans: 'I = U / R' }],
        g11: [{ q: `[${g} кл. • ЕГЭ] Первая космическая скорость у Земли:`, opts: ['7,9 км/с', '11,2 км/с', '3,0 км/с', '16,7 км/с'], ans: '7,9 км/с' }]
      };
      return banks[lvl][r % banks[lvl].length];
    }
    if (subj === 'eng') {
      const banks = {
        g12: [{ q: `[${g} кл.] Переведи на английский «Яблоко»:`, opts: ['Apple', 'Orange', 'Banana', 'Pear'], ans: 'Apple' }],
        g34: [{ q: `[${g} кл.] Выбери глагол: I ___ a pupil.`, opts: ['am', 'is', 'are', 'be'], ans: 'am' }],
        g56: [{ q: `[${g} кл.] They ___ football every Sunday.`, opts: ['play', 'plays', 'playing', 'are play'], ans: 'play' }],
        g78: [{ q: `[${g} кл.] Прошедшая форма глагола «go»:`, opts: ['went', 'goed', 'gone', 'going'], ans: 'went' }],
        g9:  [{ q: `[9 кл. • ОГЭ] The bridge ___ last year.`, opts: ['was built', 'built', 'has built', 'is building'], ans: 'was built' }],
        g11: [{ q: `[${g} кл. • EGE] If I ___ earlier, I wouldn’t have missed the train.`, opts: ['had left', 'left', 'would leave', 'have left'], ans: 'had left' }]
      };
      return banks[lvl][r % banks[lvl].length];
    }
    if (subj === 'tat') {
      const banks = {
        g12: [{ q: `[${g} кл.] «Әни» сүзенең тәрҗемәсе:`, opts: ['Мама', 'Папа', 'Бабушка', 'Сестра'], ans: 'Мама' }],
        g34: [{ q: `[${g} кл.] «Мәктәп» сүзе нәрсәне аңлата?`, opts: ['Школа', 'Книга', 'Тетрадь', 'Урок'], ans: 'Школа' }],
        g56: [{ q: `[${g} кл.] Г. Тукайның туган авылы:`, opts: ['Кушлавыч', 'Арча', 'Болгар', 'Алабуга'], ans: 'Кушлавыч' }],
        g78: [{ q: `[${g} кл.] Татар телендә ничә сузык аваз хәрефе бар?`, opts: ['12', '10', '8', '6'], ans: '12' }],
        g9:  [{ q: `[9 кл.] Татар телендә ничә килеш (падеж) бар?`, opts: ['6 килеш', '5 килеш', '7 килеш', '4 килеш'], ans: '6 килеш' }],
        g11: [{ q: `[${g} кл.] М. Җәлилнең танылган шигырьләр җыентыгы:`, opts: ['«Моабит дәфтәрләре»', '«Шүрәле»', '«Кыйссаи Йосыф»', '«Алтынчәч»'], ans: '«Моабит дәфтәрләре»' }]
      };
      return banks[lvl][r % banks[lvl].length];
    }
    if (lvl === 'g12') { const a = 6 + (r % 9), b = 4 + (r % 7); return { q: `[${g} кл.] Посчитай: ${a} + ${b} = ?`, opts: [String(a+b), String(a+b+1), String(a+b-1), String(a+b+2)], ans: String(a+b) }; }
    if (lvl === 'g34') { const a = 15 + (r % 20), b = 4 + (r % 6); return { q: `[${g} кл.] Вычисли: ${a} + ${b} × 4`, opts: [String(a+b*4), String((a+b)*4), String(a+b+4), String(a*4+b)], ans: String(a+b*4) }; }
    if (lvl === 'g56') { const p = 10 + (r % 15); return { q: `[${g} кл.] Найдите 20% от числа ${p*5}:`, opts: [String(p), String(p*2), String(p+5), String(Math.round(p/2))], ans: String(p) }; }
    if (lvl === 'g78') { const a = 3 + (r % 7), x = 4 + (r % 9), c = 5 + (r % 12); return { q: `[${g} кл.] Решите уравнение: ${a}x − ${c} = ${a*x-c}`, opts: [String(x), String(x+2), String(x-1), String(a+x)], ans: String(x) }; }
    if (lvl === 'g9') { const x1 = 2 + (r % 4), x2 = 5 + (r % 4); return { q: `[9 кл. • ОГЭ] Больший корень: x² − ${x1+x2}x + ${x1*x2} = 0`, opts: [String(x2), String(x1), String(x1+x2), String(x1*x2)], ans: String(x2) }; }
    const b = 2 + (r % 9), k = 2 + (r % 5), c = 6 + (r % 9);
    const pool = [
      { q: `[${g} кл. • ЕГЭ] Найдите корень: log₂(x − ${b}) = 4`, opts: [String(16+b), String(8+b), String(16-b), String(4+b)], ans: String(16+b) },
      { q: `[${g} кл. • ЕГЭ] Производная f'(1) для f(x) = ${k}x³ − 3x² + 9`, opts: [String(3*k-6), String(k-3), String(3*k+6), String(6*k-6)], ans: String(3*k-6) },
      { q: `[${g} кл. • ЕГЭ] Гипотенуза ${c*2}, угол 30°. Катет напротив угла 30°:`, opts: [String(c), String(c*2), String(c*3), String(c+4)], ans: String(c) }
    ];
    return pool[r % pool.length];
  };
  let activeTask = null, chosenOpt = '';
  setInterval(() => {
    const exitBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    if (!exitBtn) { activeTask = null; return new Array(9); }
    const grs = window.v11GetGrades ? v11GetGrades() : new Array(9);
    if (!grs.length) return new Array(9);
    const txt = document.body.innerText || '';
    const sm = txt.match(/(\d{1,2})\s*\/\s*16/);
    const step = sm ? parseInt(sm, 10) : 1;
    let subj = 'math';
    if (/русск/i.test(txt)) subj = 'rus';
    else if (/литератур/i.test(txt)) subj = 'lit';
    else if (/окружающ|биолог|физик|хим|естеств/i.test(txt)) subj = 'sci';
    else if (/англ/i.test(txt)) subj = 'eng';
    else if (/татар/i.test(txt)) subj = 'tat';

    const draftBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /черновик/i.test(b.textContent || ''));
    const fiftyBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /50\s*\/\s*50/i.test(b.textContent || ''));
    let qBox = (draftBtn && draftBtn.nextElementSibling) ? draftBtn.nextElementSibling : (fiftyBtn ? fiftyBtn.previousElementSibling : null);
    if (qBox && qBox === fiftyBtn && fiftyBtn.previousElementSibling) qBox = fiftyBtn.previousElementSibling;

    const ansInp = Array.from(document.querySelectorAll('input')).find(i => i.offsetParent && /напиши ответ|введи ответ/i.test(i.placeholder || ''));
    const optBtns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent && b.clientHeight >= 38 && !/проверить|выйти|прослушать|черновик|чат|эверест|50\s*\/\s*50/i.test(b.textContent || ''));

    if (qBox && !/^\[\d{1,2}\s*кл\./.test((qBox.textContent || '').trim())) {
      const g = grs[Math.floor(Math.random() * grs.length)];
      const task = window.v27MakeExamTask(g, subj, step * 29);
      activeTask = task; chosenOpt = '';
      qBox.textContent = task.q; qBox.style.fontSize = '16px';
      if (ansInp) { ansInp.value = ''; ansInp.placeholder = 'Введи ответ (' + g + ' кл.)...'; }
      else if (optBtns.length >= 4) {
        const sh = task.opts.slice().sort(() => Math.random() - 0.5);
        for (let i = 0; i < 4; i++) {
          optBtns[i].style.opacity = '1'; optBtns[i].disabled = false; optBtns[i].textContent = sh[i];
          optBtns[i].style.border = '2px solid #cbd5e1'; optBtns[i].style.background = '#ffffff';
          optBtns[i].onclick = ev => {
            ev.stopPropagation(); chosenOpt = sh[i];
            optBtns.forEach(ob => { ob.style.border = '2px solid #cbd5e1'; ob.style.background = '#ffffff'; });
            optBtns[i].style.border = '2px solid #2563eb'; optBtns[i].style.background = '#eff6ff';
          };
        }
      }
    }

    const chkBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /проверить ответ/i.test(b.textContent || ''));
    if (chkBtn) {
      chkBtn.style.marginBottom = '64px';
      if (activeTask && !chkBtn.dataset.v28Chk) {
        chkBtn.dataset.v28Chk = '1';
        chkBtn.addEventListener('click', ev => {
          if (!activeTask) return new Array(9);
          const userVal = ansInp ? (ansInp.value || '').trim().toLowerCase() : chosenOpt.trim().toLowerCase();
          if (!userVal) { ev.stopImmediatePropagation(); alert(ansInp ? 'Впиши ответ!' : 'Выбери ответ!'); return new Array(9); }
          ev.stopImmediatePropagation();
          if (userVal === String(activeTask.ans).trim().toLowerCase()) { localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+5)); alert('✅ Верно! +5 🪙'); }
          else alert('❌ Правильный ответ: ' + activeTask.ans);
          activeTask = null;
          if (ansInp) {
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(ansInp, '1');
            ansInp.dispatchEvent(new Event('input', { bubbles: true }));
            setTimeout(() => chkBtn.click(), 60);
          } else if (optBtns) optBtns.click();
        }, true);
      }
    }
  }, 250);
})();
