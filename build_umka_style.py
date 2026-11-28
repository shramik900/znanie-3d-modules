import os, shutil, subprocess

src_base = os.path.expanduser("~/everest_app")
new_assets = os.path.expanduser("~/olymp_app/assets")

# Копируем наши обновлённые файлы (Ёлочка призов, 100 уникальных билетов, вход без пароля) в проект WebView
for fn in ["index.html", "app.js", "db.js"]:
    s = f"{new_assets}/{fn}"
    if os.path.exists(s):
        shutil.copy2(s, f"{src_base}/assets/{fn}")

# Меняем название приложения на "Умка"
mp = f"{src_base}/AndroidManifest.xml"
man = open(mp, "r", encoding="utf-8").read()
man = man.replace("Эверест 3 класс", "Умка").replace("Олимпиада Эверест", "Умка")
open(mp, "w", encoding="utf-8").write(man)

out = "/sdcard/Download/Umka_Style.apk"
for f in [f"{src_base}/build/unaligned.apk", out]:
    if os.path.exists(f): os.remove(f)

subprocess.run(["aapt2", "link", "-I", f"{src_base}/base.apk", "--manifest", mp, "-A", f"{src_base}/assets", "-o", f"{src_base}/build/unaligned.apk", f"{src_base}/build/res.zip", "--java", f"{src_base}/build/gen"], check=True)
subprocess.run(["zip", "-j", f"{src_base}/build/unaligned.apk", f"{src_base}/build/apk/classes.dex"], check=True)
subprocess.run(["apksigner", "sign", "--ks", f"{src_base}/debug.keystore", "--ks-pass", "pass:android", "--out", out, f"{src_base}/build/unaligned.apk"], check=True)
print("🎉 ГОТОВО! Устанавливай:", out, os.path.getsize(out), "байт")
