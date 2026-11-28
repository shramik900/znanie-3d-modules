import os, re, time, random, subprocess, threading, xml.etree.ElementTree as ET

GRN, YLW, CYN, RED, RST = '\033[1;32m', '\033[1;33m', '\033[1;36m', '\033[1;31m', '\033[0m'
home, out_dir = '/data/data/com.termux/files/home', '/sdcard/Download/Znanie_3D_Final'
BLOCK_RE = re.compile(r'видео|video|youtube|rutube|vk\.com|смотреть|ролик|плеер|▶|запись|screenrecord|systemui', re.I)

def su(cmd): return subprocess.run(['su', '-c', cmd], capture_output=True, text=True)

def _screen_keeper():
    while getattr(threading.current_thread(), "run", True):
        su("svc power stayon true")
        su("settings put global stay_on_while_plugged_in 7")
        su("settings put system screen_off_timeout 2147483647")
        su("settings put global policy_control immersive.status=*")
        su("input keyevent 224")
        time.sleep(5)

def in_front(pkg): return pkg in su("dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity'").stdout

def ensure_front(pkg):
    su("input keyevent 224")
    if not in_front(pkg):
        su(f"monkey -p {pkg} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
        time.sleep(1.8)

def scan_btns(pkg, W, H):
    su("uiautomator dump /sdcard/ui.xml >/dev/null 2>&1")
    pts = []
    if os.path.exists('/sdcard/ui.xml'):
        try:
            for n in ET.parse('/sdcard/ui.xml').getroot().iter('node'):
                if n.attrib.get('package', '') != pkg: continue
                t = (n.attrib.get('text', '') + ' ' + n.attrib.get('content-desc', '')).strip()
                if BLOCK_RE.search(t): continue
                m = re.match(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', n.attrib.get('bounds', ''))
                if m:
                    x1, y1, x2, y2 = map(int, m.groups())
                    cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
                    if 45 < cx < W - 45 and int(H * 0.14) < cy < int(H * 0.88):
                        pts.append((cx, cy, t[:28] or f"btn_{cx}_{cy}"))
        except Exception: pass
    return pts

def test_pkg(title, pkg, steps=30):
    print(f"\n{CYN}=== 🔬 ПРОВЕРКА [{title}] ({pkg}) ==={RST}")
    su("logcat -c")
    su(f"monkey -p {pkg} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
    time.sleep(2.8)
    m = re.search(r'(\d+)x(\d+)', su("wm size").stdout)
    W, H = (int(m.group(1)), int(m.group(2))) if m else (1080, 2400)
    seen = set()
    for s in range(1, steps + 1):
        ensure_front(pkg)
        fresh = [b for b in scan_btns(pkg, W, H) if b[2] not in seen]
        if fresh:
            cx, cy, nm = fresh[0]
            seen.add(nm)
            print(f"  {GRN}[{s}/{steps}] Нажимаю: «{nm}»{RST}")
            su(f"input tap {cx} {cy}")
            time.sleep(0.85)
            if s % 3 == 0: su("input keyevent 4"); time.sleep(0.5)
        else:
            y1, y2 = (int(H * 0.68), int(H * 0.28)) if (s % 4) in (1, 2) else (int(H * 0.28), int(H * 0.68))
            print(f"  {YLW}[{s}/{steps}] Прокручиваю экран...{RST}")
            su(f"input swipe {W//2} {y1} {W//2} {y2} 280")
            time.sleep(0.75)
    err = bool(re.search(r'FATAL EXCEPTION|NoSuchFieldError|Uncaught SyntaxError', su("logcat -d").stdout))
    su(f"am force-stop {pkg}; rm -f /sdcard/ui.xml")
    return not err

t_scr = threading.Thread(target=_screen_keeper, daemon=True)
t_scr.start()
cycle = 0
try:
    while True:
        cycle += 1
        print(f"\n{YLW}🔁 ЦИКЛ НЕПРЕРЫВНОЙ ПРОВЕРКИ И РЕМОНТА №{cycle} (остановить: Ctrl+C)...{RST}")
        subprocess.run(['bash', f'{home}/autofix.sh'], check=False)
        subprocess.run(['python', f'{home}/doctor_v240.py'], check=False)
        su(f"pm install -r -g {out_dir}/Znanie_3D_Child_v244.0.apk >/dev/null 2>&1")
        su(f"pm install -r -g {out_dir}/Znanie_3D_Parent_v244.0.apk >/dev/null 2>&1")
        ok = test_pkg("РЕБЁНОК", "ru.everest.olymp", 30) and test_pkg("РОДИТЕЛЬ", "ru.everest.paren", 22)
        print(f"{GRN if ok else RED}{'🏆 Цикл пройден без ошибок!' if ok else '🛠️ Обнаружен сбой — перезаписываю и повторяю!'}{RST}")
        time.sleep(2)
except KeyboardInterrupt:
    print(f"\n{YLW}⏹️ Остановлено пользователем.{RST}")
finally:
    t_scr.run = False
    su("svc power stayon false; settings put global stay_on_while_plugged_in 0; settings put system screen_off_timeout 60000; settings put global policy_control immersive.status=null")
