import struct, zipfile, subprocess, os

def patch_manifest_with_rmap(orig_bytes, out_path):
    data = bytearray(orig_bytes)
    # 1. Разбираем StringPool (смещение 8)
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

    # Добавляем в конец пула 2 строки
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

    off_bytes = b''.join(struct.pack('<I', o) for o in new_offs)
    n_sstart = sp_hdr + len(off_bytes)
    n_spsize = n_sstart + len(new_pool)
    new_sp = struct.pack('<HHIIIIII', sp_type, sp_hdr, n_spsize, len(strs), 0, 0, n_sstart, 0) + off_bytes + new_pool

    # 2. Разбираем ResourceMap (идёт сразу после StringPool!)
    tail = bytearray(data[8 + sp_size:])
    rm_type, rm_hdr, rm_size = struct.unpack_from('<HHI', tail, 0)
    assert rm_type == 0x0180, f"Ожидался ResourceMap 0x0180, получен {hex(rm_type)}"
    # Расширяем ResourceMap на 2 нуля (8 байт), чтобы число ID совпадало с новым числом строк!
    new_rm = bytearray(tail[:rm_size]) + b'\x00\x00\x00\x00\x00\x00\x00\x00'
    struct.pack_into('<I', new_rm, 4, len(new_rm))

    xml_body = bytearray(tail[rm_size:])
    pos = 0
    ins = -1
    while pos < len(xml_body):
        ct, ch, cs = struct.unpack_from('<HHI', xml_body, pos)
        if ct == 0x0102:
            tn, = struct.unpack_from('<I', xml_body, pos + 20)
            if tn == app_idx:
                ins = pos
                break
        pos += cs

    attr = struct.pack('<IIIHH', ns_idx, name_idx, inet_idx, (8 << 8) | 0x03, inet_idx)
    st_tag = struct.pack('<HHIIIIHHHHHH', 0x0102, 16, 56, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_idx, 0x0014, 20, 1, 0, 0) + attr
    en_tag = struct.pack('<HHIIIIII', 0x0103, 16, 24, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_idx, 0xFFFFFFFF)

    xml_body = xml_body[:ins] + st_tag + en_tag + xml_body[ins:]
    final_axml = struct.pack('<II', 0x00080003, 8 + len(new_sp) + len(new_rm) + len(xml_body)) + new_sp + new_rm + xml_body
    with open(out_path, 'wb') as f:
        f.write(final_axml)

def build_clean_apk(src_apk, icon_png, out_apk):
    work_apk = '/data/data/com.termux/files/usr/tmp/work_tmp.apk'
    with zipfile.ZipFile(src_apk, 'r') as zin:
        orig_man = zin.read('AndroidManifest.xml')
        icon_bytes = open(icon_png, 'rb').read()
        patch_manifest_with_rmap(orig_man, '/data/data/com.termux/files/usr/tmp/AndroidManifest.xml')
        new_man = open('/data/data/com.termux/files/usr/tmp/AndroidManifest.xml', 'rb').read()

        with zipfile.ZipFile(work_apk, 'w', zipfile.ZIP_DEFLATED) as zout:
            for item in zin.infolist():
                if item.filename.startswith('META-INF/'):
                    continue
                if item.filename == 'AndroidManifest.xml':
                    zout.writestr(item.filename, new_man)
                elif 'ic_launcher' in item.filename and item.filename.endswith('.png'):
                    zout.writestr(item.filename, icon_bytes)
                else:
                    zout.writestr(item.filename, zin.read(item.filename), compress_type=zipfile.ZIP_STORED if item.filename == 'resources.arsc' else zipfile.ZIP_DEFLATED)

    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, work_apk), check=True)
    print("ПРОВЕРКА AAPT:", out_apk)
    os.system(f"aapt dump permissions '{out_apk}'")

build_clean_apk(
    '/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_v28.apk',
    '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_child.png',
    '/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_FINAL.apk'
)
build_clean_apk(
    '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Separate_v5.apk',
    '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_parent.png',
    '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_FINAL.apk'
)
