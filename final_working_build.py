import struct, zipfile, subprocess, os

def patch_any_axml_add_internet(orig_bytes, out_path):
    data = bytearray(orig_bytes)
    magic, fsize = struct.unpack_from('<II', data, 0)
    sp_type, sp_hdr, sp_size, scount, stcount, flags, sstart, ststart = struct.unpack_from('<HHIIIIII', data, 8)
    is_utf8 = (flags & (1 << 8)) != 0
    offs = list(struct.unpack_from(f'<{scount}I', data, 8 + sp_hdr))
    pool = bytearray(data[8 + sstart : 8 + sp_size])

    strs = []
    for o in offs:
        if is_utf8:
            p = o + (2 if pool[o] & 0x80 else 1)
            blen = pool[p] & 0x7F
            if pool[p] & 0x80:
                blen = ((pool[p] & 0x7F) << 8) | pool[p+1]
                p += 2
            else:
                p += 1
            strs.append(pool[p : p + blen].decode('utf-8'))
        else:
            clen, = struct.unpack_from('<H', pool, o)
            strs.append(pool[o+2 : o+2+clen*2].decode('utf-16le'))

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
        if is_utf8:
            b = s.encode('utf-8')
            new_pool += bytes((len(s), len(b))) + b + b'\x00'
        else:
            b = s.encode('utf-16le')
            new_pool += struct.pack('<H', len(s)) + b + b'\x00\x00'
    while len(new_pool) % 4 != 0:
        new_pool += b'\x00'

    off_bytes = b''.join(struct.pack('<I', o) for o in new_offs)
    n_sstart = sp_hdr + len(off_bytes)
    n_spsize = n_sstart + len(new_pool)
    new_sp = struct.pack('<HHIIIIII', sp_type, sp_hdr, n_spsize, len(strs), 0, flags, n_sstart, 0) + off_bytes + new_pool

    tail = bytearray(data[8 + sp_size:])
    rm_type, rm_hdr, rm_size = struct.unpack_from('<HHI', tail, 0)
    assert rm_type == 0x0180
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
    res = struct.pack('<II', 0x00080003, 8 + len(new_sp) + len(new_rm) + len(xml_body)) + new_sp + new_rm + xml_body
    with open(out_path, 'wb') as f:
        f.write(res)

def pack_ready(src_apk, icon_png, out_apk):
    tmp_dir = '/data/data/com.termux/files/usr/tmp'
    w_apk = tmp_dir + '/w_base.apk'
    a_apk = tmp_dir + '/w_aligned.apk'
    m_out = tmp_dir + '/AndroidManifest.xml'
    with zipfile.ZipFile(src_apk, 'r') as zin:
        patch_any_axml_add_internet(zin.read('AndroidManifest.xml'), m_out)
        new_man = open(m_out, 'rb').read()
        icon_b = open(icon_png, 'rb').read()
        with zipfile.ZipFile(w_apk, 'w') as zout:
            for item in zin.infolist():
                if item.filename.startswith('META-INF/'):
                    continue
                if item.filename == 'AndroidManifest.xml':
                    zout.writestr(item.filename, new_man, compress_type=zipfile.ZIP_DEFLATED)
                elif 'ic_launcher' in item.filename and item.filename.endswith('.png'):
                    zout.writestr(item.filename, icon_b, compress_type=zipfile.ZIP_STORED)
                else:
                    ct = zipfile.ZIP_STORED if item.filename == 'resources.arsc' else zipfile.ZIP_DEFLATED
                    zout.writestr(item.filename, zin.read(item.filename), compress_type=ct)

    subprocess.run(('zipalign', '-f', '-p', '4', w_apk, a_apk), check=True)
    subprocess.run(('apksigner', 'sign', '--ks', '/data/data/com.termux/files/home/olymp_app/debug.keystore', '--ks-pass', 'pass:android', '--out', out_apk, a_apk), check=True)
    print("ГОТОВО:", out_apk)
    os.system(f"aapt dump badging '{out_apk}' | grep -E 'package:|uses-permission:|launchable-activity:'")

pack_ready('/sdcard/Download/Znanie_3D_Project/Znanie_3D_Child_v28.apk', '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_child.png', '/sdcard/Download/Znanie_3D_Project/Znanie_Child_OK.apk')
pack_ready('/sdcard/Download/Znanie_3D_Project/Znanie_Parent_Separate_v5.apk', '/data/data/com.termux/files/home/full_app_build/res/drawable/ic_parent.png', '/sdcard/Download/Znanie_3D_Project/Znanie_Parent_OK.apk')
