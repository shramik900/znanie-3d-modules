import struct, zipfile, subprocess, os

def patch_pure_axml(orig_bytes):
    data = bytearray(orig_bytes)
    magic, fsize = struct.unpack_from('<II', data, 0)
    sp_type, sp_hdr, sp_size, scount, stcount, flags, sstart, ststart = struct.unpack_from('<HHIIIIII', data, 8)
    offs = list(struct.unpack_from(f'<{scount}I', data, 8 + sp_hdr))
    pool = bytearray(data[8 + sstart : 8 + sp_size])

    # Читаем все строки (UTF-16LE)
    strs = []
    for o in offs:
        ln, = struct.unpack_from('<H', pool, o)
        strs.append(pool[o+2 : o+2+ln*2].decode('utf-16le'))

    ns_idx = next(i for i, x in enumerate(strs) if 'res/android' in x)
    name_idx = strs.index('name')
    app_idx = strs.index('application')

    # Добавляем 2 строки в конец пула (индексы старых строк НЕ меняются!)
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
    new_sp = struct.pack('<HHIIIIII', sp_type, sp_hdr, n_spsize, len(strs), 0, 0, n_sstart, 0) + ob + new_pool

    # Расширяем ResourceMap (идёт сразу после StringPool) на 8 байт (2 пустых ID), чтобы совпало с новым числом строк!
    raw_tail = bytearray(data[8 + sp_size:])
    rm_t, rm_h, rm_s = struct.unpack_from('<HHI', raw_tail, 0)
    rm_chunk = bytearray(raw_tail[:rm_s]) + b'\x00\x00\x00\x00\x00\x00\x00\x00'
    struct.pack_into('<I', rm_chunk, 4, len(rm_chunk))
    tail = bytearray(raw_tail[rm_s:])
    pos = 0
    ins = -1
    while pos < len(tail):
        ct, ch, cs = struct.unpack_from('<HHI', tail, pos)
        if ct == 0x0102: # START_TAG
            tn, = struct.unpack_from('<I', tail, pos + 20)
            if tn == app_idx:
                ins = pos
                break
        pos += cs

    assert ins != -1, "Тег application не найден"

    # Вставляем <uses-permission android:name="android.permission.INTERNET"/> строго перед <application>
    attr = struct.pack('<IIIHBBi', ns_idx, name_idx, inet_idx, 8, 0, 0x03, inet_idx)
    st_tag = struct.pack('<HHIIIIHHHHHH', 0x0102, 16, 56, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_idx, 0x0014, 20, 1, 0, 0) + attr
    en_tag = struct.pack('<HHIIIIII', 0x0103, 16, 24, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_idx, 0xFFFFFFFF)

    new_tail = tail[:ins] + st_tag + en_tag + tail[ins:]
    return struct.pack('<II', magic, 8 + len(new_sp) + len(rm_chunk) + len(new_tail)) + new_sp + rm_chunk + new_tail

def build_net_apk(src_apk, out_apk):
    tmp = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp + '/net_w.apk'
    a_apk = tmp + '/net_a.apk'
    with zipfile.ZipFile(src_apk, 'r') as zin, zipfile.ZipFile(w_apk, 'w') as zout:
        new_man = patch_pure_axml(zin.read('AndroidManifest.xml'))
        for item in zin.infolist():
            if item.filename.startswith('META-INF/'): continue
            data = new_man if item.filename == 'AndroidManifest.xml' else zin.read(item.filename)
            ct = zipfile.ZIP_STORED if item.filename == 'resources.arsc' else zipfile.ZIP_DEFLATED
            zout.writestr(item.filename, data, compress_type=ct)

    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("УСПЕШНО:", out_apk)
    os.system(f"aapt dump permissions '{out_apk}'")

build_net_apk('/sdcard/Download/Znanie_3D_Final/Znanie_3D_Child_v33.apk', '/sdcard/Download/Znanie_3D_Final/Znanie_3D_Child_NET.apk')
build_net_apk('/sdcard/Download/Znanie_3D_Final/Znanie_3D_Parent_v33.apk', '/sdcard/Download/Znanie_3D_Final/Znanie_3D_Parent_NET.apk')
