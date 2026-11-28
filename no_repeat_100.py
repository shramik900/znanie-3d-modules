import os

app_p = os.path.expanduser("~/olymp_app/assets/app.js")
js = open(app_p, "r", encoding="utf-8").read()

new_gen = """function build100Pool(sid) {
  const baseQ = getPool(sid);
  const res = baseQ.slice();
  const seen = new Set(res.map(x => x.q.trim()));
  const addQ = (obj) => {
    if (res.length >= 1600 || seen.has(obj.q.trim())) return;
    seen.add(obj.q.trim());
    res.push(obj);
  };

  if (sid === 'math' || sid === 'races') {
    for (let a = 2; a <= 18 && res.length < 1600; a++) {
      for (let b = 2; b <= 18 && res.length < 1600; b++) {
        for (let c = 1; c <= 20 && res.length < 1600; c++) {
          const ans = a * b + c;
          const q = (sid === 'races' ? 'Гонка: вычисли ' : 'Вычисли: ') + a + ' × ' + b + ' + ' + c + ' = ?';
          const opts = [String(ans), String(ans + 6), String(ans - 4), String(a + b + c)];
          opts.sort((x, y) => ((x.charCodeAt(0) + a + b) % 3) - 1);
          addQ({t:'s', art:'pic', ico:(sid==='races'?'🏎️':'🔢'), bg:'#e0f2fe', lbl:(sid==='races'?'Гонки':'Счёт'), b:(sid==='races'?'Математические гонки':'Вычисления'), q:q, o:opts.join('|'), a:String(opts.indexOf(String(ans))), e:a+' × '+b+' + '+c+' = '+ans+'.'});
        }
      }
    }
  } else if (sid === 'eng' || sid === 'beasts') {
    const nums = [['one','один'],['two','два'],['three','три'],['four','четыре'],['five','пять'],['six','шесть'],['seven','семь'],['eight','восемь'],['nine','девять'],['ten','десять']];
    const cols = [['red','красный'],['blue','синий'],['green','зелёный'],['yellow','жёлтый'],['white','белый'],['black','чёрный'],['pink','розовый'],['grey','серый']];
    const anims = [['cat','кошка','🐱'],['dog','собака','🐶'],['fox','лиса','🦊'],['bear','медведь','🐻'],['wolf','волк','🐺'],['lion','лев','🦁'],['tiger','тигр','🐯'],['rabbit','кролик','🐰'],['owl','сова','🦉'],['frog','лягушка','🐸'],['fish','рыба','🐟'],['bird','птица','🐦'],['duck','утка','🦆'],['horse','лошадь','🐴'],['mouse','мышь','🐭'],['apple','яблоко','🍎'],['book','книга','📖'],['car','машина','🚗'],['ball','мяч','⚽'],['star','звезда','⭐']];
    for (let n of nums) {
      for (let c of cols) {
        for (let a of anims) {
          if (res.length >= 1600) break;
          const enPh = n[0] + ' ' + c[0] + ' ' + a[0];
          const ruPh = n[1] + ' ' + c[1] + ' ' + a[1];
          const shuf = enPh.split(' ').reverse();
          addQ({t:'c', art:'pic', ico:a[2], bg:'#fef3c7', lbl:'English', b:'Кубики фраз', q:'Собери по-английски из кубиков: «' + ruPh + '»', o:shuf.join('|'), a:enPh, e:a[2] + ' ' + enPh + ' — ' + ruPh + '.'});
        }
      }
    }
  } else if (sid === 'tat') {
    const nums = [['бер','один'],['ике','два'],['өч','три'],['дүрт','четыре'],['биш','пять'],['алты','шесть'],['җиде','семь'],['сигез','восемь'],['тугыз','девять'],['ун','десять']];
    const cols = [['кызыл','красный'],['сары','жёлтый'],['яшел','зелёный'],['зәңгәр','синий'],['ак','белый'],['кара','чёрный'],['матур','красивый'],['зур','большой']];
    const nouns = [['мәче','кошка','🐱'],['эт','собака','🐶'],['төлке','лиса','🦊'],['аю','медведь','🐻'],['куян','заяц','🐰'],['алма','яблоко','🍎'],['китап','книга','📖'],['чәчәк','цветок','🌷'],['агач','дерево','🌳'],['туп','мяч','⚽'],['машина','машина','🚗'],['кош','птица','🐦'],['балык','рыба','🐟'],['өй','дом','🏠'],['көн','день','🌞'],['дус','друг','🤝'],['каләм','ручка','🖊️'],['дәфтәр','тетрадь','📒'],['сәгать','часы','⏰'],['йолдыз','звезда','⭐']];
    for (let n of nums) {
      for (let c of cols) {
        for (let w of nouns) {
          if (res.length >= 1600) break;
          const tatPh = n[0] + ' ' + c[0] + ' ' + w[0];
          const ruPh = n[1] + ' ' + c[1] + ' ' + w[1];
          const shuf = tatPh.split(' ').reverse();
          addQ({t:'c', art:'pic', ico:w[2], bg:'#ccfbf1', lbl:'Татарча', b:'Кубики • Татар теле', q:'Собери по-татарски из кубиков: «' + ruPh + '»', o:shuf.join('|'), a:tatPh, e:w[2] + ' ' + tatPh + ' — ' + ruPh + '.'});
        }
      }
    }
  } else if (sid === 'fin') {
    for (let p = 10; p <= 85 && res.length < 1600; p += 3) {
      for (let k = 2; k <= 9 && res.length < 1600; k++) {
        for (let m = 50; m <= 500 && res.length < 1600; m += 50) {
          const cost = p * k;
          if (m >= cost) {
            const ch = m - cost;
            addQ({t:'i', art:'pic', ico:'💳', bg:'#e0f2fe', lbl:'Сдача', b:'Финансовая грамотность', q:'Покупатель дал кассиру ' + m + ' руб. за ' + k + ' товаров по ' + p + ' руб. Сколько рублей сдачи он получит?', a:String(ch), e:m + ' − (' + k + ' × ' + p + ') = ' + ch + ' руб.'});
          }
        }
      }
    }
  } else {
    let step = 1;
    while (res.length < 1600) {
      const a = (step % 15) + 2, b = ((step * 3) % 12) + 2, d = Math.floor(step / 15) + 1;
      const ans = a * b + d;
      const q = (sid === 'prog' ? 'Робот прошёл ' + a + ' кругов по ' + b + ' клеток и ещё ' + d + ' кл. Сколько всего клеток?' :
                 sid === 'chess' ? 'В турнире сыграно ' + a + ' туров по ' + b + ' партий и ' + d + ' финал. Сколько всего партий?' :
                 'Логическая задача: в ' + a + ' рядах по ' + b + ' предметов и ещё ' + d + ' отдельно. Сколько всего?');
      addQ({t:'i', art:'pic', ico:(sid==='prog'?'💻':(sid==='chess'?'♟️':'🧠')), bg:'#f3e8ff', lbl:'Задача', b:'Смекалка и логика', q:q, a:String(ans), e:a + ' × ' + b + ' + ' + d + ' = ' + ans + '.'});
      step++;
    }
  }
  return res.slice(0, 1600);
}
"""

if "build100Pool" in js:
    s = js.find("function build100Pool(sid)")
    e = js.find("function renderList(")
    js = js[:s] + new_gen + "\n" + js[e:]
else:
    js = js.replace("function renderList(", new_gen + "\nfunction renderList(")

js = js.replace("Math.max(1,Math.floor(getPool(s.id).length/16))", "100")
js = js.replace("Math.max(1,Math.floor(getPool(sid).length/16))", "100")
js = js.replace("launch(getPool(curSubj).slice(ti*16,ti*16+16),'ticket','Билет №'+(ti+1));", "launch(build100Pool(curSubj).slice(ti*16,ti*16+16),'ticket','Билет №'+(ti+1));")
js = js.replace("launch(getPool(curSubj).sort(()=>Math.random()-.5).slice(0,16),'exam','🎯 Экзамен');", "launch(build100Pool(curSubj).sort(()=>Math.random()-.5).slice(0,16),'exam','🎯 Экзамен');")

open(app_p, "w", encoding="utf-8").write(js)
print("✅ Генератор 100 уникальных билетов успешно встроен в ~/olymp_app/assets/app.js!")
