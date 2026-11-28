import os, zipfile, shutil

src_apk = "/sdcard/Download/Znanie_v2.1.apk"
w = os.path.expanduser("~/umka_final_work")
if os.path.exists(w): shutil.rmtree(w)
os.makedirs(w, exist_ok=True)

with zipfile.ZipFile(src_apk, "r") as z:
    z.extractall(w)

if os.path.exists(f"{w}/META-INF"): shutil.rmtree(f"{w}/META-INF")

# Переименовываем в "Умка" в resources.arsc
arsc_p = f"{w}/resources.arsc"
if os.path.exists(arsc_p):
    data = open(arsc_p, "rb").read()
    for old_s in ["Эверест 3 класс", "Олимпиада Эверест", "Знание"]:
        ob = old_s.encode("utf-8")
        nb = ("Умка" + " " * (len(ob) - len("Умка".encode("utf-8")))).encode("utf-8")
        if len(ob) == len(nb):
            data = data.replace(ob, nb)
    open(arsc_p, "wb").write(data)

# Исправляем названия предметов в app.js
app_p = f"{w}/assets/app.js"
js = open(app_p, "r", encoding="utf-8").read()
js = js.replace("'Env'", "'Окружающий мир'").replace('"Env"', '"Окружающий мир"')
js = js.replace("'Музыка и Искусство'", "'Русский и Литература (вместе)'").replace('"Музыка и Искусство"', '"Русский и Литература (вместе)"')
open(app_p, "w", encoding="utf-8").write(js)

print("✅ Шаг 1 готов: 3 МБ база и озвучка распакованы в ~/umka_final_work!")
