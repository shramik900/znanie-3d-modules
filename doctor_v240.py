import os, sys, re, glob, zipfile, subprocess

GRN, YLW, RST = '\033[1;32m', '\033[1;33m', '\033[0m'
home = '/data/data/com.termux/files/home'
out_dir = '/sdcard/Download/Znanie_3D_Final'

def wrap(fp):
    if not os.path.exists(fp): return b""
    b = open(fp, 'rb').read().replace(b'ildar2017', b'').replace(b'ildar20', b'')
    return b"\n;(function(){try{\n" + b + b"\n}catch(e){console.error(e);}})();\n"

# Независимые главные модули (карточки, плитки, белая карточка билета, Блокнот 1908, плитки родителя, Онлайн/Оффлайн, минуты)
must_have = [
  'v242_guaranteed_cards.js', 'v226_white_ticket_card.js', 'v214_sync_notebook_and_errors.js',
  'v216_online_offline_log.js', 'v205_detailed_activity_log.js', 'v228_parent_tile_control.js',
  'v212_sync_grade_and_clean.js', 'v213_all_16_subjects_qa.js', 'v204_sms_filter_and_icons.js',
  'v232_pro_visual_polish.js', 'v236_final_polish.js'
]

# Старые движки (меню, 1000 билетов, черновик, рюкзак, олимпиады, учебники)
legacy = [
  'v11_super_ui.js', 'v22_complete.js', 'v35_textbooks.js', 'v43_draft_pen.js',
  'v45_real_grade_engine.js', 'v48_menu_multiselect.js', 'v49_menu_exams.js',
  'v61_fgos_uchebnik.js', 'v64_olymp_full.js', 'v65_olymp_trigger.js', 'v66_universal_back.js'
]

top_js = b"".join(wrap(f"{home}/{m}") for m in must_have)
leg_js = b"".join(wrap(f"{home}/{m}") for m in legacy)
sync_js = wrap(f"{home}/live_sync_pro.js")

raw_html = open(f"{home}/parent_pro/assets/index.html", 'r', encoding='utf-8').read()
idx = raw_html.find('<script')
html_hb, js_p = (raw_html[:idx], re.sub(r'</script>|</body>|</html>', '', re.sub(r'^<script[^>]*>', '', raw_html[idx:], count=1), flags=re.I)) if idx != -1 else (raw_html, '')

p_mods = ('clean_parent_v200.js','v116_parent_gateway_modal.js','v66_universal_back.js','v79_parent_top_notebook.js','v90_parent_tabs_fix.js','v99_parent_clean_efir.js') + tuple(must_have)
parent_js = (js_p.replace('ildar2017', '').replace('ildar20', '') + "\n").encode('utf-8') + b"".join(wrap(f"{home}/{m}") for m in p_mods)
clean_html = (html_hb.replace('ildar2017', 'Введите код...').replace('ildar20', 'Введите код...') + '\n<script src="parent_app.js"></script>\n</body>\n</html>').encode('utf-8')

dex_c = open('/data/data/com.termux/files/usr/tmp/patched_c.dex', 'rb').read()
dex_p = open('/data/data/com.termux/files/usr/tmp/patched_p.dex', 'rb').read()

def build_apk(orig_apk, dex_bytes, is_p, out_apk):
    w, a = '/data/data/com.termux/files/usr/tmp/w.apk', '/data/data/com.termux/files/usr/tmp/a.apk'
    with zipfile.ZipFile(orig_apk, 'r') as zo, zipfile.ZipFile(w, 'w') as zout:
        for fn in zo.namelist():
            if fn.startswith('META-INF/') or fn == 'classes.dex': continue
            if is_p and fn in ('assets/index.html', 'assets/parent_app.js'): continue
            if (not is_p) and fn == 'assets/app.js': continue
            ctype = zipfile.ZIP_STORED if (fn == 'resources.arsc' or fn.endswith('.png')) else zipfile.ZIP_DEFLATED
            zout.writestr(fn, zo.read(fn), compress_type=ctype)
        zout.writestr('classes.dex', dex_bytes, compress_type=zipfile.ZIP_DEFLATED)
        if is_p:
            zout.writestr('assets/index.html', clean_html, compress_type=zipfile.ZIP_DEFLATED)
            zout.writestr('assets/parent_app.js', parent_js, compress_type=zipfile.ZIP_DEFLATED)
        else:
            full_js = top_js + b"\n" + leg_js + b"\n" + zo.read('assets/app.js') + b"\n" + sync_js
            zout.writestr('assets/app.js', full_js, compress_type=zipfile.ZIP_DEFLATED)
    subprocess.run(('zipalign','-f','-p','4',w,a), check=True)
    subprocess.run(('apksigner','sign','--ks',f"{home}/olymp_app/debug.keystore",'--ks-pass','pass:android','--out',out_apk,a), check=True)
    print(f"{GRN}🏆 СОБРАНО v244.0: {out_apk}{RST}")

build_apk(f'{out_dir}/Znanie_3D_Child_v33.apk', dex_c, False, f'{out_dir}/Znanie_3D_Child_v244.0.apk')
build_apk(f'{out_dir}/Znanie_3D_Parent_v33.apk', dex_p, True, f'{out_dir}/Znanie_3D_Parent_v244.0.apk')

for f in glob.glob(f'{out_dir}/*.apk'):
    if not any(tag in os.path.basename(f) for tag in ('v244.0.apk', 'v33.apk')): os.remove(f)
