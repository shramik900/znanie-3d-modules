import zipfile, subprocess, os, struct

with zipfile.ZipFile('/system/app/CaptivePortalLoginGoogle/CaptivePortalLoginGoogle.apk', 'r') as z:
    man_orig = bytearray(z.read('AndroidManifest.xml'))

def replace_axml_str(buf, old_b, new_b):
    assert len(new_b) <= len(old_b)
    # Ищем в UTF-8 (2 байта длины перед строкой)
    idx = buf.find(old_b)
    if idx != -1:
        buf[idx-2] = len(new_b)
        buf[idx-1] = len(new_b)
        buf[idx : idx+len(new_b)] = new_b
        for k in range(idx+len(new_b), idx+len(old_b)):
            buf[k] = 0
        return
    # Иначе в UTF-16LE
    u16_old = old_b.decode('utf-8').encode('utf-16le')
    u16_new = new_b.decode('utf-8').encode('utf-16le')
    idx = buf.find(u16_old)
    assert idx != -1, f"Не найдено {old_b}"
    struct.pack_into('<H', buf, idx-2, len(new_b))
    buf[idx : idx+len(u16_new)] = u16_new
    for k in range(idx+len(u16_new), idx+len(u16_old)):
        buf[k] = 0

def build_one(base_apk, dex_file, out_apk, ks_path, pkg_b, act_b):
    man = bytearray(man_orig)
    replace_axml_str(man, b'com.google.android.captiveportallogin', pkg_b)
    replace_axml_str(man, b'com.android.captiveportallogin.fileprovider', pkg_b + b'.fp')
    replace_axml_str(man, b'com.android.captiveportallogin.androidx-startup', pkg_b + b'.st')
    replace_axml_str(man, b'com.android.captiveportallogin.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION', pkg_b + b'.PERM')
    replace_axml_str(man, b'com.android.captiveportallogin.CaptivePortalLoginActivity', act_b)
    for extra in [
        b'androidx.core.app.CoreComponentFactory',
        b'androidx.startup.InitializationProvider',
        b'androidx.profileinstaller.ProfileInstallReceiver',
        b'com.android.captiveportallogin.CustomTabsKeepAliveService',
        b'com.android.captiveportallogin.DownloadService'
    ]:
        if extra in man or extra.decode().encode('utf-16le') in man:
            replace_axml_str(man, extra, b'android.app.Activity')

    # Отключаем appComponentFactory (0x0101057a), чтобы запускалась наша MainActivity без ошибок
    man = man.replace(b'\x7a\x05\x01\x01', b'\x00\x00\x00\x00')
    with open('AndroidManifest.xml', 'wb') as f: f.write(man)
    subprocess.run(['zip', '-d', base_apk, 'META-INF/*'], stderr=subprocess.DEVNULL)
    subprocess.run(['zip', '-u', base_apk, 'AndroidManifest.xml', dex_file, 'res/drawable/ic_launcher.png'], check=True)
    subprocess.run(['apksigner', 'sign', '--ks', ks_path, '--ks-pass', 'pass:android', '--out', out_apk, base_apk], check=True)
    print("ГОТОВО:", out_apk)

os.chdir('/data/data/com.termux/files/home/olymp_app')
build_one('full_fixed.apk', 'orig/classes.dex', '/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_v38.apk', 'debug.keystore', b'ru.everest.olymp', b'ru.everest.olymp.MainActivity')

os.chdir('/data/data/com.termux/files/home/parent_app')
build_one('parent_sep.apk', 'classes.dex', '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Separate_v15.apk', '/data/data/com.termux/files/home/olymp_app/debug.keystore', b'ru.everest.paren', b'ru.everest.paren.MainActivity')
