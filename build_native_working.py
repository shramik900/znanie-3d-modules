import struct, zipfile, subprocess, os

def make_valid_axml(pkg_name, act_name, app_label):
    ns = "http://" + "schemas." + "android.com" + "/apk/res/android"
    strings = (
        "label", "icon", "name", "exported", "configChanges",
        "minSdkVersion", "versionCode", "versionName", "targetSdkVersion",
        "usesCleartextTraffic", "android", ns, "manifest", "uses-sdk",
        "uses-permission", "application", "activity", "intent-filter",
        "action", "category", "package", pkg_name, "1.0",
        "android.permission.INTERNET", "android.permission.ACCESS_NETWORK_STATE",
        app_label, act_name, "android.intent.action.MAIN", "android.intent.category.LAUNCHER"
    )
    res_ids = (
        0x01010001, 0x01010002, 0x01010003, 0x01010010, 0x0101001f,
        0x0101020c, 0x0101021b, 0x0101021c, 0x01010270, 0x010104ec
    )

    pool = bytearray()
    offs = []
    for s in strings:
        offs.append(len(pool))
        u = s.encode('utf-16le')
        pool += struct.pack('<H', len(s)) + u + b'\x00\x00'
    while len(pool) % 4 != 0:
        pool += b'\x00'

    ob = b''.join(struct.pack('<I', o) for o in offs)
    sp_sstart = 28 + len(ob)
    sp_size = sp_sstart + len(pool)
    sp_chunk = struct.pack('<HHIIIIII', 0x0001, 28, sp_size, len(strings), 0, 0, sp_sstart, 0) + ob + pool
    rm_chunk = struct.pack('<HHI', 0x0180, 8, 8 + len(res_ids) * 4) + b''.join(struct.pack('<I', r) for r in res_ids)

    def st(name_i, attrs):
        ab = b''.join(struct.pack('<IIIHBBi', ns_i, nm_i, rs_i, 8, 0, dt, dv) for ns_i, nm_i, rs_i, dt, dv in attrs)
        return struct.pack('<HHIIIIHHHHHH', 0x0102, 16, 36 + len(ab), 1, 0xFFFFFFFF, 0xFFFFFFFF, name_i, 0x0014, 20, len(attrs), 0, 0) + ab

    def et(name_i):
        return struct.pack('<HHIIIIII', 0x0103, 16, 24, 1, 0xFFFFFFFF, 0xFFFFFFFF, name_i, 0xFFFFFFFF)

    body = bytearray()
    body += struct.pack('<HHIIII', 0x0100, 16, 24, 1, 10, 11)
    body += st(12, ((11, 6, 0xFFFFFFFF, 0x10, 10), (11, 7, 22, 0x03, 22), (0xFFFFFFFF, 20, 21, 0x03, 21)))
    body += st(13, ((11, 5, 0xFFFFFFFF, 0x10, 21), (11, 8, 0xFFFFFFFF, 0x10, 31))) + et(13)
    body += st(14, ((11, 2, 23, 0x03, 23),)) + et(14)
    body += st(14, ((11, 2, 24, 0x03, 24),)) + et(14)
    body += st(15, ((11, 0, 25, 0x03, 25), (11, 1, 0xFFFFFFFF, 0x01, 0x7f020000), (11, 9, 0xFFFFFFFF, 0x12, -1)))
    body += st(16, ((11, 2, 26, 0x03, 26), (11, 3, 0xFFFFFFFF, 0x12, -1), (11, 4, 0xFFFFFFFF, 0x11, 0x04a0)))
    body += st(17, ())
    body += st(18, ((11, 2, 27, 0x03, 27),)) + et(18)
    body += st(19, ((11, 2, 28, 0x03, 28),)) + et(19)
    body += et(17) + et(16) + et(15) + et(12)
    body += struct.pack('<HHIIII', 0x0101, 16, 24, 1, 10, 11)

    tot = 8 + len(sp_chunk) + len(rm_chunk) + len(body)
    return struct.pack('<II', 0x00080003, tot) + sp_chunk + rm_chunk + body

def rebuild_from_working(orig_working_apk, pkg, act, label, out_apk):
    tmp = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp + '/nat_w.apk'
    a_apk = tmp + '/nat_a.apk'
    axml = make_valid_axml(pkg, act, label)

    with zipfile.ZipFile(orig_working_apk, 'r') as zin, zipfile.ZipFile(w_apk, 'w') as zout:
        for item in zin.infolist():
            if item.filename.startswith('META-INF/'): continue
            if item.filename == 'AndroidManifest.xml':
                zout.writestr(item.filename, axml, compress_type=zipfile.ZIP_DEFLATED)
            else:
                ct = zipfile.ZIP_STORED if item.filename == 'resources.arsc' else zipfile.ZIP_DEFLATED
                zout.writestr(item.filename, zin.read(item.filename), compress_type=ct)

    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--min-sdk-version', '21', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("=== ГОТОВО:", out_apk, "===")
    os.system(f"aapt dump badging '{out_apk}' | grep -E 'package:|uses-permission:|launchable-activity:|application-label:'")

rebuild_from_working('/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_v28.apk', 'ru.everest.olymp', 'ru.everest.olymp.MainActivity', 'Знание 3D', '/sdcard/Download/Znanie_3D_Ready/Znanie_3D_Child_OK.apk')
rebuild_from_working('/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Separate_v5.apk', 'ru.everest.paren', 'ru.everest.paren.MainActivity', 'Пульт 3D', '/sdcard/Download/Znanie_3D_Ready/Znanie_3D_Parent_OK.apk')
