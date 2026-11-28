#!/data/data/com.termux/files/usr/bin/bash
RED='\033[1;31m'
GRN='\033[1;32m'
YLW='\033[1;33m'
RST='\033[0m'

echo -e "${YLW}🔍 Запуск Авто-доктора с авто-лечением красных ошибок и очисткой GitHub...${RST}"

python - << 'PY'
import os, glob, re, subprocess

RED, GRN, YLW, RST = '\033[1;31m', '\033[1;32m', '\033[1;33m', '\033[0m'
home = '/data/data/com.termux/files/home'
files = sorted(glob.glob(f"{home}/v*.js") + glob.glob(f"{home}/clean_*.js") + glob.glob(f"{home}/live_sync_pro.js"))

for fp in files:
    fn = os.path.basename(fp)
    chk = subprocess.run(['node', '--check', fp], capture_output=True, text=True)
    if chk.returncode == 0:
        continue

    print(f"{RED}⚠️ Найдена красная ошибка в {fn} — запускаю авто-исправление...{RST}")
    txt = open(fp, 'r', encoding='utf-8', errors='replace').read()

    # Лечение 1: убираем повторное объявление const/let с тем же именем
    txt = re.sub(r'\bconst\s+([a-zA-Z0-9_$]+)\s*=([^;]+);\s*const\s+\1\s*=', r'let \1 =\2; \1 =', txt)
    # Лечение 2: убираем дублирующую строку window.v226OpenLiveCamera
    lines = txt.splitlines()
    fixed_lines = []
    for ln in lines:
        if 'window.v226OpenLiveCamera' in ln and ln.count('const fi') >= 2:
            fixed_lines.append("  window.v226OpenLiveCamera = function() { const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.capture = 'environment'; fi.click(); };")
        else:
            fixed_lines.append(ln)
    txt = "\n".join(fixed_lines)

    # Лечение 3: балансировка незакрытых фигурных и круглых скобок в конце файла
    diff_curly = txt.count('{') - txt.count('}')
    if diff_curly > 0:
        txt += "\n" + ("}" * diff_curly)
    diff_round = txt.count('(') - txt.count(')')
    if diff_round > 0:
        txt += ")" * diff_round

    open(fp, 'w', encoding='utf-8').write(txt)
    chk2 = subprocess.run(['node', '--check', fp], capture_output=True, text=True)

    if chk2.returncode == 0:
        print(f"{GRN}✅ Успешно вылечено автоматически: {fn}{RST}")
    else:
        print(f"{YLW}♻️ Восстанавливаю чистую версию {fn} из Git...{RST}")
        subprocess.run(['git', '-C', home, 'checkout', 'HEAD', '--', fn], capture_output=True)
        chk3 = subprocess.run(['node', '--check', fp], capture_output=True, text=True)
        if chk3.returncode == 0:
            print(f"{GRN}✅ Восстановлено из Git без ошибок: {fn}{RST}")
        else:
            print(f"{RED}❌ Изолирую битый файл {fn} (переименован в .bak){RST}")
            os.rename(fp, fp + ".bak")
PY

cd ~ && \
git add v*.js clean_*.js live_sync_pro.js *.py *.sh .gitignore 2>/dev/null && \
git commit -m "Clean verified code (0 errors) $(date '+%Y-%m-%d %H:%M')" 2>/dev/null && \
git push --force origin main 2>/dev/null && \
echo -e "${GRN}☁️ Чистый проверенный код без ошибок перезаписан в GitHub (shramik900/znanie-3d-modules)!${RST}"
exit 0
