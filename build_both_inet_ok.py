import struct, zipfile, subprocess, os

def patch_manifest_exact(orig_bytes):
    data = bytearray(orig_bytes)
    magic, fsize = struct.unpack_from('<II', data, 0)
    sp_type, sp_hdr, sp_size, scount, stcount, flags, sstart, ststart = struct.unpack_from('<HHIIIIII', data, 8)
    offs = list(struct.unpack_from(f'<{scount}I', data, 8 + sp_hdr))
    pool = bytearray(data[8 + sstart : 8 + sp_size])

    strs = []
    for o in offs:
        ln, = struct.unpack_from('<H', pool, o)
        strs.append(pool[o+2 : o+2+ln*2].decode('utf-16le'))

    ns_idx = next(i for i, x in enumerate(strs) if 'res/android' in x)
    name_idx = strs.index('name')
    app_idx = strs.index('application')

    perm_idx = len(strs)
    inet_idx = len(strs) + 1
    strs.extend(('uses-permission', 'android.permission.INTERNET'))

    new_pool = bytearray()
    new_offs = []
    for s in strs:
        new_offs.append(len(new_pool))
        b = s.encode('utf-16le')
        new_pool += struct.pack('<H', len(s)) + b + b'\x00\x00'
    while len(new_pool) % 4 != 0:
        new_pool += b'\x00'

    ob = b''.join(struct.pack('<I', o) for o in new_offs)
    n_sstart = sp_hdr + len(ob)
    n_spsize = n_sstart + len(new_pool)
    new_sp = struct.pack('<HHIIIIII', sp_type, sp_hdr, n_spsize, len(strs), 0, flags, n_sstart, 0) + ob + new_pool

    tail = bytearray(data[8 + sp_size:])
    # Проверяем, есть ли ResourceMap (0x0180)
    t0, h0, s0 = struct.unpack_from('<HHI', tail, 0)
    if t0 == 0x0180:
        rm = bytearray(tail[:s0]) + b'\x00\x00\x00\x00\x00\x00\x00\x00'
        struct.pack_into('<I', rm, 4, len(rm))
        xml = bytearray(tail[s0:])
    else:
        rm = bytearray()
        xml = tail

    # Находим первый START_TAG (0x0102) и копируем его точный заголовок (первые 36 байт)
    pos = 0
    sample_hdr = None
    ins = -1
    while pos < len(xml):
        ct, ch, cs = struct.unpack_from('<HHI', xml, pos)
        if ct == 0x0102:
            if sample_hdr is None:
                sample_hdr = bytearray(xml[pos : pos + 36])
            tn, = struct.unpack_from('<I', xml, pos + 20)
            if tn == app_idx:
                ins = pos
                break
        pos += cs

    # Собираем START_TAG для <uses-permission android:name="android.permission.INTERNET"/> на основе эталонного заголовка
    st = bytearray(sample_hdr)
    struct.pack_into('<I', st, 4, 56)           # chunk size = 36 + 20 = 56
    struct.pack_into('<I', st, 16, 0xFFFFFFFF) # ns = none
    struct.pack_into('<I', st, 20, perm_idx)   # name = 'uses-permission'
    struct.pack_into('<H', st, 28, 1)          # attrCount = 1
    struct.pack_into('<HHH', st, 30, 0, 0, 0)  # idIndex, classIndex, styleIndex = 0
    attr = struct.pack('<IIIHBBi', ns_idx, name_idx, inet_idx, 8, 0, 0x03, inet_idx)
    en = struct.pack('<HHIIIIII', 0x0103, 16, 24, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_idx, 0xFFFFFFFF)

    xml = xml[:ins] + st + attr + en + xml[ins:]
    res = struct.pack('<II', magic, 8 + len(new_sp) + len(rm) + len(xml)) + new_sp + rm + xml
    return res

def build_one(src_apk, out_apk):
    tmp = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp + '/ok_w.apk'
    a_apk = tmp + '/ok_a.apk'
    with zipfile.ZipFile(src_apk, 'r') as zin, zipfile.ZipFile(w_apk, 'w') as zout:
        new_man = patch_manifest_exact(zin.read('AndroidManifest.xml'))
        for item in zin.infolist():
            if item.filename.startswith('META-INF/'): continue
            data = new_man if item.filename == 'AndroidManifest.xml' else zin.read(item.filename)
            ct = zipfile.ZIP_STORED if item.filename == 'resources.arsc' else zipfile.ZIP_DEFLATED
            zout.writestr(item.filename, data, compress_type=ct)

    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("=== УСПЕШНО СОБРАНО:", out_apk, "===")
    os.system(f"aapt dump badging '{out_apk}' | grep -E 'package:|uses-permission:|launchable-activity:'")

build_one('/sdcard/Download/Znanie_3D_Final/Znanie_3D_Child_v33.apk', '/sdcard/Download/Znanie_3D_Final/Znanie_3D_Child_NET.apk')
build_one('/sdcard/Download/Znanie_3D_Final/Znanie_3D_Parent_v33.apk', '/sdcard/Download/Znanie_3D_Final/Znanie_3D_Parent_NET.apk')
