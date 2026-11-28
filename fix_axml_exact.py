import struct, sys

def add_internet_exact(src_path, dst_path):
    with open(src_path, 'rb') as f:
        data = bytearray(f.read())

    # Читаем StringPool (смещение 8)
    sp_type, sp_hdr_size, sp_size, str_count, style_count, flags, strings_start, styles_start = struct.unpack_from('<HHIIIIII', data, 8)
    offsets = list(struct.unpack_from(f'<{str_count}I', data, 8 + sp_hdr_size))
    pool_bytes = bytearray(data[8 + strings_start : 8 + sp_size])

    # Декодируем UTF-16LE строки точно так, как в Android ResStringPool
    strs = []
    for off in offsets:
        char_len, = struct.unpack_from('<H', pool_bytes, off)
        s = pool_bytes[off+2 : off+2+char_len*2].decode('utf-16le')
        strs.append(s)

    ns_idx = next(i for i, x in enumerate(strs) if 'res/android' in x)
    name_idx = strs.index('name')
    app_idx = strs.index('application')

    perm_tag_idx = len(strs)
    inet_val_idx = len(strs) + 1
    strs.extend(['uses-permission', 'android.permission.INTERNET'])

    # Собираем новый StringPool строго в UTF-16LE
    new_pool = bytearray()
    new_offsets = []
    for s in strs:
        new_offsets.append(len(new_pool))
        b = s.encode('utf-16le')
        new_pool += struct.pack('<H', len(s)) + b + b'\x00\x00'
    while len(new_pool) % 4 != 0:
        new_pool += b'\x00'

    new_off_bytes = b''.join(struct.pack('<I', o) for o in new_offsets)
    new_str_start = sp_hdr_size + len(new_off_bytes)
    new_sp_size = new_str_start + len(new_pool)
    new_sp = struct.pack('<HHIIIIII', 0x0001, sp_hdr_size, new_sp_size, len(strs), 0, 0, new_str_start, 0) + new_off_bytes + new_pool

    tail = bytearray(data[8 + sp_size:])
    pos = 0
    ins = -1
    while pos < len(tail):
        ctype, chdr, csize = struct.unpack_from('<HHI', tail, pos)
        if ctype == 0x0102:
            tname, = struct.unpack_from('<I', tail, pos + 20)
            if tname == app_idx:
                ins = pos
                break
        pos += csize

    attr = struct.pack('<IIIHH', ns_idx, name_idx, inet_val_idx, (8 << 8) | 0x03, inet_val_idx)
    st_perm = struct.pack('<HHIIIIHHHHHH', 0x0102, 16, 56, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_tag_idx, 0x0014, 20, 1, 0, 0) + attr
    en_perm = struct.pack('<HHIIIIII', 0x0103, 16, 24, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_tag_idx, 0xFFFFFFFF)

    tail = tail[:ins] + st_perm + en_perm + tail[ins:]
    out = struct.pack('<II', 0x00080003, 8 + len(new_sp) + len(tail)) + new_sp + tail
    with open(dst_path, 'wb') as f:
        f.write(out)
    print("OK: Чистый манифест с INTERNET собран ->", dst_path)

_, src_f, dst_f = sys.argv; add_internet_exact(src_f, dst_f)
