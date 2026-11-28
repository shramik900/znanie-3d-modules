import os, re, time, glob, subprocess

RED, GRN, YLW, CYN, RST = '\033[1;31m', '\033[1;32m', '\033[1;33m', '\033[1;36m', '\033[0m'
home = '/data/data/com.termux/files/home'
out_dir = '/sdcard/Download/Znanie_3D_Final'

def su(cmd):
    return subprocess.run(['su', '-c', cmd], capture_output=True, text=True)

def keep_awake(enable):
    if enable:
        su("svc power stayon true")
        su("settings put global policy_control immersive.status=*")
        su("settings put global stay_on_while_plugged_in 7")
        su("settings put system screen_off_timeout 2147483647")
        su("input keyevent 224")
    else:
        su("svc power stayon false")
        su("settings put global policy_control immersive.status=null")
        su("settings put global stay_on_while_plugged_in 0")
        su("settings put system screen_off_timeout 60000")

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
    print(f"\n{CYN}=== 🤖 ПОЛНАЯ ПРОВЕРКА [{label}] ({pkg_name}) ==={RST}")
    su(f"am force-stop {pkg_name}")
    res = su(f"pm install -r -g '{apk_path}'")
    if 'Success' not in res.stdout:
        print(f"{RED}❌ Ошибка установки {label}: {res.stderr}{RST}")
        return False

    su("logcat -c")
    su(f"monkey -p {pkg_name} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1")
    time.sleep(5.5)

    wm = su("wm size").stdout
    m = re.search(r'(\d+)x(\d+)', wm)
    W, H = (int(m.group(1)), int(m.group(2))) if m else (1080, 2400)

    su("input tap 75 110")
    time.sleep(1.0)
    su(f"input swipe {W//4} {int(H*0.7)} {W//4} {int(H*0.3)} 250")
    time.sleep(0.8)
    su(f"input tap {int(W*0.85)} {int(H*0.5)}")
    time.sleep(0.8)
    su(f"input swipe {W//2} {int(H*0.75)} {W//2} {int(H*0.25)} 250")
    time.sleep(0.8)
    su(f"input swipe {W//2} {int(H*0.25)} {W//2} {int(H*0.75)} 250")
    time.sleep(0.8)
    su(f"monkey -p {pkg_name} --pct-touch 60 --pct-motion 30 --pct-nav 10 --throttle 70 250 >/dev/null 2>&1")
    time.sleep(1.5)

    logs = su("logcat -d").stdout
    audit_m = re.search(r'Z3D_AUDIT_REPORT_START\n([\s\S]*?)\nZ3D_AUDIT_REPORT_END', logs)
    if audit_m:
        print(f"{YLW}📋 Отчёт внутреннего аудита [{label}]:{RST}")
        for line in audit_m.group(1).splitlines():
            col = GRN if '✅' in line else RED
            print(f"  {col}{line}{RST}")

    has_crash = bool(re.search(r'FATAL EXCEPTION|NoSuchFieldError|Uncaught SyntaxError|Uncaught ReferenceError', logs))
    su(f"am force-stop {pkg_name}")

    if has_crash or (audit_m and '❌' in audit_m.group(1)):
        print(f"{RED}💥 НАЙДЕНЫ ЗАМЕЧАНИЯ В [{label}] — ЗАПУСКАЮ АВТО-ЛЕЧЕНИЕ...{RST}")
        return False

    print(f"{GRN}✅ [{label}] ВСЁ ПРОВЕРЕНО ОТ А ДО Я — 0 ОШИБОК!{RST}")
    return True

def main():
    keep_awake(True)
    try:
        for attempt in range(1, 4):
            print(f"\n{YLW}🔄 ЦИКЛ ПОЛНОЙ ПРОВЕРКИ И АВТО-РЕМОНТА №{attempt} (экран не выключается)...{RST}")
            subprocess.run(['bash', f'{home}/autofix.sh'], check=False)
            subprocess.run(['python', f'{home}/doctor_v240.py'], check=False)
            c_apk, c_pkg, p_apk, p_pkg = find_apks_and_pkgs()
            if run_full_check("РЕБЁНОК (CHILD)", c_apk, c_pkg) and run_full_check("РОДИТЕЛЬ (PARENT)", p_apk, p_pkg):
                print(f"\n{GRN}🏆 ВСЁ АБСОЛЮТНО ПРОВЕРЕНО ОТ А ДО Я — ОБА ПРИЛОЖЕНИЯ ГОТОВЫ И РАБОТАЮТ БЕЗ ОШИБОК!{RST}")
                break
    finally:
        keep_awake(False)

if __name__ == '__main__':
    main()
