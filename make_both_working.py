import zipfile, struct, os, subprocess

with zipfile.ZipFile('/system/app/CaptivePortalLoginGoogle/CaptivePortalLoginGoogle.apk', 'r') as z:
    man_donor = bytearray(z.read('AndroidManifest.xml'))
    arsc_donor = z.read('resources.arsc')
    donor_res = {name: z.read(name) for name in z.namelist() if name.startswith('res/')}

def find_str_index(buf, target_b):
    sp_type, sp_hdr, sp_size, scount, _, flags, sstart, _ = struct.unpack_from('<HHIIIIII', buf, 8)
    offs = struct.unpack_from(f'<{scount}I', buf, 8 + sp_hdr)
    pool = buf[8 + sstart : 8 + sp_size]
    is_u8 = (flags & 256) != 0
    for i, o in enumerate(offs):
        if is_u8:
            p = o + (2 if pool[o] & 0x80 else 1)
            l = pool[p] & 0x7F
            p += (2 if pool[p] & 0x80 else 1)
            if pool[p : p+l] == target_b: return i
        else:
            l, = struct.unpack_from('<H', pool, o)
            if pool[o+2 : o+2+l*2] == target_b.decode().encode('utf-16le'): return i
    return -1

def replace_str_inplace(buf, old_b, new_b):
    assert len(new_b) <= len(old_b), f"{new_b} > {old_b}"
    needle8 = bytes((len(old_b), len(old_b))) + old_b
    idx = buf.find(needle8)
    if idx != -1:
        buf[idx] = len(new_b)
        buf[idx+1] = len(new_b)
        buf[idx+2 : idx+2+len(new_b)] = new_b
        for k in range(idx+2+len(new_b), idx+2+len(old_b)): buf[k] = 0
        return
    u16_o = old_b.decode().encode('utf-16le')
    u16_n = new_b.decode().encode('utf-16le')
    needle16 = struct.pack('<H', len(old_b)) + u16_o
    idx = buf.find(needle16)
    assert idx != -1, f"Не найдено {old_b}"
    struct.pack_into('<H', buf, idx, len(new_b))
    buf[idx+2 : idx+2+len(u16_n)] = u16_n
    for k in range(idx+2+len(u16_n), idx+2+len(u16_o)): buf[k] = 0

def build_apk(pkg_b, act_b, icon_path, dex_path, assets_dir, out_apk):
    man = bytearray(man_donor)
    def_idx = find_str_index(man, b'android.intent.category.DEFAULT')
    lnch_slot_idx = find_str_index(man, b'com.android.captiveportallogin.CustomTabsKeepAliveService')

    replace_str_inplace(man, b'com.google.android.captiveportallogin', pkg_b)
    replace_str_inplace(man, b'com.android.captiveportallogin.CaptivePortalLoginActivity', act_b)
    replace_str_inplace(man, b'androidx.core.app.CoreComponentFactory', b'android.app.AppComponentFactory')
    replace_str_inplace(man, b'com.android.captiveportallogin.CustomTabsKeepAliveService', b'android.intent.category.LAUNCHER')
    replace_str_inplace(man, b'com.android.captiveportallogin.fileprovider', pkg_b + b'.fp')
    replace_str_inplace(man, b'com.android.captiveportallogin.androidx-startup', pkg_b + b'.st')
    replace_str_inplace(man, b'com.android.captiveportallogin.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION', pkg_b + b'.PERM')
    replace_str_inplace(man, b'com.android.captiveportallogin.DownloadService', b'android.app.Service')

    # Находим все вхождения def_idx в атрибутах <category> и меняем на lnch_slot_idx (LAUNCHER)
    if def_idx != -1 and lnch_slot_idx != -1:
        sp_len, = struct.unpack_from('<I', man, 12); pos = 8 + sp_len
        while pos < len(man) - 16:
            ct, ch, cs = struct.unpack_from('<HHI', man, pos)
            if ct == 0x0102: # START_TAG
                acnt, = struct.unpack_from('<H', man, pos + 28)
                for a in range(acnt):
                    ap = pos + 36 + a * 20
                    raw_v, _, dt, val_d = struct.unpack_from('<IHBI', man, ap + 8)
                    if dt == 0x03 and val_d == def_idx:
                        struct.pack_into('<I', man, ap + 8, lnch_slot_idx)
                        struct.pack_into('<I', man, ap + 16, lnch_slot_idx)
            pos += cs if cs > 0 else 4

    tmp = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp + '/w.apk'
    a_apk = tmp + '/a.apk'
    ico_b = open(icon_path, 'rb').read()

    with zipfile.ZipFile(w_apk, 'w') as zout:
        zout.writestr('AndroidManifest.xml', bytes(man), compress_type=zipfile.ZIP_DEFLATED)
        zout.writestr('resources.arsc', arsc_donor, compress_type=zipfile.ZIP_STORED)
        zout.writestr('classes.dex', open(dex_path, 'rb').read(), compress_type=zipfile.ZIP_DEFLATED)
        for rname, rdata in donor_res.items():
            if rname.endswith('.png') and ('launcher' in rname or 'icon' in rname):
                zout.writestr(rname, ico_b, compress_type=zipfile.ZIP_STORED)
            else:
                zout.writestr(rname, rdata, compress_type=zipfile.ZIP_DEFLATED)
        for root, _, files in os.walk(assets_dir):
            for fn in files:
                full = os.path.join(root, fn)
                rel = os.path.relpath(full, os.path.dirname(assets_dir))
                zout.writestr(rel, open(full, 'rb').read(), compress_type=zipfile.ZIP_DEFLATED)

    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("СОБРАНО:", out_apk)
    os.system(f"aapt dump badging '{out_apk}' | grep -E 'package:|uses-permission:|launchable-activity:'")

build_apk(
    b'ru.everest.olymp', b'ru.everest.olymp.MainActivity',
    '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_child.png',
    '/data/data/com.termux/files/home/olymp_app/orig/classes.dex',
    '/data/data/com.termux/files/home/olymp_app/assets',
    '/sdcard/Download/Znanie_3D_Project/Znanie_Child_Final1.apk'
)

build_apk(
    b'ru.everest.paren', b'ru.everest.paren.MainActivity',
    '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_parent.png',
    '/data/data/com.termux/files/home/parent_app/classes.dex',
    '/data/data/com.termux/files/home/parent_app/assets',
    '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Final1.apk'
)
