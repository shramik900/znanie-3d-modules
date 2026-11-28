import struct, sys

def build_axml(pkg_name, act_name, app_label):
    # Минимальный валидный бинарный AndroidManifest.xml (AXML) с android.permission.INTERNET и LAUNCHER Activity
    strings = [
        "versionCode", "versionName", "minSdkVersion", "targetSdkVersion",
        "name", "label", "icon", "exported", "usesCleartextTraffic",
        "http://android.com",
        "manifest", "uses-sdk", "uses-permission", "application",
        "activity", "intent-filter", "action", "category",
        pkg_name, "3.2", "android.permission.INTERNET",
        "android.permission.ACCESS_NETWORK_STATE",
        app_label, act_name,
        "android.intent.action.MAIN", "android.intent.category.LAUNCHER"
    ]
    # Строим StringPool в UTF-16LE
    sp_entries = bytearray()
    offsets = []
    for s in strings:
        offsets.append(len(sp_entries))
        u16 = s.encode('utf-16le')
        sp_entries += struct.pack('<H', len(s)) + u16 + b'\x00\x00'
    while len(sp_entries) % 4 != 0:
        sp_entries += b'\x00'

    sp_header_size = 28
    offsets_bytes = b''.join(struct.pack('<I', o) for o in offsets)
    sp_total = sp_header_size + len(offsets_bytes) + len(sp_entries)
    sp_chunk = struct.pack('<HHIIIIII', 0x0001, sp_header_size, sp_total, len(strings), 0, 0, sp_header_size + len(offsets_bytes), 0) + offsets_bytes + sp_entries

    # ResourceMap (IDs для первых 9 атрибутов)
    res_ids = [0x0101021b, 0x0101021c, 0x0101020c, 0x01010270, 0x01010003, 0x01010001, 0x01010002, 0x01010010, 0x010104ec]
    rm_chunk = struct.pack('<HHI', 0x0180, 8, 8 + len(res_ids)*4) + b''.join(struct.pack('<I', r) for r in res_ids)

    def start_ns(): return struct.pack('<HHIIII', 0x0100, 16, 24, 1, 0xFFFFFFFF, 9)
    def end_ns(): return struct.pack('<HHIIII', 0x0101, 16, 24, 1, 0xFFFFFFFF, 9)
    def start_tag(name_idx, attrs):
        # attr: (ns_idx, name_idx, raw_str_idx, val_type, val_data)
        ab = b''.join(struct.pack('<IIIHH', ns, nm, rs, (8<<8)|vt, vd) for ns, nm, rs, vt, vd in attrs)
        return struct.pack('<HHIIIIHHHHHH', 0x0102, 16, 36 + len(ab), 1, 0xFFFFFFFF, 0xFFFFFFFF, name_idx, 0x0014, 20, len(attrs), 0, 0) + ab
    def end_tag(name_idx):
        return struct.pack('<HHIIIIII', 0x0103, 16, 24, 1, 0xFFFFFFFF, 0xFFFFFFFF, name_idx, 0xFFFFFFFF)

    NS = 9
    body = bytearray()
    body += start_ns()
    # <manifest package="..." android:versionCode="32" android:versionName="3.2">
    body += start_tag(10, [
        (0xFFFFFFFF, 0xFFFFFFFF, 18, 0x03, 18), # package (без ns, но в AXML package идёт без ns — кладём через name=0xFFFFFFFF? Нет, package name index = 18: в AXML атрибуты сортируются по resId!)
    ])
    return bytes(body)

print("Используем framework-res.apk из /system/framework!")
