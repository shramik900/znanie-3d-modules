import zipfile, struct, os, subprocess

# Получаем путь к установленному APK Termux
pm_out = subprocess.check_output(('pm', 'path', 'com.termux')).decode('utf-8').strip()
termux_apk = next(iter(pm_out.splitlines())).replace('package:', '').strip()
print("Донор:", termux_apk)

with zipfile.ZipFile(termux_apk, 'r') as z:
    donor_man = bytearray(z.read('AndroidManifest.xml'))

def patch_str(buf, old_b, new_b):
    assert len(new_b) <= len(old_b), f"Длина {new_b} больше {old_b}"
    idx = buf.find(old_b)
    if idx != -1:
        buf[idx-2] = len(new_b)
        buf[idx-1] = len(new_b)
        buf[idx : idx+len(new_b)] = new_b
        for k in range(idx+len(new_b), idx+len(old_b)):
            buf[k] = 0
        return
    u16_o = old_b.decode('utf-8').encode('utf-16le')
    u16_n = new_b.decode('utf-8').encode('utf-16le')
    idx = buf.find(u16_o)
    assert idx != -1, f"Не найдена строка {old_b}"
    struct.pack_into('<H', buf, idx-2, len(new_b))
    buf[idx : idx+len(u16_n)] = u16_n
    for k in range(idx+len(u16_n), idx+len(u16_o)):
        buf[k] = 0

def build_one(src_apk, icon_png, pkg_b, act_b, out_apk):
    man = bytearray(donor_man)
    # В com.termux главная активити называется com.termux.app.TermuxActivity (31 байт — длиннее нашей!)
    patch_str(man, b'com.termux.app.TermuxActivity', act_b)
    patch_str(man, b'com.termux', pkg_b)
    # Отключаем остальные сервисы/провайдеры Termux
    for extra in (
        b'com.termux.app.TermuxService',
        b'com.termux.app.RunCommandService',
        b'com.termux.filepicker.TermuxFileReceiverActivity',
        b'com.termux.filepicker.TermuxDocumentsProvider',
        b'com.termux.app.TermuxOpenReceiver'
    ):
        if extra in man or extra.decode().encode('utf-16le') in man:
            patch_str(man, extra, b'android.app.Activity')

    tmp_dir = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp_dir + '/w_base.apk'
    a_apk = tmp_dir + '/w_aligned.apk'
    icon_b = open(icon_png, 'rb').read()

    with zipfile.ZipFile(src_apk, 'r') as zin, zipfile.ZipFile(w_apk, 'w') as zout:
        for item in zin.infolist():
            if item.filename.startswith('META-INF/'):
                continue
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

build_one('/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_v28.apk', '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_child.png', b'ru.ev.kid', b'ru.everest.olymp.MainActivity', '/sdcard/Download/Znanie_3D_Project/Znanie_Child_OK.apk')
build_one('/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Separate_v5.apk', '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_parent.png', b'ru.ev.par', b'ru.everest.paren.MainActivity', '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_OK.apk')
