import os

idx_path = os.path.expanduser("~/everest_app/assets/index.html")
html = open(idx_path, "r", encoding="utf-8").read()

theme_css = """
body.theme-rl{background:linear-gradient(180deg,#2d1115 0%,#581c2c 50%,#7c2d12 100%)}
body.theme-env{background:linear-gradient(180deg,#052e16 0%,#065f46 50%,#0e7490 100%)}
.t-btn.rl-card{background:linear-gradient(135deg,rgba(251,113,133,.25),rgba(251,146,60,.15));border-color:rgba(253,186,116,.45)}
.t-btn.env-card{background:linear-gradient(135deg,rgba(52,211,153,.25),rgba(14,165,233,.15));border-color:rgba(110,231,183,.45)}
"""

if "theme-rl" not in html:
    html = html.replace("</style>", theme_css + "\n</style>")
    open(idx_path, "w", encoding="utf-8").write(html)
print("✅ Цветовые темы добавлены в index.html")
