import os, subprocess

BASE = os.path.expanduser("~/everest_app")
STUB = f"{BASE}/stub"
for d in ["android/content", "android/view", "android/app", "android/os", "android/webkit"]:
    os.makedirs(f"{STUB}/{d}", exist_ok=True)

files = {
    "android/os/Bundle.java": "package android.os; public class Bundle {}",
    "android/content/Context.java": "package android.content; public class Context {}",
    "android/view/View.java": "package android.view; public class View {}",
    "android/app/Activity.java": "package android.app; import android.content.Context; import android.os.Bundle; import android.view.View; public class Activity extends Context { protected void onCreate(Bundle b){} public void setContentView(View v){} public void onBackPressed(){} }",
    "android/webkit/WebSettings.java": "package android.webkit; public class WebSettings { public void setJavaScriptEnabled(boolean b){} public void setDomStorageEnabled(boolean b){} }",
    "android/webkit/WebViewClient.java": "package android.webkit; public class WebViewClient {}",
    "android/webkit/WebView.java": "package android.webkit; import android.content.Context; import android.view.View; public class WebView extends View { public WebView(Context c){} public WebSettings getSettings(){return null;} public void setWebViewClient(WebViewClient c){} public void loadUrl(String u){} public boolean canGoBack(){return false;} public void goBack(){} }"
}

for path, code in files.items():
    with open(f"{STUB}/{path}", "w") as f:
        f.write(code)

java_list = [f"{STUB}/{p}" for p in files]
subprocess.run(["javac", "--release", "11", "-d", STUB] + java_list, check=True)
print("✅ Классы Context и View добавлены!")
