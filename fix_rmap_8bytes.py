with open('/data/data/com.termux/files/home/add_inet_pure.py', 'r', encoding='utf-8') as f:
    s = f.read()

old_part = """    # Идём по чанкам после StringPool
    tail = bytearray(data[8 + sp_size:])"""

new_part = """    # Расширяем ResourceMap (идёт сразу после StringPool) на 8 байт (2 пустых ID), чтобы совпало с новым числом строк!
    raw_tail = bytearray(data[8 + sp_size:])
    rm_t, rm_h, rm_s = struct.unpack_from('<HHI', raw_tail, 0)
    rm_chunk = bytearray(raw_tail[:rm_s]) + b'\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\x00'
    struct.pack_into('<I', rm_chunk, 4, len(rm_chunk))
    tail = bytearray(raw_tail[rm_s:])"""

s = s.replace(old_part, new_part)
s = s.replace("return struct.pack('<II', magic, 8 + len(new_sp) + len(new_tail)) + new_sp + new_tail",
              "return struct.pack('<II', magic, 8 + len(new_sp) + len(rm_chunk) + len(new_tail)) + new_sp + rm_chunk + new_tail")

with open('/data/data/com.termux/files/home/add_inet_pure.py', 'w', encoding='utf-8') as f:
    f.write(s)
