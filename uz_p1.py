import os
base = os.path.expanduser("~/umka_copy" if os.path.exists(os.path.expanduser("~/umka_copy")) else "~/everest_app")
os.makedirs(f"{base}/assets", exist_ok=True)
css = """<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>
*{box-sizing:border-box;font-family:sans-serif;-webkit-tap-highlight-color:transparent}
body{margin:0;background:#f1f5f9;color:#1e293b;padding-bottom:76px}
.top{background:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:20;box-shadow:0 2px 8px rgba(0,0,0,.06)}
.pill{background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:20px;padding:6px 12px;font-size:13px;font-weight:800;color:#1e293b}
.ct{max-width:480px;margin:0 auto;padding:12px}
.card{background:#fff;border-radius:22px;padding:14px;margin-bottom:12px;box-shadow:0 3px 10px rgba(15,23,42,.06)}
.league{background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;border-radius:22px;padding:14px;margin-bottom:12px}
.l-row{display:flex;justify-content:space-between;background:rgba(255,255,255,.18);padding:8px 12px;border-radius:14px;margin-top:6px;font-weight:800;font-size:14px}
.s-row{background:#fff;border-radius:20px;padding:12px;margin-bottom:10px;display:flex;align-items:center;gap:12px;box-shadow:0 2px 8px rgba(0,0,0,.05)}
.s-ico{width:52px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0}
.p-bar{background:#e2e8f0;height:15px;border-radius:99px;overflow:hidden;margin-top:6px;position:relative}
.p-fill{background:linear-gradient(90deg,#22c55e,#16a34a);height:100%;transition:.3s}
.p-txt{position:absolute;inset:0;text-align:center;font-size:10.5px;font-weight:800;line-height:15px;color:#0f172a}
.b-nav{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);padding:6px 0 8px;z-index:30}
.n-it{text-align:center;font-size:11px;font-weight:700;color:#64748b}.n-it.act{color:#2563eb}.n-it div{font-size:22px}
.ov{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;text-align:center}
.bt-red{width:100%;padding:14px;border:none;border-radius:18px;background:linear-gradient(90deg,#f43f5e,#fb7185);color:#fff;font-size:16px;font-weight:800}
.bt-blue{width:100%;padding:14px;border:none;border-radius:16px;background:linear-gradient(90deg,#4f46e5,#2563eb);color:#fff;font-size:16px;font-weight:800;margin-top:8px}
.t-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}
.t-btn{background:#fff;border:2px solid #cbd5e1;border-radius:16px;padding:12px 8px;text-align:center;font-weight:800}
.op{width:100%;text-align:left;padding:12px 14px;margin-bottom:8px;border-radius:14px;border:2px solid #e2e8f0;background:#f8fafc;font-size:15px;font-weight:700}
.op.sel{border-color:#2563eb;background:#eff6ff;color:#1d4ed8}.op.ok{border-color:#16a34a;background:#dcfce7;color:#15803d}.op.bad{border-color:#dc2626;background:#fee2e2;color:#b91c1c}
.in{width:100%;padding:13px;border-radius:14px;border:2px solid #94a3b8;font-size:16px;margin-bottom:10px}
.c-ans{min-height:46px;background:#f1f5f9;border:2px dashed #94a3b8;border-radius:14px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.c-pool{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px}
.cube{background:#2563eb;color:#fff;padding:8px 12px;border-radius:12px;font-weight:800;font-size:15px}
.cube.used{opacity:.3}.cube.ans-c{background:#f59e0b}
.res-item{padding:9px;border-radius:12px;margin-bottom:7px;font-size:13px;border-left:5px solid #ccc;background:#f8fafc}
.r-ok{border-left-color:#16a34a;background:#f0fdf4}.r-bad{border-left-color:#dc2626;background:#fef2f2}
</style></head><body>"""
open(f"{base}/assets/index.html", "w", encoding="utf-8").write(css)
print("✅ Блок 1 готов!")
