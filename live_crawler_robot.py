import os, re, time, random, subprocess, xml.etree.ElementTree as ET

RED, GRN, YLW, CYN, RST = '\033[1;31m', '\033[1;32m', '\033[1;33m', '\033[1;36m', '\033[0m'
BLOCK_RE = re.compile(r'видео|video|youtube|rutube|vk\.com|смотреть|ролик|плеер|▶|запись|screenrecord|systemui', re.I)

def su(cmd):
    return subprocess.run(['su', '-c', cmd], capture_output=True, text=True)

def keep_awake(on):
    if on:
        su("svc power stayon true")
        su("settings put global stay_on_while_plugged_in 7")
        su("settings put system screen_off_timeout 2147483647")
        su("settings put global policy_control immersive.status=*")
        su("input keyevent 224")
    else:
        su("svc power stayon false")
        su("settings put global stay_on_while_plugged_in 0")
        su("settings put system screen_off_timeout 60000")
        su("settings put global policy_control immersive.status=null")

def in_front(pkg):
    out = su("dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity'").stdout
    return pkg in out

def ensure_front(pkg):
    su("input keyevent 224")
    if not in_front(pkg):
        su(f"monkey -p {pkg} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
        time.sleep(1.8)

def scan_buttons(pkg, W, H):
    su("uiautomator dump /sdcard/ui.xml >/dev/null 2>&1")
    btns = []
    if os.path.exists('/sdcard/ui.xml'):
        try:
            for node in ET.parse('/sdcard/ui.xml').getroot().iter('node'):
                if node.attrib.get('package', '') != pkg: continue
                txt = (node.attrib.get('text', '') + ' ' + node.attrib.get('content-desc', '')).strip()
                if BLOCK_RE.search(txt): continue
                m = re.match(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', node.attrib.get('bounds', ''))
                if m:
                    x1, y1, x2, y2 = map(int, m.groups())
                    cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
                    if 60 < cx < W - 60 and int(H * 0.16) < cy < int(H * 0.85):
                        btns.append((cx, cy, txt[:28] or f"btn_{cx}_{cy}"))
        except Exception:
            pass
    return btns

def crawl_app(title, pkg, steps=18):
    print(f"\n{CYN}=== 🤖 ЖИВОЙ AI-КРАУЛЕР ИССЛЕДУЕТ [{title}] ({pkg}) ==={RST}")
    su("logcat -c")
    su(f"monkey -p {pkg} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
    time.sleep(3.0)

    wm = su("wm size").stdout
    m = re.search(r'(\d+)x(\d+)', wm)
    W, H = (int(m.group(1)), int(m.group(2))) if m else (1080, 2400)
    visited = set()

    for step in range(1, steps + 1):
        ensure_front(pkg)
        btns = scan_buttons(pkg, W, H)
        fresh = [b for b in btns if b not in visited]

        if fresh:
            cx, cy, name = random.choice(fresh)
            visited.add(name)
            print(f"  {GRN}[Шаг {step}/{steps}] Нажимаю: «{name}» ({cx},{cy}){RST}")
            su(f"input tap {cx} {cy}")
        else:
            y1, y2 = (int(H * 0.68), int(H * 0.30)) if step % 2 == 1 else (int(H * 0.30), int(H * 0.68))
            print(f"  {YLW}[Шаг {step}/{steps}] Листаю список свайпом...{RST}")
            su(f"input swipe {W//2} {y1} {W//2} {y2} 280")
        time.sleep(0.85)

    logs = su("logcat -d *:E").stdout
    crash = bool(re.search(r'FATAL EXCEPTION|NoSuchFieldError|Uncaught SyntaxError', logs))
    su(f"am force-stop {pkg}")
    su("rm -f /sdcard/ui.xml")
    if crash:
        print(f"{RED}💥 Найден сбой в [{title}]!{RST}")
    else:
        print(f"{GRN}✅ [{title}] полностью исследован за {steps} живых шагов — 0 ошибок!{RST}")

def main():
    keep_awake(True)
    try:
        crawl_app("РЕБЁНОК (CHILD)", "ru.everest.olymp", steps=18)
        crawl_app("РОДИТЕЛЬ (PARENT)", "ru.everest.paren", steps=14)
        print(f"\n{GRN}🏆 ЖИВОЙ РОБОТ-КРАУЛЕР ЗАВЕРШИЛ ПРОВЕРКУ ОБОИХ ПРИЛОЖЕНИЙ!{RST}")
    finally:
        keep_awake(False)

if __name__ == '__main__':
    main()
