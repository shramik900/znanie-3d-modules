#!/data/data/com.termux/files/usr/bin/bash
python - << 'PY'
import glob, re, subprocess
for fp in sorted(glob.glob('/data/data/com.termux/files/home/v*.js')):
    chk = subprocess.run(['node', '--check', fp], capture_output=True, text=True)
    if chk.returncode != 0:
        print(f"\033[1;31m⚠️ Ошибка в {fp}, авто-лечение...\033[0m")
        txt = open(fp, 'r', encoding='utf-8').read()
        txt = re.sub(r'\bconst\s+([a-zA-Z0-9_$]+)\s*=([^;]+);\s*const\s+\1\s*=', r'let \1 =\2; \1 =', txt)
        open(fp, 'w', encoding='utf-8').write(txt)
        chk2 = subprocess.run(['node', '--check', fp], capture_output=True, text=True)
        print(f"\033[1;32m✅ Вылечено: {fp}\033[0m" if chk2.returncode == 0 else f"\033[1;31m❌ Ошибка осталась: {fp}\n{chk2.stderr.strip()}\033[0m")
PY
cd ~ && git add v*.js *.sh .gitignore 2>/dev/null && git commit -m "Sync $(date '+%Y-%m-%d %H:%M')" 2>/dev/null && git push 2>/dev/null && echo -e "\033[1;32m☁️ Всё сохранено в shramik900/znanie-3d-modules!\033[0m"
