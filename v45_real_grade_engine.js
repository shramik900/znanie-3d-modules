(function(){
  if (window.__v45Loaded) return;
  window.__v45Loaded = true;

  window.__V45_DB = {
    rus: {
      56: [
        { q: 'Укажите слово с чередующейся гласной в корне:', opts: ['загорать', 'горный', 'горевать', 'гористый'], ans: 'загорать' },
        { q: 'В каком слове пишется приставка ПРИ- со значением приближения?', opts: ['приехать', 'прекрасный', 'премудрый', 'преграда'], ans: 'приехать' },
        { q: 'Укажите разносклоняемое имя существительное:', opts: ['время', 'книга', 'стол', 'степь'], ans: 'время' },
        { q: 'В каком слове после Ц пишется буква Ы?', opts: ['огурцы', 'цирк', 'цифра', 'панцирь'], ans: 'огурцы' },
        { q: 'Укажите возвратное местоимение:', opts: ['себя', 'меня', 'кто-то', 'наш'], ans: 'себя' }
      ],
      78: [
        { q: 'Укажите деепричастие совершенного вида:', opts: ['прочитав', 'читая', 'прочитанный', 'читать'], ans: 'прочитав' },
        { q: 'В каком слове после шипящей пишется Ё?', opts: ['шёпот', 'шов', 'капюшон', 'крыжовник'], ans: 'шёпот' },
        { q: 'Укажите действительное причастие настоящего времени:', opts: ['бегущий', 'прочитанный', 'сделанный', 'умытый'], ans: 'бегущий' }
      ],
      911: [
        { q: 'Укажите слово с ВЕРНЫМ ударением (ЕГЭ):', opts: ['звонИт', 'звОнит', 'тОрты', 'шАрфы'], ans: 'звонИт' },
        { q: 'В каком слове пишется НН?', opts: ['стеклянный', 'ветреный', 'серебряный', 'песчаный'], ans: 'стеклянный' },
        { q: 'Вид связи в словосочетании «деревянный дом»:', opts: ['Согласование', 'Управление', 'Примыкание', 'Сочинение'], ans: 'Согласование' }
      ]
    },
    lit: {
      56: [{ q: 'Как звали сына Тараса Бульбы, предавшего Родину?', opts: ['Андрий', 'Остап', 'Вакула', 'Гринёв'], ans: 'Андрий' },
           { q: 'Кто написал рассказ «Муму»?', opts: ['И. С. Тургенев', 'Н. В. Гоголь', 'А. П. Чехов', 'Л. Н. Толстой'], ans: 'И. С. Тургенев' }],
      78: [{ q: 'Кто является автором поэмы «Мцыри»?', opts: ['М. Ю. Лермонтов', 'А. С. Пушкин', 'Н. В. Гоголь', 'И. С. Тургенев'], ans: 'М. Ю. Лермонтов' }],
      911: [{ q: 'Кто написал роман «Преступление и наказание»?', opts: ['Ф. М. Достоевский', 'Л. Н. Толстой', 'А. П. Чехов', 'М. А. Булгаков'], ans: 'Ф. М. Достоевский' }]
    },
    sci: {
      56: [{ q: 'Какой газ необходим растениям для фотосинтеза?', opts: ['Углекислый газ (CO₂)', 'Азот (N₂)', 'Гелий (He)', 'Кислород (O₂)'], ans: 'Углекислый газ (CO₂)' }],
      78: [{ q: 'В каких единицах в СИ измеряется сила?', opts: ['Ньютон (Н)', 'Джоуль (Дж)', 'Ватт (Вт)', 'Паскаль (Па)'], ans: 'Ньютон (Н)' }],
      911: [{ q: 'Первая космическая скорость у Земли:', opts: ['7,9 км/с', '11,2 км/с', '3,0 км/с', '16,7 км/с'], ans: '7,9 км/с' }]
    },
    eng: {
      56: [{ q: 'Choose the correct form: They ___ football every Sunday.', opts: ['play', 'plays', 'playing', 'are play'], ans: 'play' }],
      78: [{ q: 'Choose the past form of the verb «go»:', opts: ['went', 'goed', 'gone', 'going'], ans: 'went' }],
      911: [{ q: 'If I ___ earlier, I wouldn’t have missed the train.', opts: ['had left', 'left', 'would leave', 'have left'], ans: 'had left' }]
    },
    tat: {
      56: [{ q: 'Габдулла Тукайның туган авылы:', opts: ['Кушлавыч', 'Арча', 'Болгар', 'Алабуга'], ans: 'Кушлавыч' }],
      78: [{ q: 'Татар телендә ничә сузык аваз хәрефе бар?', opts: ['12', '10', '8', '6'], ans: '12' }],
      911: [{ q: 'Муса Җәлилнең танылган шигырьләр җыентыгы:', opts: ['«Моабит дәфтәрләре»', '«Шүрәле»', '«Кыйссаи Йосыф»', '«Алтынчәч»'], ans: '«Моабит дәфтәрләре»' }]
    }
  };
})();
(function(){
  const GRADE_DB = window.__V45_DB;
  let historyQ = Array.of();

  window.v45BuildForGrade = function(g, subj, step) {
    const r = (step * 43 + Math.floor(Math.random() * 127)) % 1000;
    const tier = g <= 6 ? '56' : (g <= 8 ? '78' : '911');

    if (subj !== 'math' && GRADE_DB[subj]) {
      const list = GRADE_DB[subj][tier];
      let item = list[r % list.length];
      for (let i = 0; i < list.length; i++) {
        if (!historyQ.includes(list[i].q)) { item = list[i]; break; }
      }
      historyQ.push(item.q);
      if (historyQ.length > 8) historyQ.shift();
      return { q: `[${g} кл.] ` + item.q, opts: item.opts.slice(), ans: item.ans };
    }

    if (tier === '56') {
      const m = r % 3;
      if (m === 0) {
        const p = 11 + (r % 19);
        return { q: `[${g} кл.] Найдите 20% от числа ${p * 5}:`, opts: Array.of(String(p), String(p*2), String(p+5), String(Math.round(p/2))), ans: String(p) };
      } else if (m === 1) {
        const a = 3 + (r % 6), x = 4 + (r % 9), c = 5 + (r % 12);
        return { q: `[${g} кл.] Решите уравнение: ${a}x + ${c} = ${a*x+c}`, opts: Array.of(String(x), String(x+2), String(x-1), String(a+x)), ans: String(x) };
      } else {
        const d = 4 + (r % 7), n = 3 + (r % 5);
        return { q: `[${g} кл.] Вычислите сумму дробей: ${n}/${d*2} + ${n}/${d*2}`, opts: Array.of(`${n}/${d}`, `${n*2}/${d*4}`, `${n}/${d*4}`, '1'), ans: `${n}/${d}` };
      }
    }
    if (tier === '78') {
      const a = 4 + (r % 7), x = 3 + (r % 9), c = 6 + (r % 14);
      return { q: `[${g} кл.] Решите линейное уравнение: ${a}x − ${c} = ${a*x-c}`, opts: Array.of(String(x), String(x+2), String(x-1), String(a+x)), ans: String(x) };
    }
    const b = 2 + (r % 9), xLog = 16 + b;
    const k = 2 + (r % 5), der = 3 * k - 6;
    const c = 6 + (r % 9);
    const pool = Array.of(
      { q: `[${g} кл. • ЕГЭ] Найдите корень уравнения: log₂(x − ${b}) = 4`, opts: Array.of(String(xLog), String(8+b), String(16-b), String(4+b)), ans: String(xLog) },
      { q: `[${g} кл. • ЕГЭ] Вычислите производную f'(1) функции f(x) = ${k}x³ − 3x² + 9`, opts: Array.of(String(der), String(k-3), String(3*k+6), String(6*k-6)), ans: String(der) },
      { q: `[${g} кл. • ЕГЭ] В прямоугольном треугольнике гипотенуза ${c*2}, угол 30°. Найдите меньший катет:`, opts: Array.of(String(c), String(c*2), String(c*3), String(c+4)), ans: String(c) }
    );
    return pool[r % pool.length];
  };
})();
(function(){
  let activeQ = null, pickedAnswer = '';

  setInterval(() => {
    const exitBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    if (!exitBtn) { activeQ = null; pickedAnswer = ''; return; }

    const chkBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /проверить ответ/i.test(b.textContent || ''));
    if (chkBtn) {
      chkBtn.style.marginBottom = '86px';
      if (chkBtn.parentElement) chkBtn.parentElement.style.paddingBottom = '86px';
    }

    const grs = window.v11GetGrades ? v11GetGrades() : Array.of(6);
    if (Math.max.apply(null, grs) < 5) return;

    const txt = document.body.innerText || '';
    const sm = txt.match(/(\d{1,2})\s*\/\s*16/);
    const step = sm ? parseInt(sm.at(1), 10) : 1;

    let subj = 'math';
    if (/русск/i.test(txt)) subj = 'rus';
    else if (/литератур/i.test(txt)) subj = 'lit';
    else if (/окружающ|биолог|физик|хим|естеств/i.test(txt)) subj = 'sci';
    else if (/англ/i.test(txt)) subj = 'eng';
    else if (/татар/i.test(txt)) subj = 'tat';

    const draftBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /черновик/i.test(b.textContent || ''));
    const fiftyBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /50\s*\/\s*50/i.test(b.textContent || ''));
    let qBox = draftBtn ? draftBtn.nextElementSibling : null;
    if (qBox && fiftyBtn && (qBox === fiftyBtn || qBox.contains(fiftyBtn))) qBox = fiftyBtn.previousElementSibling;

    const ansInp = Array.from(document.querySelectorAll('input')).find(i => i.offsetParent && /напиши ответ|введи ответ/i.test(i.placeholder || ''));
    const optBtns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent && b.clientHeight >= 38 && !/проверить|выйти|прослушать|черновик|свернуть|чат|эверест|50\s*\/\s*50/i.test(b.textContent || ''));

    if (qBox && !/^\[\d{1,2}\s*кл\./.test((qBox.textContent || '').trim())) {
      const g = grs[Math.floor(Math.random() * grs.length)];
      const task = window.v45BuildForGrade(g, subj, step * 29);
      activeQ = task; pickedAnswer = '';
      qBox.textContent = task.q; qBox.style.fontSize = '16px'; qBox.style.lineHeight = '1.35';

      if (ansInp) { ansInp.value = ''; ansInp.placeholder = 'Введи ответ (' + g + ' кл.)...'; }
      else if (optBtns.length >= 4) {
        const sh = task.opts.slice().sort(() => Math.random() - 0.5);
        for (let i = 0; i < 4; i++) {
          optBtns[i].style.opacity = '1'; optBtns[i].disabled = false; optBtns[i].textContent = sh[i];
          optBtns[i].style.border = '2px solid #cbd5e1'; optBtns[i].style.background = '#ffffff'; optBtns[i].style.color = '#0f172a';
          optBtns[i].onclick = ev => {
            ev.stopPropagation(); pickedAnswer = sh[i];
            optBtns.forEach(ob => { ob.style.border = '2px solid #cbd5e1'; ob.style.background = '#ffffff'; });
            optBtns[i].style.border = '3px solid #2563eb'; optBtns[i].style.background = '#dbeafe';
          };
        }
      }
    }

    if (chkBtn && !chkBtn.dataset.v45Bound) {
      chkBtn.dataset.v45Bound = '1';
      chkBtn.addEventListener('click', ev => {
        if (!activeQ) return;
        const userAns = ansInp ? (ansInp.value || '').trim().toLowerCase() : pickedAnswer.trim().toLowerCase();
        if (!userAns) { ev.stopImmediatePropagation(); alert(ansInp ? 'Впиши ответ!' : 'Выбери ответ!'); return; }
        ev.stopImmediatePropagation();
        const right = String(activeQ.ans).trim().toLowerCase();
        if (userAns === right || userAns.replace(',', '.') === right.replace(',', '.')) {
          localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins')||'0',10)+5));
          alert('✅ Верно! +5 🪙');
        } else alert('❌ Ошибка! Правильный ответ: ' + activeQ.ans);
        activeQ = null; pickedAnswer = '';
        if (ansInp) {
          Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(ansInp, '1');
          ansInp.dispatchEvent(new Event('input', { bubbles: true }));
          setTimeout(() => chkBtn.click(), 60);
        } else if (optBtns.length > 0) optBtns.at(0).click();
      }, true);
    }
  }, 220);
})();
