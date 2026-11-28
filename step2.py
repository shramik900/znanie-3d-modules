import os, subprocess
BASE = os.path.expanduser("~/everest_app")
html = """<!DOCTYPE html>
<html lang="ru"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>
*{box-sizing:border-box;font-family:sans-serif;-webkit-tap-highlight-color:transparent}
body{margin:0;min-height:100vh;background:linear-gradient(180deg,#0f2027,#203a43,#2c5364);color:#fff;display:flex;flex-direction:column;align-items:center}
.hd{width:100%;padding:16px;text-align:center;background:rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.15)}
.hd h1{margin:0;font-size:21px;color:#ffd700}.hd p{margin:4px 0 0;font-size:13px;color:#cde8f6}
.ct{width:100%;max-width:480px;padding:16px}
.bn{background:linear-gradient(135deg,#1e3c72,#2a5298);border-radius:20px;padding:14px;margin-bottom:16px;border:1px solid rgba(255,255,255,.2)}
.bn svg{width:100%;height:80px;display:block}
.gr{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cd{background:rgba(255,255,255,.12);border-radius:18px;padding:16px 10px;text-align:center;border:1px solid rgba(255,255,255,.2)}
.cd:active{transform:scale(.96)}.ic{font-size:34px;display:block;margin-bottom:6px}
.bx{background:#fff;color:#1f2937;border-radius:22px;padding:18px;display:none}
.pw{background:#e5e7eb;height:9px;border-radius:99px;overflow:hidden;margin-bottom:12px}
.pb{height:100%;background:linear-gradient(90deg,#00c6ff,#0072ff);width:0%;transition:.3s}
.bg{display:inline-block;background:#e0f2fe;color:#0369a1;font-size:12px;font-weight:700;padding:4px 10px;border-radius:12px;margin-bottom:8px}
.qt{font-size:16px;font-weight:700;line-height:1.4;margin-bottom:14px}
.op{width:100%;text-align:left;padding:12px 14px;margin-bottom:9px;border-radius:14px;border:2px solid #e5e7eb;background:#f9fafb;font-size:15px;font-weight:600}
.op.sel{border-color:#2563eb;background:#eff6ff;color:#1d4ed8}
.op.ok{border-color:#16a34a;background:#dcfce7;color:#15803d}
.op.bad{border-color:#dc2626;background:#fee2e2;color:#b91c1c}
.in{width:100%;padding:13px;border-radius:14px;border:2px solid #cbd5e1;font-size:16px;margin-bottom:10px}
.bt{width:100%;padding:14px;border:none;border-radius:14px;background:linear-gradient(90deg,#f59e0b,#d97706);color:#fff;font-size:16px;font-weight:700;margin-top:6px}
.ht{font-size:13px;padding:10px;border-radius:12px;margin-top:10px;display:none}
.dp{text-align:center;display:none;background:#fff;color:#1f2937;border-radius:22px;padding:22px 16px;border:4px solid #fbbf24}
</style></head><body>
<div class="hd"><h1>🏔 ОЛИМПИАДА ЭВЕРЕСТ</h1><p>Тренажёр умников • 3 класс</p></div>
<div class="ct"><div id="menu"><div class="bn"><svg viewBox="0 0 320 90">
<circle cx="40" cy="20" r="2.5" fill="#ffd700"/><circle cx="270" cy="18" r="3" fill="#ffd700"/>
<polygon points="20,90 105,22 185,90" fill="#4facfe" opacity=".7"/>
<polygon points="105,22 86,38 97,35 105,43 114,35 124,38" fill="#fff"/>
<polygon points="115,90 205,12 295,90" fill="#00f2fe" opacity=".85"/>
<polygon points="205,12 182,33 195,29 205,39 216,29 228,33" fill="#fff"/>
</svg><div style="text-align:center;font-size:13px;color:#e0f2fe">Выбери предмет и покори вершину!</div></div>
<div class="gr">
<div class="cd" onclick="st('rus')"><span class="ic">✍️</span><b>Русский язык</b><div style="font-size:12px;color:#a8d8ea">Слова и загадки</div></div>
<div class="cd" onclick="st('env')"><span class="ic">🌍</span><b>Окружающий мир</b><div style="font-size:12px;color:#a8d8ea">Природа и космос</div></div>
<div class="cd" onclick="st('lit')"><span class="ic">📚</span><b>Литература</b><div style="font-size:12px;color:#a8d8ea">Сказки и герои</div></div>
<div class="cd" onclick="st('mix')"><span class="ic">🏆</span><b>Супер-турнир</b><div style="font-size:12px;color:#a8d8ea">Смешанный тест</div></div>
</div></div>
<div id="quiz" class="bx"><div style="display:flex;justify-content:space-between;margin-bottom:8px">
<span id="cnt" style="font-size:13px;font-weight:700;color:#6b7280"></span>
<span onclick="hm()" style="font-size:13px;color:#ef4444;font-weight:700">✕ Выйти</span></div>
<div class="pw"><div id="pb" class="pb"></div></div><div id="bg" class="bg"></div>
<div id="qt" class="qt"></div><div id="ops"></div><div id="ht" class="ht"></div>
<button id="cb" class="bt" onclick="sub()">Проверить</button></div>
<div id="dip" class="dp"><div style="font-size:44px">🏅</div><h2 style="margin:6px 0;color:#b45309">ДИПЛОМ ПОКОРИТЕЛЯ</h2>
<div id="strs" style="font-size:36px;margin:8px 0"></div><div id="scr" style="font-size:17px;font-weight:800;color:#1e3a8a;margin-bottom:14px"></div>
<button class="bt" onclick="hm()">Выбрать другой предмет</button></div></div>
<script>
const DB={
rus:[
{t:'s',b:'Найди лишнее',q:'Какое слово НЕ однокоренное к слову «СОЛЬ»?',o:['Солонка','Солянка','Солнечный','Засолить'],a:2,e:'«Солнечный» от слова «солнце».'},
{t:'i',b:'Впиши слово',q:'Начальная страница книги с автором и названием?',a:['титульный лист','титул','титульный'],e:'Это титульный лист.'},
{t:'m',b:'Выбери 2 ответа',q:'Где пишется непроизносимая «Т»?',o:['Звёз..ный','Чудес..ный','Мес..ность','Вкус..ный'],a:[0,2],e:'Звёздный (звезда), местность (место).'},
{t:'s',b:'Фразеологизмы',q:'Что значит «бить баклуши»?',o:['Рубить дрова','Бездельничать','Играть на барабане','Кричать'],a:1,e:'Это значит бездельничать.'},
{t:'i',b:'Загадка',q:'Корень в «цене», в «очерке» приставка, суффикс в «тетрадке», вся — в дневнике. Что это?',a:['оценка'],e:'О-цен-к-а = оценка!'}
],
env:[
{t:'s',b:'Природа',q:'Самое глубокое пресное озеро в мире?',o:['Ладожское','Байкал','Онежское','Каспийское'],a:1,e:'Озеро Байкал (1642 м).'},
{t:'m',b:'Выбери 2 ответа',q:'Кто впадает в зимнюю спячку?',o:['Бурый медведь','Заяц-беляк','Ёж','Лисица'],a:[0,2],e:'Медведь и ёж спят зимой.'},
{t:'i',b:'Космос',q:'Ближайшая к Земле звезда, дающая свет и тепло?',a:['солнце'],e:'Это Солнце.'},
{t:'s',b:'Лес',q:'С какой стороны деревьев чаще растёт мох?',o:['С южной','С северной','С восточной','С западной'],a:1,e:'С северной стороны.'},
{t:'s',b:'Экология',q:'Для чего создана Красная книга?',o:['Для рецептов','Для охраны редких видов','Для туристов','Для сказок'],a:1,e:'Для охраны редких растений и животных.'}
],
lit:[
{t:'s',b:'Сказки Пушкина',q:'Сколько лет жили старик со старухой у синего моря?',o:['10 лет','20 лет','30 лет и 3 года','50 лет'],a:2,e:'Ровно тридцать лет и три года.'},
{t:'i',b:'Герои книг',q:'Коротышка из Цветочного города в голубой шляпе?',a:['незнайка'],e:'Это Незнайка.'},
{t:'m',b:'Выбери 2 басни',q:'Какие произведения написал И.А. Крылов?',o:['Стрекоза и Муравей','Мойдодыр','Ворона и Лисица','Конёк-Горбунок'],a:[0,2],e:'«Стрекоза и Муравей» и «Ворона и Лисица».'},
{t:'s',b:'Фольклор',q:'«Без труда не выловишь и рыбку из пруда» — это...',o:['Скороговорка','Пословица','Считалка','Небылица'],a:1,e:'Это пословица.'},
{t:'i',b:'Сказки',q:'Что потеряла Золушка на балу в полночь?',a:['туфелька','хрустальная туфелька','туфельку'],e:'Хрустальную туфельку.'}
]};
let ls=[],ix=0,sc=0,sl=[],ck=false;
function st(s){ls=(s==='mix'?[...DB.rus,...DB.env,...DB.lit]:DB[s]).slice().sort(()=>Math.random()-.5).slice(0,5);ix=0;sc=0;document.getElementById('menu').style.display='none';document.getElementById('dip').style.display='none';document.getElementById('quiz').style.display='block';rn()}
function rn(){ck=false;sl=[];const it=ls[ix];document.getElementById('cnt').innerText=`Вопрос ${ix+1} из ${ls.length}`;document.getElementById('pb').style.width=`${(ix/ls.length)*100}%`;document.getElementById('bg').innerText=it.b;document.getElementById('qt').innerText=it.q;document.getElementById('ht').style.display='none';document.getElementById('cb').innerText='Проверить';const ar=document.getElementById('ops');ar.innerHTML='';if(it.t==='s'||it.t==='m'){it.o.forEach((tx,i)=>{const b=document.createElement('button');b.className='op';b.innerText=tx;b.onclick=()=>{if(ck)return;if(it.t==='s'){sl=[i];document.querySelectorAll('.op').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}else{sl=sl.includes(i)?sl.filter(x=>x!==i):[...sl,i];b.classList.toggle('sel')}};ar.appendChild(b)})}else{const ip=document.createElement('input');ip.id='ut';ip.className='in';ip.placeholder='Напиши ответ...';ar.appendChild(ip)}}
function sub(){if(ck){ix++;ix<ls.length?rn():fn();return}const it=ls[ix];let ok=false;if(it.t==='s'){if(!sl.length)return;ok=sl[0]===it.a}else if(it.t==='m'){if(!sl.length)return;ok=[...sl].sort().join(',')===[...it.a].sort().join(',')}else{const v=(document.getElementById('ut').value||'').trim().toLowerCase().replace(/ё/g,'е');if(!v)return;ok=it.a.some(x=>x.replace(/ё/g,'е')===v)}ck=true;if(ok)sc++;if(it.t!=='i'){const ca=Array.isArray(it.a)?it.a:[it.a];document.querySelectorAll('.op').forEach((b,i)=>{if(ca.includes(i))b.classList.add('ok');else if(sl.includes(i))b.classList.add('bad')})}const h=document.getElementById('ht');h.style.display='block';h.style.background=ok?'#dcfce7':'#fee2e2';h.style.color=ok?'#166534':'#991b1b';h.innerHTML=`<b>${ok?'✅ Верно!':'❌ Ошибка.'}</b> ${it.e}`;document.getElementById('cb').innerText=ix+1<ls.length?'Дальше ➔':'Диплом 🏆'}
function fn(){document.getElementById('quiz').style.display='none';document.getElementById('dip').style.display='block';const p=Math.round((sc/ls.length)*100);document.getElementById('scr').innerText=`Верных ответов: ${sc} из ${ls.length} (${p}%)`;document.getElementById('strs').innerText=p>=80?'⭐⭐⭐':(p>=50?'⭐⭐':'⭐')}
function hm(){document.getElementById('quiz').style.display='none';document.getElementById('dip').style.display='none';document.getElementById('menu').style.display='block'}
</script></body></html>"""

