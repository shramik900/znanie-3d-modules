import os

B = os.path.expanduser("~/everest_app/assets")

# 1. Меняем цель дня с 2 на 10 в app.js
app_path = f"{B}/app.js"
if os.path.exists(app_path):
    js = open(app_path, "r", encoding="utf-8").read()
    js = js.replace("/ 2 билета", "/ 10 билетов").replace("/2 билета", "/10 билетов")
    js = js.replace("goal = 2", "goal = 10").replace("goal=2", "goal=10")
    js = js.replace("cnt >= 2", "cnt >= 10").replace("cnt>=2", "cnt>=10")
    open(app_path, "w", encoding="utf-8").write(js)

# 2. Делаем плашки "Цель дня" и "Серия" яркими и читаемыми в index.html
idx_path = f"{B}/index.html"
if os.path.exists(idx_path):
    html = open(idx_path, "r", encoding="utf-8").read()
    html = html.replace("0 / 2 билета", "0 / 10 билетов").replace("0/2 билета", "0/10 билетов")
    
    # Добавляем контрастные стили для плашек цели и серии
    contrast_css = """
    <style>
      #daily-goal, .goal-badge, [id*="goal"], [class*="goal"] {
        background: #ffffff !important;
        color: #1e293b !important;
        border: 2px solid #cbd5e1 !important;
        font-weight: 800 !important;
        padding: 6px 12px !important;
        border-radius: 12px !important;
        opacity: 1 !important;
      }
      #streak-badge, .streak-badge, [id*="streak"], [class*="streak"] {
        background: #fef3c7 !important;
        color: #b45309 !important;
        border: 2px solid #f59e0b !important;
        font-weight: 800 !important;
        padding: 6px 12px !important;
        border-radius: 12px !important;
        opacity: 1 !important;
      }
    </style>
    """
    if "contrast_css_added" not in html:
        html = html.replace("</head>", "<!-- contrast_css_added -->\n" + contrast_css + "\n</head>")
    open(idx_path, "w", encoding="utf-8").write(html)

print("✅ Цель дня изменена на 10 билетов, цвета плашек исправлены!")
