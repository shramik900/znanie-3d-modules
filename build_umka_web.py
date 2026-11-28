import os, subprocess

# Ищем рабочий WebView classes.dex (в everest_clean или компилируем заново)
src_base = os.path.expanduser("~/everest_app")
clean_dex = os.path.expanduser("~/everest_clean/build/classes.dex")
clean_jar = os.path.expanduser("~/everest_clean/build/android.jar")
if not os.path.exists(clean_jar): clean_jar = f"{src_base}/base.apk"

# Если чистый classes.dex есть в everest_clean, берём его; иначе компилируем чистый WebView Activity
build_dir = f"{src_base}/web_build"
os.makedirs(f"{build_dir}/java/com/umka/app", exist_ok=True)
os.makedirs(f"{build_dir}/classes", exist_ok=True)

java_code = """package com.umka.app;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView wv;
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        wv = new WebView(this);
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        wv.setWebViewClient(new WebViewClient());
        setContentView(wv);
        wv.loadUrl("file:///android_asset/index.html");
    }
    @Override
    public void onBackPressed() {
        if (wv != null && wv.canGoBack()) wv.goBack();
    }
}
"""
open(f"{build_dir}/java/com/umka/app/MainActivity.java", "w").write(java_code)

manifest = """<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://android.com" package="com.umka.app" android:versionCode="1" android:versionName="1.0">
    <uses-sdk android:minSdkVersion="21" android:targetSdkVersion="33"/>
    <application android:label="Умка" android:icon="@drawable/ic_launcher" android:hardwareAccelerated="true">
        <activity android:name=".MainActivity" android:exported="true" android:theme="@android:style/Theme.NoTitleBar">
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>
    </application>
</manifest>"""
open(f"{build_dir}/AndroidManifest.xml", "w", encoding="utf-8").write(manifest)

subprocess.run(["javac", "-source", "1.8", "-target", "1.8", "-cp", clean_jar, "-d", f"{build_dir}/classes", f"{build_dir}/java/com/umka/app/MainActivity.java"], check=True)
subprocess.run(["d8", "--lib", clean_jar, "--output", build_dir, f"{build_dir}/classes/com/umka/app/MainActivity.class", f"{build_dir}/classes/com/umka/app/MainActivity$1.class"], check=True)

out = "/sdcard/Download/Umka_Web.apk"
if os.path.exists(out): os.remove(out)

subprocess.run(["aapt2", "link", "-I", clean_jar, "--manifest", f"{build_dir}/AndroidManifest.xml", "-A", f"{src_base}/assets", "-o", f"{build_dir}/unaligned.apk", f"{src_base}/build/res.zip"], check=True)
subprocess.run(["zip", "-j", f"{build_dir}/unaligned.apk", f"{build_dir}/classes.dex"], check=True)
subprocess.run(["apksigner", "sign", "--ks", f"{src_base}/debug.keystore", "--ks-pass", "pass:android", "--out", out, f"{build_dir}/unaligned.apk"], check=True)
print("🎉 ГОТОВО! Чистый WebView APK собран:", out, os.path.getsize(out), "байт")
