import glob, zipfile, struct, os, subprocess

# Находим любой APK (включая Termux), где есть INTERNET, LAUNCHER и нет appComponentFactory
donor_man = None
donor_pkg = None
donor_act = None

for path in glob.glob('/data/app/*/*/base.apk') + glob.glob('/data/app/*/base.apk') + glob.glob('/system/*/*/*.apk') + glob.glob('/product/*/*/*.apk'):
    try:
        with zipfile.ZipFile(path, 'r') as z:
            if 'AndroidManifest.xml' not in z.namelist(): continue
            m = z.read('AndroidManifest.xml')
            # Проверяем наличие INTERNET и LAUNCHER в UTF-8 или UTF-16LE
            has_inet = (b'android.permission.INTERNET' in m) or ('android.permission.INTERNET'.encode('utf-16le') in m)
            has_lnch = (b'android.intent.category.LAUNCHER' in m) or ('android.intent.category.LAUNCHER'.encode('utf-16le') in m)
            has_acf = (b'appComponentFactory' in m) or ('appComponentFactory'.encode('utf-16le') in m)
            if has_inet and has_lnch and not has_acf:
                # Проверяем через aapt dump badging
                out = subprocess.check_output(('aapt', 'dump', 'badging', path), stderr=subprocess.DEVNULL).decode('utf-8', 'ignore')
                pkg_line = [l for l in out.splitlines() if l.startswith('package:')]
                act_line = [l for l in out.splitlines() if l.startswith('launchable-activity:')]
                if pkg_line and act_line:
                    pkg = pkg_line.split("name='").split("'")
                    act = act_line.split("name='").split("'")
                    if len(pkg) >= 16 and len(act) >= 29:
                        donor_man = bytearray(m)
                        donor_pkg = pkg.encode('utf-8')
                        donor_act = act.encode('utf-8')
                        print(f"НАЙДЕН ИДЕАЛЬНЫЙ ДОНОР: {path} ({pkg} / {act})")
                        break
    except Exception:
        pass

assert donor_man is not None, "Не найден подходящий APK-донор"

def patch_str(buf, old_b, new_b):
    assert len(new_b) <= len(old_b)
    idx = buf.find(old_b)
    if idx != -1:
        buf[idx-2] = len(new_b)
        buf[idx-1] = len(new_b)
        buf[idx : idx+len(new_b)] = new_b
        for k in range(idx+len(new_b), idx+len(old_b)): buf[k] = 0
        return
    u16_o = old_b.decode().encode('utf-16le')
    u16_n = new_b.decode().encode('utf-16le')
    idx = buf.find(u16_o)
    assert idx != -1
    struct.pack_into('<H', buf, idx-2, len(new_b))
    buf[idx : idx+len(u16_n)] = u16_n
    for k in range(idx+len(u16_n), idx+len(u16_o)): buf[k] = 0

def build_one(src_apk, icon_png, pkg_b, act_b, out_apk):
    man = bytearray(donor_man)
    patch_str(man, donor_pkg, pkg_b)
    patch_str(man, donor_act, act_b)
    tmp_dir = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp_dir + '/w_base.apk'
    a_apk = tmp_dir + '/w_aligned.apk'
    icon_b = open(icon_png, 'rb').read()
    with zipfile.ZipFile(src_apk, 'r') as zin, zipfile.ZipFile(w_apk, 'w') as zout:
        for item in zin.infolist():
            if item.filename.startswith('META-INF/'): continue
            if item.filename == 'AndroidManifest.xml':
                zout.writestr(item.filename, bytes(man), compress_type=zipfile.ZIP_DEFLATED)
            elif 'ic_launcher' in item.filename and item.filename.endswith('.png'):
                zout.writestr(item.filename, icon_b, compress_type=zipfile.ZIP_STORED)
            else:
                ct = zipfile.ZIP_STORED if item.filename == 'resources.arsc' else zipfile.ZIP_DEFLATED
                zout.writestr(item.filename, zin.read(item.filename), compress_type=ct)
    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("СОБРАНО:", out_apk)
    os.system(f"aapt dump badging '{out_apk}' | grep -E 'package:|uses-permission:|launchable-activity:'")

build_one('/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_v28.apk', '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_child.png', b'ru.everest.olymp', b'ru.everest.olymp.MainActivity', '/sdcard/Download/Znanie_3D_Project/Znanie_Child_OK.apk')
build_one('/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Separate_v5.apk', '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_parent.png', b'ru.everest.paren', b'ru.everest.paren.MainActivity', '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_OK.apk')
