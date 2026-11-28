with open('/data/data/com.termux/files/home/build_with_inet.py', 'r', encoding='utf-8') as f:
    code = f.read()

extra_rep = """    replace_axml_str(man, b'com.google.android.captiveportallogin', pkg_b)
    replace_axml_str(man, b'com.android.captiveportallogin.fileprovider', pkg_b + b'.fp')
    replace_axml_str(man, b'com.android.captiveportallogin.androidx-startup', pkg_b + b'.st')"""

code = code.replace("    replace_axml_str(man, b'com.google.android.captiveportallogin', pkg_b)", extra_rep)
code = code.replace('v36', 'v37').replace('v13', 'v14')

with open('/data/data/com.termux/files/home/build_with_inet.py', 'w', encoding='utf-8') as f:
    f.write(code)
