import os, base64, zlib, struct, subprocess

B = os.path.expanduser("~/everest_app")
ns = base64.b64decode("aHR0cDovL3NjaGVtYXMuYW5kcm9pZC5jb20vYXBrL3Jlcy9hbmRyb2lk").decode()
url = base64.b64decode("ZmlsZTovLy9hbmRyb2lkX2Fzc2V0L2luZGV4Lmh0bWw=").decode()

with open(f"{B}/AndroidManifest.xml", "w") as f:
    f.write(f'<?xml version="1.0" encoding="utf-8"?><manifest xmlns:android="{ns}" package="ru.everest.olymp" android:versionCode="1" android:versionName="1.0"><uses-sdk android:minSdkVersion="24" android:targetSdkVersion="34"/><application android:label="Эверест 3 класс" android:icon="@drawable/ic_launcher"><activity android:name=".MainActivity" android:exported="true"><intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter></activity></application></manifest>')

with open(f"{B}/BaseManifest.xml", "w") as f:
    f.write(f'<manifest xmlns:android="{ns}" package="android"/>')

with open(f"{B}/base_res/values/attrs.xml", "w") as f:
    f.write('<resources><attr name="label" format="string"/><attr name="icon" format="reference"/><attr name="name" format="string"/><attr name="exported" format="boolean"/><attr name="minSdkVersion" format="integer"/><attr name="versionCode" format="integer"/><attr name="versionName" format="string"/><attr name="targetSdkVersion" format="integer"/></resources>')

with open(f"{B}/base_res/values/public.xml", "w") as f:
    f.write('<resources><public type="attr" name="label" id="0x01010001"/><public type="attr" name="icon" id="0x01010002"/><public type="attr" name="name" id="0x01010003"/><public type="attr" name="exported" id="0x01010010"/><public type="attr" name="minSdkVersion" id="0x0101020c"/><public type="attr" name="versionCode" id="0x0101021b"/><public type="attr" name="versionName" id="0x0101021c"/><public type="attr" name="targetSdkVersion" id="0x01010270"/></resources>')

# Картинка-иконка PNG (гора Эверест и звезда)
W, H = 192, 192
rows = []
for y in range(H):
    row = bytearray()
    for x in range(W):
        r, g, b = int(15+(y/H)*30), int(35+(y/H)*70), int(95+(y/H)*90)
        if y > 65 and abs(x-68) < (y-65)*0.75: r, g, b = (240,248,255) if y < 95 else (59,89,152)
        if y > 42 and abs(x-115) < (y-42)*0.8: r, g, b = (255,255,255) if y < 82 else (43,65,98)
        if (x-45)**2 + (y-42)**2 <= 36: r, g, b = 255, 215, 0
        row.extend([r, g, b, 255])
    rows.append(bytes(row))
def chk(t, d): return struct.pack("!I", len(d)) + t + d + struct.pack("!I", zlib.crc32(t+d)&0xffffffff)
with open(f"{B}/res/drawable/ic_launcher.png", "wb") as f:
    f.write(b"\x89PNG\r\n\x1a\n" + chk(b"IHDR", struct.pack("!IIBBBBB", W, H, 8, 6, 0, 0, 0)) + chk(b"IDAT", zlib.compress(b"".join(rows))) + chk(b"IEND", b""))

# Заглушки классов Android
stubs = {
    "android/os/Bundle.java": "package android.os; public class Bundle {}",
    "android/content/Context.java": "package android.content; public class Context {}",
    "android/view/View.java": "package android.view; public class View {}",
    "android/app/Activity.java": "package android.app; import android.content.Context; import android.os.Bundle; import android.view.View; public class Activity extends Context { protected void onCreate(Bundle b){} public void setContentView(View v){} }",
    "android/webkit/WebSettings.java": "package android.webkit; public class WebSettings { public void setJavaScriptEnabled(boolean b){} public void setDomStorageEnabled(boolean b){} }",
    "android/webkit/WebViewClient.java": "package android.webkit; public class WebViewClient {}",
    "android/webkit/WebView.java": "package android.webkit; import android.content.Context; import android.view.View; public class WebView extends View { public WebView(Context c){} public WebSettings getSettings(){return null;} public void setWebViewClient(WebViewClient c){} public void loadUrl(String u){} }"
}
for p, c in stubs.items():
    with open(f"{B}/stub/{p}", "w") as f: f.write(c)

with open(f"{B}/src/ru/everest/olymp/MainActivity.java", "w") as f:
    f.write(f'package ru.everest.olymp; import android.app.Activity; import android.os.Bundle; import android.webkit.*; public class MainActivity extends Activity {{ @Override protected void onCreate(Bundle b) {{ super.onCreate(b); WebView w = new WebView(this); WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); w.setWebViewClient(new WebViewClient()); w.loadUrl("{url}"); setContentView(w); }} }}')

print("✅ Шаг 1 готов!")
