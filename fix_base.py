import os, subprocess

BASE = os.path.expanduser("~/everest_app")
with open(f"{BASE}/base_res/values/attrs.xml", "w") as f:
    f.write("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <attr name="label" format="string" />
    <attr name="icon" format="reference" />
    <attr name="name" format="string" />
    <attr name="exported" format="boolean" />
    <attr name="screenOrientation" format="integer" />
    <attr name="minSdkVersion" format="integer" />
    <attr name="versionCode" format="integer" />
    <attr name="versionName" format="string" />
    <attr name="targetSdkVersion" format="integer" />
    <attr name="width" format="dimension" />
    <attr name="height" format="dimension" />
    <attr name="fillColor" format="color" />
    <attr name="fillAlpha" format="float" />
    <attr name="pathData" format="string" />
    <attr name="viewportWidth" format="float" />
    <attr name="viewportHeight" format="float" />
</resources>""")

with open(f"{BASE}/base_res/values/public.xml", "w") as f:
    f.write("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <public type="attr" name="label" id="0x01010001" />
    <public type="attr" name="icon" id="0x01010002" />
    <public type="attr" name="name" id="0x01010003" />
    <public type="attr" name="exported" id="0x01010010" />
    <public type="attr" name="screenOrientation" id="0x0101001e" />
    <public type="attr" name="width" id="0x010100f4" />
    <public type="attr" name="height" id="0x010100f5" />
    <public type="attr" name="fillColor" id="0x01010404" />
    <public type="attr" name="pathData" id="0x01010405" />
    <public type="attr" name="viewportWidth" id="0x01010406" />
    <public type="attr" name="viewportHeight" id="0x01010407" />
    <public type="attr" name="fillAlpha" id="0x010104cb" />
    <public type="attr" name="minSdkVersion" id="0x0101020c" />
    <public type="attr" name="versionCode" id="0x0101021b" />
    <public type="attr" name="versionName" id="0x0101021c" />
    <public type="attr" name="targetSdkVersion" id="0x01010270" />
</resources>""")

subprocess.run(["aapt2", "compile", "--dir", f"{BASE}/base_res", "-o", f"{BASE}/base.zip"], check=True)
subprocess.run(["aapt2", "link", "--manifest", f"{BASE}/BaseManifest.xml", "-o", f"{BASE}/base.apk", f"{BASE}/base.zip"], check=True)
print("✅ Системные ID прописаны!")