with open(f"{BASE}/assets/index.html", "w", encoding="utf-8") as f:
    f.write(html)

ajar = os.path.expanduser("~/everest_app/android.jar")
if not ajar:
    print("Скачиваю android.jar...")
    subprocess.run(["wget", "-q", "https://github.com", "-O", f"{BASE}/android.jar"], check=True)
    ajar = f"{BASE}/android.jar"

print("Сборка APK...")
subprocess.run(["aapt2", "compile", "--dir", f"{BASE}/res", "-o", f"{BASE}/build/res.zip"], check=True)
subprocess.run(["aapt2", "link",  "-I", os.path.expanduser("~/everest_app/base.apk"), "--manifest", f"{BASE}/AndroidManifest.xml", "-A", f"{BASE}/assets", "-o", f"{BASE}/build/unaligned.apk", f"{BASE}/build/res.zip", "--java", f"{BASE}/build/gen"], check=True)
subprocess.run(["javac", "--release", "11", "-cp", os.path.expanduser("~/everest_app/stub"), "-d", f"{BASE}/build/obj", f"{BASE}/src/ru/everest/olymp/MainActivity.java", f"{BASE}/build/gen/ru/everest/olymp/R.java"], check=True)
cls = [os.path.join(r, f) for r, d, fs in os.walk(f"{BASE}/build/obj") for f in fs if f.endswith(".class")]
subprocess.run(["d8", "--lib", os.path.expanduser("~/everest_app/stub"), "--output", f"{BASE}/build/apk"] + cls, check=True)
subprocess.run(["zip", "-j", f"{BASE}/build/unaligned.apk", f"{BASE}/build/apk/classes.dex"], check=True)

os.makedirs("/sdcard/Download", exist_ok=True)
out = "/sdcard/Download/Everest_3klass.apk"
subprocess.run(["keytool", "-genkey", "-v", "-keystore", f"{BASE}/debug.keystore", "-storepass", "android", "-alias", "androiddebugkey", "-keypass", "android", "-keyalg", "RSA", "-keysize", "2048", "-validity", "10000", "-dname", "CN=Everest,O=Olymp,C=RU"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
subprocess.run(["apksigner", "sign", "--ks", f"{BASE}/debug.keystore", "--ks-pass", "pass:android", "--out", out, f"{BASE}/build/unaligned.apk"], check=True)
print(f"\n🎉 ГОТОВО! Устанавливай: {out}")
