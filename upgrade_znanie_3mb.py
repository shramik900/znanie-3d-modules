import os, zipfile, subprocess

src_apk = "/sdcard/Download/Znanie_v2.1.apk"
work_dir = os.path.expanduser("~/umka_3mb_work")
if os.path.exists(work_dir):
    import shutil; shutil.rmtree(work_dir)
os.makedirs(work_dir, exist_ok=True)

# 1. Распаковываем весь 3.12 МБ APK целиком (с db.js 1.65 МБ и voice_tasks.js 4.17 МБ)
with zipfile.ZipFile(src_apk, "r") as z:
    z.extractall(work_dir)

# Удаляем старую подпись META-INF, чтобы переподписать заново
meta = f"{work_dir}/META-INF"
if os.path.exists(meta):
    import shutil; shutil.rmtree(meta)

# 2. Внедряем в родной index.html красивый экран входа по логину и «Ёлочку призов» в стиле Учи.ру
idx_p = f"{work_dir}/assets/index.html"
html = open(idx_p, "r", encoding="utf-8").read()

uchiru_overlay = """
<style>
body{background:#f1f5f9 !important;color:#1e293b !important}
.uz-ov{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;font-family:sans-serif}
.uz-btn{width:100%;max-width:280px;padding:15px;border:none;border-radius:18px;background:linear-gradient(90deg,#f43f5e,#fb7185);color:#fff;font-size:17px;font-weight:800;margin-top:10px}
.uz-banner{background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;border-radius:18px;padding:12px;margin:10px;box-shadow:0 4px 12px rgba(2,132,199,.25);font-family:sans-serif}
</style>
<div id="uz-login" class="uz-ov" style="background:linear-gradient(180deg,#1e1b4b,#0284c7);color:#fff">
  <div style="font-size:58px;margin-bottom:8px">🐻‍❄️</div>
  <h2 style="margin:0 0 6px;color:#fde047">УМКА • ШКОЛА 3 КЛАСС</h2>
  <p style="margin:0 0 14px;color:#e0f2fe;font-size:14px">Введите логин ученика (без пароля)</p>
  <input id="uz-name" type="text" value="Ильдар" style="width:100%;max-width:280px;padding:14px;border-radius:16px;border:2px solid #38bdf8;font-size:18px;font-weight:800;text-align:center">
  <button class="uz-btn" onclick="localStorage.setItem('uz_u',document.getElementById('uz-name').value||'Ильдар');document.getElementById('uz-login').style.display='none';document.getElementById('uz-tree').style.display='flex';">Войти в Умку 🚀</button>
</div>
<div id="uz-tree" class="uz-ov" style="display:none;background:linear-gradient(180deg,#1e1b4b 0%,#312e81 45%,#0284c7 100%);color:#fff;justify-content:space-between">
  <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
    <button onclick="document.getElementById('uz-tree').style.display='none'" style="width:38px;height:38px;border-radius:50%;border:none;background:rgba(255,255,255,.2);color:#fff;font-size:20px">✕</button>
    <div style="background:rgba(255,255,255,.2);padding:6px 14px;border-radius:20px;font-weight:800">🥚 1607 • Умка</div>
    <div style="width:38px"></div>
  </div>
  <div><div style="font-size:34px;font-weight:900;text-shadow:0 3px 0 #7e22ce;line-height:1.05">🎄 ЁЛОЧКА<br><span style="color:#fde047">ПРИЗОВ</span></div><p style="margin:8px 0 0;font-size:14px;color:#e0f2fe;font-weight:700">100 билетов • Голосовая озвучка • Все предметы</p></div>
  <div style="display:flex;gap:10px;width:100%;max-width:360px">
    <div style="background:rgba(255,255,255,.15);border-radius:18px;padding:12px 8px;flex:1"><div style="font-size:42px">🐻‍❄️</div><div style="font-size:12px;font-weight:700">Умка</div></div>
    <div style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:12px 8px;flex:1"><div style="font-size:34px;font-weight:900">🦖</div><div style="font-size:12px;font-weight:800">Гриша</div></div>
    <div style="background:#a855f7;border:3px solid #facc15;border-radius:18px;padding:12px 8px;flex:1"><div style="font-size:34px;font-weight:900">🏆</div><div style="font-size:12px;font-weight:800">Лига</div></div>
  </div>
  <button class="uz-btn" onclick="document.getElementById('uz-tree').style.display='none'">Решать билеты 🚀</button>
</div>
<div class="uz-banner">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <b>🏆 Лига Умки • 3 класс</b>
    <button onclick="document.getElementById('uz-tree').style.display='flex'" style="background:#fde047;color:#0f172a;border:none;border-radius:12px;padding:4px 10px;font-weight:800;font-size:12px">🎄 Ёлочка</button>
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <div style="flex:1;background:#fff;color:#0f172a;padding:6px 10px;border-radius:12px;font-weight:800;font-size:12px">🎯 Цель дня: 10 билетов</div>
    <div style="background:#fef3c7;color:#b45309;padding:6px 10px;border-radius:12px;font-weight:800;font-size:12px">🔥 Серия: 1 дн.</div>
  </div>
</div>
"""

html = html.replace("<body>", "<body>\n" + uchiru_overlay)
html = html.replace("Эверест 3 класс", "Умка").replace("Знание", "Умка")
open(idx_p, "w", encoding="utf-8").write(html)

# 3. Запаковываем обратно в APK (сохраняя все 3.12 МБ данных и озвучки) и подписываем
unsigned_apk = os.path.expanduser("~/umka_3mb_unsigned.apk")
final_apk = "/sdcard/Download/Umka_Super_3MB.apk"
for p in [unsigned_apk, final_apk]:
    if os.path.exists(p): os.remove(p)

with zipfile.ZipFile(unsigned_apk, "w", zipfile.ZIP_DEFLATED) as zout:
    for root, _, files in os.walk(work_dir):
        for fn in files:
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, work_dir)
            # resources.arsc в Android должен храниться без сжатия (STORED)
            if rel == "resources.arsc":
                zout.write(full, rel, compress_type=zipfile.ZIP_STORED)
            else:
                zout.write(full, rel)

ks = os.path.expanduser("~/olymp_app/debug.keystore")
subprocess.run(["apksigner", "sign", "--ks", ks, "--ks-pass", "pass:android", "--out", final_apk, unsigned_apk], check=True)
print("🎉 ГОТОВО! Полноценный APK с 3 МБ базы, озвучкой, Умкой и Учи.ру собран:", final_apk, os.path.getsize(final_apk), "байт")
