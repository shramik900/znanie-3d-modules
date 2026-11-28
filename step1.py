import os, shutil

BASE = os.path.expanduser("~/everest_app")
if os.path.exists(BASE):
    shutil.rmtree(BASE)

for d in ["src/ru/everest/olymp", "res/drawable", "assets", "build/gen", "build/obj", "build/apk"]:
    os.makedirs(f"{BASE}/{d}", exist_ok=True)

with open(f"{BASE}/AndroidManifest.xml", "w", encoding="utf-8") as f:
    f.write("""<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://android.com"
    package="ru.everest.olymp" android:versionCode="1" android:versionName="1.0">
    <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="34" />
    <application android:label="Эверест 3 класс" android:icon="@drawable/ic_launcher"
        android:theme="@android:style/Theme.NoTitleBar.Fullscreen">
        <activity android:name=".MainActivity" android:exported="true" android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>""")

with open(f"{BASE}/res/drawable/ic_launcher.xml", "w", encoding="utf-8") as f:
    f.write("""<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://android.com"
    android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
    <path android:fillColor="#1A2980" android:pathData="M0,0h108v108h-108z"/>
    <path android:fillColor="#26D0CE" android:fillAlpha="0.35" android:pathData="M0,54h108v54h-108z"/>
    <path android:fillColor="#FFD700" android:pathData="M25,22 L27,27 L32,27 L28,30 L29,35 L25,32 L21,35 L22,30 L18,27 L23,27 Z"/>
    <path android:fillColor="#FFD700" android:pathData="M82,18 L83.5,21.5 L87,21.5 L84,24 L85,27.5 L82,25.5 L79,27.5 L80,24 L77,21.5 L80.5,21.5 Z"/>
    <path android:fillColor="#3B5998" android:pathData="M10,92 L45,35 L78,92 Z"/>
    <path android:fillColor="#2B4162" android:pathData="M35,92 L68,28 L100,92 Z"/>
    <path android:fillColor="#FFFFFF" android:pathData="M68,28 L57,50 L63,47 L68,53 L73,47 L79,50 Z"/>
    <path android:fillColor="#E0F7FA" android:pathData="M45,35 L37,48 L42,46 L45,50 L49,46 L53,48 Z"/>
</vector>""")

with open(f"{BASE}/src/ru/everest/olymp/MainActivity.java", "w", encoding="utf-8") as f:
    f.write("""package ru.everest.olymp;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView w;
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        w = new WebView(this);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        w.setWebViewClient(new WebViewClient());
        w.loadUrl("file:///android_asset/index.html");
        setContentView(w);
    }
    @Override
    public void onBackPressed() {
        if (w != null && w.canGoBack()) w.goBack();
        else super.onBackPressed();
    }
}""")
print("✅ Шаг 1 выполнен!")
