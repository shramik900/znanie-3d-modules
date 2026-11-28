import zipfile, os, subprocess

def rebrand_apk(src_apk, new_title, icon_png, out_apk):
    tmp = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp + '/rebrand_w.apk'
    a_apk = tmp + '/rebrand_a.apk'
    ico_b = open(icon_png, 'rb').read()

    with zipfile.ZipFile(src_apk, 'r') as zin:
        arsc = bytearray(zin.read('resources.arsc'))
        # Заменяем все варианты названия донора в resources.arsc (UTF-8)
        new_b = new_title.encode('utf-8')
        for old_str in ('Авторизация на странице входа', 'Авторизация в сети', 'CaptivePortalLogin'):
            old_b = old_str.encode('utf-8')
            pos = 0
            while True:
                idx = arsc.find(old_b, pos)
                if idx == -1: break
                if len(new_b) <= len(old_b):
                    arsc[idx - 1] = len(new_b)
                    arsc[idx : idx + len(new_b)] = new_b
                    for k in range(idx + len(new_b), idx + len(old_b)):
                        arsc[k] = 0
                pos = idx + len(old_b)

        with zipfile.ZipFile(w_apk, 'w') as zout:
            for item in zin.infolist():
                fn = item.filename
                if fn.startswith('META-INF/'): continue
                # Пропускаем векторные XML-иконки донора, чтобы Android взял нашу 3D PNG-иконку
                if fn.startswith('res/') and fn.endswith('.xml') and ('ic_launcher' in fn or 'icon' in fn or 'anydpi' in fn):
                    continue
                if fn == 'resources.arsc':
                    zout.writestr(fn, bytes(arsc), compress_type=zipfile.ZIP_STORED)
                elif fn.startswith('res/') and fn.endswith('.png'):
                    zout.writestr(fn, ico_b, compress_type=zipfile.ZIP_STORED)
                else:
                    zout.writestr(fn, zin.read(fn), compress_type=zipfile.ZIP_DEFLATED)

    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("ГОТОВО:", out_apk)

rebrand_apk(
    '/sdcard/Download/Znanie_3D_Project/Znanie_Child_Final1.apk',
    'Знание 3D',
    '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_child.png',
    '/sdcard/Download/Znanie_3D_Project/Znanie_Child_Final2.apk'
)

rebrand_apk(
    '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Final1.apk',
    'Пульт 3D',
    '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_parent.png',
    '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Final2.apk'
)
