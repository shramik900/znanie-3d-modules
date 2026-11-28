import struct

with open('/data/data/com.termux/files/home/make_both_working.py', 'r', encoding='utf-8') as f:
    s = f.read()

# Вместо замены по всему байтовому буферу точно меняем только в блоке <category> внутри XML-дерева
old_cat = """    if def_idx != -1 and lnch_slot_idx != -1:
        man = bytearray(bytes(man).replace(struct.pack('<I', def_idx), struct.pack('<I', lnch_slot_idx)))"""

new_cat = """    # Находим все вхождения def_idx в атрибутах <category> и меняем на lnch_slot_idx (LAUNCHER)
    if def_idx != -1 and lnch_slot_idx != -1:
        pos = 8 + struct.unpack_from('<I', man, 12)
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
            pos += cs if cs > 0 else 4"""

s = s.replace(old_cat, new_cat)
with open('/data/data/com.termux/files/home/make_both_working.py', 'w', encoding='utf-8') as f:
    f.write(s)
