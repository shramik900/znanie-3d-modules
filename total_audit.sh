#!/data/data/com.termux/files/usr/bin/bash
RED='\033[1;31m'
GRN='\033[1;32m'
YLW='\033[1;33m'
RST='\033[0m'

echo -e "${YLW}=== ЭТАП 1: ПРОВЕРКА ВСЕГО КОДА И СИНХРОНИЗАЦИЯ С GITHUB ===${RST}"
bash ~/autofix.sh || { echo -e "${RED}❌ Ошибка на этапе проверки кода!${RST}"; exit 1; }

echo -e "${YLW}=== ЭТАП 2: СБОРКА И ПРОВЕРКА ПОДПИСИ ОБОИХ APK ===${RST}"
python ~/doctor_v240.py || { echo -e "${RED}❌ Ошибка сборки APK!${RST}"; exit 1; }

echo -e "${YLW}=== ЭТАП 3: СКВОЗНОЙ РОБОТ-ТЕСТ ОБОИХ ПРИЛОЖЕНИЙ НА ЭКРАНЕ ===${RST}"
bash ~/master_robot.sh

echo -e "${GRN}🏆 ТОТАЛЬНАЯ ПРОВЕРКА КОДА, СБОРКИ И ОБОИХ ПРИЛОЖЕНИЙ ЗАВЕРШЕНА!${RST}"
