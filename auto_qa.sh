#!/data/data/com.termux/files/usr/bin/bash
RED='\033[1;31m'
GRN='\033[1;32m'
YLW='\033[1;33m'
RST='\033[0m'

APK=$(ls -t /sdcard/Download/Znanie_3D_Final/Znanie_3D_Child_v*.apk | head -n 1)
PKG="ru.everest.olymp"

echo -e "${YLW}🚀 1. Тихая установка через root: $APK${RST}"
su -c "pm install -r -g '$APK'" || { echo -e "${RED}❌ Ошибка установки!${RST}"; exit 1; }

echo -e "${YLW}🧹 2. Очистка старых логов и запуск приложения...${RST}"
su -c "logcat -c"
su -c "monkey -p $PKG -c android.intent.category.LAUNCHER 1" >/dev/null 2>&1
sleep 3

echo -e "${YLW}🤖 3. Робот проверяет нажатия и свайпы (300 действий)...${RST}"
su -c "monkey -p $PKG --pct-touch 55 --pct-motion 35 --pct-nav 10 --throttle 120 -v 300" > ~/qa_monkey.log 2>&1

if grep -qE "CRASH|ANR|Exception" ~/qa_monkey.log; then
    echo -e "${RED}💥 НАЙДЕН ВЫЛЕТ ИЛИ ЗАВИСАНИЕ:${RST}"
    grep -A 15 -E "CRASH|ANR|Exception" ~/qa_monkey.log
else
    echo -e "${GRN}✅ Тест 300 свайпов и нажатий пройден без вылетов!${RST}"
fi

echo -e "${YLW}🔍 4. Проверка JS-ошибок WebView в logcat...${RST}"
JS_ERR=$(su -c "logcat -d chromium:E WebView:E *:S" | grep -iE "Uncaught|Error|SyntaxError")
if [ -n "$JS_ERR" ]; then
    echo -e "${RED}❌ Найдены ошибки JS внутри приложения:\n$JS_ERR${RST}"
else
    echo -e "${GRN}✅ Ошибок JavaScript в интерфейсе не обнаружено!${RST}"
fi
