import struct, sys

def add_internet_perm(in_manifest, out_manifest):
    with open(in_manifest, 'rb') as f:
        data = bytearray(f.read())
    if b'android.permission.INTERNET' in data or 'android.permission.INTERNET'.encode('utf-16le') in data:
        with open(out_manifest, 'wb') as f: f.write(data)
        print("INTERNET уже есть в", out_manifest)
        return
    # Находим существующее разрешение или узел application и вставляем uses-permission android.permission.INTERNET
    # В стандартном AXML проще всего заменить неиспользуемую строку разрешения (напр. VIBRATE или WAKE_LOCK) на INTERNET
    for old_perm in ['android.permission.VIBRATE', 'android.permission.WAKE_LOCK', 'android.permission.ACCESS_NETWORK_STATE']:
        u16_old = old_perm.encode('utf-16le')
        if u16_old in data:
            u16_new = 'android.permission.INTERNET'.encode('utf-16le')
            # Корректируем длину UTF-16LE строки в пуле строк (2 байта перед строкой = кол-во символов)
            idx = data.find(u16_old)
            struct.pack_into('<H', data, idx - 2, len('android.permission.INTERNET'))
            data[idx:idx+len(u16_old)] = u16_new
            with open(out_manifest, 'wb') as f: f.write(data)
            print("OK: Заменено", old_perm, "-> android.permission.INTERNET в", out_manifest)
            return
    with open(out_manifest, 'wb') as f: f.write(data)
    print("WARN: Не найдено разрешение для замены, оставлено как есть:", out_manifest)

add_internet_perm(sys.argv[1], sys.argv[1])
