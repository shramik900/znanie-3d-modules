import os, json, random
rng = random.Random(2027)
base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
db_p = f"{base}/assets/db.js"
db = json.loads(open(db_p, "r", encoding="utf-8").read()[len("window.DB = "):-1])

db["races"] = []
for i in range(48):
    a, b = 3+(i%7), 4+((i*2)%6); ans = a*b+(i%9)
    opts = [str(ans), str(ans+7), str(ans-5), str(a+b+10)]; rt = str(ans); rng.shuffle(opts)
    db["races"].append({"t":"s","art":"pic","ico":"🏎️","bg":"#fee2e2","lbl":"Гонки","b":"Математические гонки","q":f"Быстро вычисли: {a} × {b} + {i%9} = ?","o":"|".join(opts),"a":str(opts.index(rt)),"e":f"{a} × {b} + {i%9} = {ans}."})

b_en = [("fox","лиса","🦊"),("bear","медведь","🐻"),("wolf","волк","🐺"),("lion","лев","🦁"),("tiger","тигр","🐯"),("rabbit","кролик","🐰"),("owl","сова","🦉"),("turtle","черепаха","🐢")]
db["beasts"] = []
for i in range(48):
    ew, rw, ic = b_en[i%len(b_en)]; wr = [r for e,r,_ in b_en if r!=rw]; rng.shuffle(wr); opts = [rw]+wr[:3]; rng.shuffle(opts)
    db["beasts"].append({"t":"s","art":"pic","ico":ic,"bg":"#fef3c7","lbl":ew.upper(),"b":"Английский со зверятами","q":f"Зверёк спрашивает: как переводится «{ew.upper()}»?","o":"|".join(opts),"a":str(opts.index(rw)),"e":f"{ic} {ew} — {rw}."})

kp_q = [("Синоним к слову «ХРАБРЫЙ»:","Смелый|Трусливый|Тихий|Грустный","0","Храбрый и смелый."),("Антоним к слову «ЩЕДРЫЙ»:","Жадный|Добрый|Весёлый|Сильный","0","Жадный."),("Что значит «держать язык за зубами»?","Молчать|Громко кричать|Есть конфеты|Чистить зубы","0","Молчать.")]
db["keepers"] = []
for i in range(48):
    q, o, a, e = kp_q[i%len(kp_q)]; pts = o.split("|"); rt = pts[int(a)]; rng.shuffle(pts)
    db["keepers"].append({"t":"s","art":"pic","ico":"🧙‍♂️","bg":"#ede9fe","lbl":"Слова","b":"Хранители слов","q":q,"o":"|".join(pts),"a":str(pts.index(rt)),"e":e})

open(db_p, "w", encoding="utf-8").write("window.DB = " + json.dumps(db, ensure_ascii=False) + ";")
print("✅ Блок 4 готов!")
