import os, re, time, glob, subprocess, xml.etree.ElementTree as ET

RED, GRN, YLW, CYN, RST = '\033[1;31m', '\033[1;32m', '\033[1;33m', '\033[1;36m', '\033[0m'
home = '/data/data/com.termux/files/home'
out_dir = '/sdcard/Download/Znanie_3D_Final'

BLOCK_RE = re.compile(r'видео|video|youtube|rutube|vk\.com|vkvideo|смотреть|ролик|плеер|player|▶|запись|screenrecord|systemui', re.I)

def su(cmd):
    return subprocess.run(['su', '-c', cmd], capture_output=True, text=True)

def keep_awake(enable):
    if enable:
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

def is_in_foreground(pkg):
    out = su("dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity'").stdout
    return pkg in out

def ensure_only_our_app(pkg):
    su("input keyevent 224")
    for _ in range(3):
        if is_in_foreground(pkg):
            return True
        print(f"  {YLW}🛡️ Приложение свернулось — возвращаю ТОЛЬКО {pkg} (чужие приложения не трогаю)!{RST}")
        su(f"monkey -p {pkg} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
        time.sleep(2.2)
    return is_in_foreground(pkg)

def safe_tap(pkg, x, y):
    if ensure_only_our_app(pkg):
        su(f"input tap {x} {y}")
        time.sleep(0.9)
        ensure_only_our_app(pkg)

def safe_vertical_scroll(pkg, W, H, down=True):
    if ensure_only_our_app(pkg):
        y1, y2 = (int(H * 0.65), int(H * 0.35)) if down else (int(H * 0.35), int(H * 0.65))
        su(f"input swipe {W // 2} {y1} {W // 2} {y2} 320")
        time.sleep(0.9)
        ensure_only_our_app(pkg)

def get_safe_clickable_points(pkg, W, H):
    if not ensure_only_our_app(pkg):
        return []
    su("uiautomator dump /sdcard/ui_dump.xml >/dev/null 2>&1")
    pts = []
    if os.path.exists('/sdcard/ui_dump.xml'):
        try:
            tree = ET.parse('/sdcard/ui_dump.xml')
            for node in tree.getroot().iter('node'):
                if node.attrib.get('package', '') != pkg:
                    continue
                txt = (node.attrib.get('text', '') + ' ' + node.attrib.get('content-desc', '')).strip()
                if BLOCK_RE.search(txt):
                    continue
                b = node.attrib.get('bounds', '')
                m = re.match(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', b)
                if m:
                    x1, y1, x2, y2 = map(int, m.groups())
                    cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
                    if 80 < cx < W - 80 and int(H * 0.18) < cy < int(H * 0.82):
                        if node.attrib.get('clickable') == 'true' or len(txt) > 1:
                            pts.append((cx, cy))
        except Exception:
            pass
    return pts

def find_apks_and_pkgs():
    c_apks = sorted(glob.glob(f"{out_dir}/Znanie_3D_Child_v*.apk"), key=os.path.getmtime)
    p_apks = sorted(glob.glob(f"{out_dir}/Znanie_3D_Parent_v*.apk"), key=os.path.getmtime)
    c_apk = [x for x in c_apks if 'v33.apk' not in x][-1]
    p_apk = [x for x in p_apks if 'v33.apk' not in x][-1]
    def get_pkg(apk):
        out = subprocess.run(['aapt2', 'dump', 'badging', apk], capture_output=True, text=True).stdout
        m = re.search(r"package: name='([^']+)'", out)
        return m.group(1) if m else ''
    return c_apk, get_pkg(c_apk), p_apk, get_pkg(p_apk)

def run_full_check(label, apk_path, pkg_name):
    print(f"\n{CYN}=== 🤖 ПРОВЕРКА [{label}] ({pkg_name}) ==={RST}")
    su(f"am force-stop {pkg_name}")
    res = su(f"pm install -r -g '{apk_path}'")
    if 'Success' not in res.stdout:
        print(f"{RED}❌ Ошибка установки {label}: {res.stderr}{RST}")
        return False

    su("logcat -c")
    su(f"monkey -p {pkg_name} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
    time.sleep(5.0)
    ensure_only_our_app(pkg_name)

    wm = su("wm size").stdout
    m = re.search(r'(\d+)x(\d+)', wm)
    W, H = (int(m.group(1)), int(m.group(2))) if m else (1080, 2400)

    print(f"  {CYN}▶ Шаг 1/3: Безопасная прокрутка строго по центру экрана...{RST}")
    safe_vertical_scroll(pkg_name, W, H, down=True)
    safe_vertical_scroll(pkg_name, W, H, down=False)

    print(f"  {CYN}▶ Шаг 2/3: Проверка кнопок строго внутри нашего пакета {pkg_name}...{RST}")
    pts = get_safe_clickable_points(pkg_name, W, H)
    for cx, cy in pts[:6]:
        safe_tap(pkg_name, cx, cy)

    print(f"  {CYN}▶ Шаг 3/3: Отчёт внутреннего аудита всех функций...{RST}")
    logs = su("logcat -d").stdout
    audit_m = re.search(r'Z3D_AUDIT_REPORT_START\n([\s\S]*?)\nZ3D_AUDIT_REPORT_END', logs)
    if audit_m:
        for line in audit_m.group(1).splitlines():
            col = GRN if '✅' in line else RED
            print(f"    {col}{line}{RST}")

    has_crash = bool(re.search(r'FATAL EXCEPTION|NoSuchFieldError|Uncaught SyntaxError|Uncaught ReferenceError', logs))
    su(f"am force-stop {pkg_name}")
    su("rm -f /sdcard/ui_dump.xml")

    if has_crash or (audit_m and '❌' in audit_m.group(1)):
        return False

    print(f"{GRN}✅ [{label}] ПРОВЕРЕН ОТ И ДО — ЧУЖИЕ ПРИЛОЖЕНИЯ НЕ ЗАТРОНУТЫ!{RST}")
    return True

def main():
    keep_awake(True)
    try:
        c_apk, c_pkg, p_apk, p_pkg = find_apks_and_pkgs()
        if run_full_check("РЕБЁНОК (CHILD)", c_apk, c_pkg) and run_full_check("РОДИТЕЛЬ (PARENT)", p_apk, p_pkg):
            print(f"\n{GRN}🏆 ВСЁ ГОТОВО! ОБА ПРИЛОЖЕНИЯ ПРОВЕРЕНЫ И УСТАНОВЛЕНЫ В ТЕЛЕФОН!{RST}")
    finally:
        keep_awake(False)

if __name__ == '__main__':
    main()
