import os, sys, re, glob, zipfile, subprocess, shutil

RED, GRN, RST = '\033[1;31m', '\033[1;32m', '\033[0m'
home, out_dir = '/data/data/com.termux/files/home', '/sdcard/Download/Znanie_3D_Final'
def safe_wrap(b): return b"\ntry{\n" + b + b"\n}catch(e){console.error(e);}\n"

core_mods = [
  'v11_super_ui.js', 'v22_complete.js', 'v35_textbooks.js', 'v43_draft_pen.js',
  'v45_real_grade_engine.js', 'v48_menu_multiselect.js', 'v49_menu_exams.js',
  'v61_fgos_uchebnik.js', 'v64_olymp_full.js', 'v65_olymp_trigger.js',
  'v66_universal_back.js', 'v100_child_fixed.js', 'v101_child_tiles_back.js',
  'v102_child_click_fix.js', 'v103_child_polish.js'
]
tail_mods = [
  'v201_antijump_and_icons.js', 'v202_restore_all_no_blink.js',
  'v203_qa_integrity_guard.js', 'v204_sms_filter_and_icons.js',
  'v205_detailed_activity_log.js', 'v210_qa_hint_filter.js',
  'v212_sync_grade_and_clean.js', 'v213_all_16_subjects_qa.js',
  'v214_sync_notebook_and_errors.js', 'v216_online_offline_log.js',
  'v221_exact_restore.js', 'v222_old_cards_everywhere.js', 'v224_ticket_buttons_under_q.js', 'v225_single_clean_home.js'
]

def load_checked(mod_list):
    res = []
    for m in mod_list:
        fp = f"{home}/{m}"
        if not os.path.exists(fp):
            continue
        if shutil.which('node'):
            chk = subprocess.run(['node', '--check', fp], capture_output=True, text=True)
            if chk.returncode != 0:
                print(f"{RED}[ОШИБКА СИНТАКСИСА В {m}]\n{chk.stderr.strip()}{RST}")
                sys.exit(1)
        res.append(safe_wrap(open(fp, 'rb').read().replace(b'ildar2017', b'').replace(b'ildar20', b'')))
    return b"".join(res)

head_c = load_checked(core_mods)
tail_c = load_checked(tail_mods)
sync_js = safe_wrap(open(f"{home}/live_sync_pro.js", 'rb').read().replace(b'ildar2017', b'').replace(b'ildar20', b''))

raw_html = open(f"{home}/parent_pro/assets/index.html", 'r', encoding='utf-8').read()
idx = raw_html.find('<script')
html_hb, js_p = (raw_html[:idx], re.sub(r'</script>|</body>|</html>', '', re.sub(r'^<script[^>]*>', '', raw_html[idx:], count=1), flags=re.I)) if idx != -1 else (raw_html, '')
p_list = ('clean_parent_v200.js','v116_parent_gateway_modal.js','v66_universal_back.js','v79_parent_top_notebook.js','v90_parent_tabs_fix.js','v99_parent_clean_efir.js','v202_restore_all_no_blink.js','v204_sms_filter_and_icons.js','v205_detailed_activity_log.js','v214_sync_notebook_and_errors.js','v216_online_offline_log.js','v228_parent_tile_control.js','v221_exact_restore.js','v222_old_cards_everywhere.js', 'v224_ticket_buttons_under_q.js', 'v225_single_clean_home.js')

parts_p = []
for m in p_list:
    fp = f"{home}/{m}"
    if not os.path.exists(fp):
        continue
    if shutil.which('node'):
        chk = subprocess.run(['node', '--check', fp], capture_output=True, text=True)
        if chk.returncode != 0:
            print(f"{RED}[ОШИБКА СИНТАКСИСА В {m}]\n{chk.stderr.strip()}{RST}")
            sys.exit(1)
    parts_p.append(f"try{{\n{open(fp, 'r', encoding='utf-8').read().replace('ildar2017', '').replace('ildar20', '')}\n}}catch(e){{console.error(e);}}")

parent_js = (js_p.replace('ildar2017', '').replace('ildar20', '') + "\n" + "\n".join(parts_p)).encode('utf-8')
clean_html = (html_hb.replace('ildar2017', 'Введите код...').replace('ildar20', 'Введите код...') + '\n<script src="parent_app.js"></script>\n</body>\n</html>').encode('utf-8')

dex_c = open('/data/data/com.termux/files/usr/tmp/patched_c.dex', 'rb').read()
dex_p = open('/data/data/com.termux/files/usr/tmp/patched_p.dex', 'rb').read()

def build_fixed(orig_apk, dex_bytes, is_p, out_apk):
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
            full_js = head_c + b"\n" + zo.read('assets/app.js') + b"\n" + sync_js + b"\n" + tail_c
            zout.writestr('assets/app.js', full_js, compress_type=zipfile.ZIP_DEFLATED)
    subprocess.run(('zipalign','-f','-p','4',w,a), check=True)
    subprocess.run(('apksigner','sign','--ks',f"{home}/olymp_app/debug.keystore",'--ks-pass','pass:android','--out',out_apk,a), check=True)
    if subprocess.run(['apksigner', 'verify', out_apk], capture_output=True).returncode != 0:
        print(f"{RED}❌ Ошибка проверки подписи: {out_apk}{RST}")
        sys.exit(1)
    print(f"{GRN}🏆 АВТО-ДОКТОР + СТАРЫЕ КАРТОЧКИ v220.0 ГОТОВЫ: {out_apk}{RST}")

build_fixed(f'{out_dir}/Znanie_3D_Child_v33.apk', dex_c, False, f'{out_dir}/Znanie_3D_Child_v233.0.apk')
build_fixed(f'{out_dir}/Znanie_3D_Parent_v33.apk', dex_p, True, f'{out_dir}/Znanie_3D_Parent_v233.0.apk')

for f in glob.glob(f'{out_dir}/*.apk'):
    if not any(tag in os.path.basename(f) for tag in ('v233.0.apk', 'v33.apk')): os.remove(f)
