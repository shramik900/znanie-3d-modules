import os, subprocess, zipfile

BASE = os.path.expanduser("~/everest_app")
STUB = f"{BASE}/stub"
os.makedirs(f"{STUB}/android/app", exist_ok=True)
os.makedirs(f"{STUB}/android/os", exist_ok=True)
os.makedirs(f"{STUB}/android/webkit", exist_ok=True)

with open(f"{STUB}/android/os/Bundle.java", "w") as f:
    f.write("package android.os; public class Bundle {}")
with open(f"{STUB}/android/app/Activity.java", "w") as f:
    f.write("package android.app; import android.os.Bundle; public class Activity { protected void onCreate(Bundle b){} protected void setContentView(Object v){} public void onBackPressed(){} }")
with open(f"{STUB}/android/webkit/WebSettings.java", "w") as f:
    f.write("package android.webkit; public class WebSettings { public void setJavaScriptEnabled(boolean b){} public void setDomStorageEnabled(boolean b){} }")
with open(f"{STUB}/android/webkit/WebViewClient.java", "w") as f:
    f.write("package android.webkit; public class WebViewClient {}")
with open(f"{STUB}/android/webkit/WebView.java", "w") as f:
    f.write("package android.webkit; public class WebView { public WebView(Object c){} public WebSettings getSettings(){return null;} public void setWebViewClient(WebViewClient c){} public void loadUrl(String u){} public boolean canGoBack(){return false;} public void goBack(){} }")

subprocess.run(["javac", "--release", "11", "-d", STUB,
    f"{STUB}/android/os/Bundle.java",
    f"{STUB}/android/app/Activity.java",
    f"{STUB}/android/webkit/WebSettings.java",
    f"{STUB}/android/webkit/WebViewClient.java",
    f"{STUB}/android/webkit/WebView.java"
], check=True)

jar_path = f"{BASE}/android.jar"
with zipfile.ZipFile("/system/framework/framework-res.apk", "r") as zin, zipfile.ZipFile(jar_path, "w") as zout:
    for item in zin.infolist():
        if item.filename in ["resources.arsc", "AndroidManifest.xml"] or item.filename.startswith("res/"):
            zout.writestr(item, zin.read(item.filename))
    for r, d, fs in os.walk(STUB):
        for fn in fs:
            if fn.endswith(".class"):
                full = os.path.join(r, fn)
                zout.write(full, os.path.relpath(full, STUB))

print("✅ Локальный android.jar создан без интернета!")
