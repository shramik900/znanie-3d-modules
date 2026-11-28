import struct, os, subprocess

# 1. Рисуем красивые 3D-иконки (192x192 PNG) для Детского и Родительского приложений
from PIL import Image, ImageDraw

def make_icon(path, bg1, bg2, badge_col, sym_type):
    img = Image.new('RGBA', (192, 192), (0, 0, 0, 0))
    dr = ImageDraw.Draw(img)
    # Объёмный скруглённый квадрат с тенью
    dr.rounded_rectangle([12, 18, 180, 184], radius=44, fill=(15, 23, 42, 140))
    dr.rounded_rectangle([12, 10, 180, 176], radius=44, fill=bg2)
    dr.rounded_rectangle([12, 10, 180, 166], radius=44, fill=bg1, outline=(255, 255, 255, 230), width=6)
    # Блик сверху
    dr.ellipse([32, 22, 160, 74], fill=(255, 255, 255, 65))
    # Центральный золотой/голубой круг
    dr.ellipse([46, 44, 146, 144], fill=badge_col, outline=(255, 255, 255, 255), width=5)
    if sym_type == 'child':
        # Звезда знаний 3D
        pts = [(96, 56), (107, 81), (134, 84), (114, 102), (120, 128), (96, 114), (72, 128), (78, 102), (58, 84), (85, 81)]
        dr.polygon(pts, fill=(255, 255, 255, 255))
    else:
        # Щит родительского контроля
        pts = [(96, 58), (128, 70), (124, 106), (96, 132), (68, 106), (64, 70)]
        dr.polygon(pts, fill=(255, 255, 255, 255))
        dr.line([(82, 94), (93, 106), (112, 82)], fill=(22, 163, 74, 255), width=7)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, optimize=True)

make_icon('/data/data/com.termux/files/home/olymp_app/res/drawable/ic_launcher.png', (239, 68, 68, 255), (153, 27, 27, 255), (245, 158, 11, 255), 'child')
make_icon('/data/data/com.termux/files/home/parent_app/res/drawable/ic_launcher.png', (37, 99, 235, 255), (30, 58, 138, 255), (16, 185, 129, 255), 'parent')

# 2. Убираем appComponentFactory (0x0101057a) из манифеста, чтобы Android не падал при запуске Activity
with open('/data/data/com.termux/files/home/build_with_inet.py', 'r', encoding='utf-8') as f:
    bcode = f.read()

patch_snippet = """    # Отключаем appComponentFactory (0x0101057a), чтобы запускалась наша MainActivity без ошибок
    man = man.replace(b'\\x7a\\x05\\x01\\x01', b'\\x00\\x00\\x00\\x00')
    with open('AndroidManifest.xml', 'wb') as f: f.write(man)"""

bcode = bcode.replace("    with open('AndroidManifest.xml', 'wb') as f: f.write(man)", patch_snippet)
bcode = bcode.replace("['zip', '-u', base_apk, 'AndroidManifest.xml', dex_file]", "['zip', '-u', base_apk, 'AndroidManifest.xml', dex_file, 'res/drawable/ic_launcher.png']")
bcode = bcode.replace('v37', 'v38').replace('v14', 'v15')

with open('/data/data/com.termux/files/home/build_with_inet.py', 'w', encoding='utf-8') as f:
    f.write(bcode)
