import struct, sys

def add_internet_to_axml(src_path, dst_path):
    with open(src_path, 'rb') as f:
        data = bytearray(f.read())

    if b'android.permission.INTERNET' in data or 'android.permission.INTERNET'.encode('utf-16le') in data:
        with open(dst_path, 'wb') as f: f.write(data)
        print("INTERNET уже есть в", dst_path)
        return

    # 1. Разбираем заголовок AXML и StringPool (смещение 8)
    magic, file_size = struct.unpack_from('<II', data, 0)
    sp_type, sp_hdr_size, sp_size, str_count, style_count, flags, strings_start, styles_start = struct.unpack_from('<HHIIIIII', data, 8)
    is_utf8 = (flags & (1 << 8)) != 0

    offsets = list(struct.unpack_from(f'<{str_count}I', data, 8 + sp_hdr_size))
    raw_pool = data[8 + strings_start : 8 + sp_size]

    def decode_str(idx):
        pos = offsets[idx]
        if is_utf8:
            u16len = raw_pool[pos]; pos += 1
            if u16len & 0x80: pos += 1
            u8len = raw_pool[pos]; pos += 1
            if u8len & 0x80: pos += 1
            return raw_pool[pos:pos+u8len].decode('utf-8', errors='ignore')
        else:
            slen, = struct.unpack_from('<H', raw_pool, pos)
            return raw_pool[pos+2:pos+2+slen*2].decode('utf-16le', errors='ignore')

    strs = [decode_str(i) for i in range(str_count)]
    ns_idx = next(i for i, x in enumerate(strs) if x.endswith('res/android'))
    name_attr_idx = strs.index('name')
    app_tag_idx = strs.index('application')

    # Добавляем 2 новые строки в конец пула: "uses-permission" и "android.permission.INTERNET"
    new_strings = ['uses-permission', 'android.permission.INTERNET']
    perm_tag_idx = len(strs)
    inet_val_idx = len(strs) + 1
    strs.extend(new_strings)

    # Пересобираем StringPool в исходной кодировке
    new_pool = bytearray()
    new_offsets = []
    for s in strs:
        new_offsets.append(len(new_pool))
        if is_utf8:
            b = s.encode('utf-8')
            new_pool += bytes([len(s), len(b)]) + b + b'\x00'
        else:
            b = s.encode('utf-16le')
            new_pool += struct.pack('<H', len(s)) + b + b'\x00\x00'
    while len(new_pool) % 4 != 0:
        new_pool += b'\x00'

    new_offsets_bytes = b''.join(struct.pack('<I', o) for o in new_offsets)
    new_strings_start = sp_hdr_size + len(new_offsets_bytes)
    new_sp_size = new_strings_start + len(new_pool)
    new_sp_chunk = struct.pack('<HHIIIIII', sp_type, sp_hdr_size, new_sp_size, len(strs), 0, flags, new_strings_start, 0) + new_offsets_bytes + new_pool

    # Хвост после StringPool (ResourceMap + XML-теги)
    tail = bytearray(data[8 + sp_size:])

    # Находим START_TAG для <application> и вставляем перед ним <uses-permission android:name="android.permission.INTERNET"/>
    pos = 0
    insert_pos = -1
    while pos < len(tail):
        ctype, chdr, csize = struct.unpack_from('<HHI', tail, pos)
        if ctype == 0x0102: # START_TAG
            tname_idx, = struct.unpack_from('<I', tail, pos + 20)
            if tname_idx == app_tag_idx:
                insert_pos = pos
                break
        pos += csize

    assert insert_pos != -1, "Не найден тег application"
    # START_TAG (36 байт заголовок + 20 байт 1 атрибут = 56 байт) + END_TAG (24 байта)
    attr_bytes = struct.pack('<IIIHH', ns_idx, name_attr_idx, inet_val_idx, (8 << 8) | 0x03, inet_val_idx)
    start_perm = struct.pack('<HHIIIIHHHHHH', 0x0102, 16, 56, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_tag_idx, 0x0014, 20, 1, 0, 0) + attr_bytes
    end_perm = struct.pack('<HHIIIIII', 0x0103, 16, 24, 2, 0xFFFFFFFF, 0xFFFFFFFF, perm_tag_idx, 0xFFFFFFFF)

    tail = tail[:insert_pos] + start_perm + end_perm + tail[insert_pos:]
    out = bytearray(struct.pack('<II', magic, 8 + len(new_sp_chunk) + len(tail))) + new_sp_chunk + tail
    with open(dst_path, 'wb') as f:
        f.write(out)
    print("OK: Разрешение android.permission.INTERNET успешно вшито в", dst_path)

add_internet_to_axml(sys.argv[1], sys.argv[2])
