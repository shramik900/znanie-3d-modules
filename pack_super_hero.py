import os, zipfile, subprocess

w = os.path.expanduser("~/umka_final_work")
u_apk = os.path.expanduser("~/umka_hero_unsigned.apk")
f_apk = "/sdcard/Download/Umka_3D_SuperHero.apk"
for p in [u_apk, f_apk]:
    if os.path.exists(p): os.remove(p)

with zipfile.ZipFile(u_apk, "w", zipfile.ZIP_DEFLATED) as zout:
    for root, _, files in os.walk(w):
        for fn in files:
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, w)
            if rel == "resources.arsc":
                zout.write(full, rel, compress_type=zipfile.ZIP_STORED)
            else:
                zout.write(full, rel)

ks = os.path.expanduser("~/olymp_app/debug.keystore")
subprocess.run(["apksigner", "sign", "--ks", ks, "--ks-pass", "pass:android", "--out", f_apk, u_apk], check=True)
print("🎉 ГОТОВО! Устанавливай супер-версию:", f_apk, round(os.path.getsize(f_apk)/1024/1024, 2), "МБ")
