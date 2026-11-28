import os, subprocess

BASE = os.path.expanduser("~/everest_app")
os.makedirs(f"{BASE}/base_res/values", exist_ok=True)
with open(f"{BASE}/base_res/values/attrs.xml", "w") as f:
    f.write("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <attr name="name" format="string" />
    <attr name="label" format="string" />
    <attr name="icon" format="reference" />
    <attr name="exported" format="boolean" />
    <attr name="screenOrientation" format="integer" />
    <attr name="versionCode" format="integer" />
    <attr name="versionName" format="string" />
    <attr name="minSdkVersion" format="integer" />
    <attr name="targetSdkVersion" format="integer" />
</resources>""")

with open(f"{BASE}/BaseManifest.xml", "w") as f:
    f.write('<manifest xmlns:android="http://android.com" package="android"/>')

subprocess.run(["aapt2", "compile", "--dir", f"{BASE}/base_res", "-o", f"{BASE}/base.zip"], check=True)
subprocess.run(["aapt2", "link", "--manifest", f"{BASE}/BaseManifest.xml", "-o", f"{BASE}/base.apk", f"{BASE}/base.zip"], check=True)
print("✅ Автономный базовый пакет создан!")
