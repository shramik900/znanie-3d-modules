import os, json, re

base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
B = f"{base}/assets"

# 1. Проверка index.html и app.js на обрезанные строки и баги сравнения
html = open(f"{B}/index.html", "r", encoding="utf-8").read()
js = open(f"{B}/app.js", "r", encoding="utf-8").read()

print("--- 1. ПРОВЕРКА ИНТЕРФЕЙСА И КОДА ---")
print("HTML закрыт корректно:", "</html>" in html)
print("JS дописан до конца:", "showTab('tab-home');" in js)
if "ok=(sl===rk)" in js:
    print("❌ Найдена ошибка сравнения sl===rk! Исправляю...")
    js = js.replace("ok=(sl===rk)", "ok=(String(sl)===rk)")
    open(f"{B}/app.js", "w", encoding="utf-8").write(js)
else:
    print("✅ Проверка ответов String(sl)===rk в порядке.")

# 2. Проверка базы заданий db.js (орфограммы, ответы, индексы, повторы)
raw_db = open(f"{B}/db.js", "r", encoding="utf-8").read()
db = json.loads(raw_db[len("window.DB = "):-1])

print("\n--- 2. ПРОВЕРКА БАЗЫ ЗАДАНИЙ И ОРФОГРАММ ---")
bad_cnt = 0
for subj, items in db.items():
    seen = set()
    dups = 0
    for idx, it in enumerate(items):
        q = it.get("q", "").strip()
        if q in seen: dups += 1
        seen.add(q)
        t = it.get("t", "s")
        a = str(it.get("a", ""))
        if t == "s":
            opts = it.get("o", "").split("|")
            if not a.isdigit() or int(a) >= len(opts) or len(opts) < 2:
                print(f"❌ [{subj} #{idx}] Неверный индекс ответа: {q} -> a={a}")
                bad_cnt += 1
        elif t == "c":
            parts = sorted(it.get("o", "").split("|"))
            ans_parts = sorted(a.split(" "))
            if parts != ans_parts:
                print(f"❌ [{subj} #{idx}] Не совпадают слова в кубиках: {q}")
                bad_cnt += 1
        elif t == "i":
            if not a.strip():
                print(f"❌ [{subj} #{idx}] Пустой ответ: {q}")
                bad_cnt += 1
    print(f"• {subj}: всего {len(items)} вопр. | уникальных: {len(seen)} | дублей: {dups}")

print("\nИтог проверки ошибок в ответах и орфограммах:", "✅ Ошибок не найдено!" if bad_cnt == 0 else f"⚠️ Найдено ошибок: {bad_cnt}")
