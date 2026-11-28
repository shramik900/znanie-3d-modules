#!/data/data/com.termux/files/usr/bin/bash
termux-wake-lock 2>/dev/null
python ~/master_robot.py
termux-wake-unlock 2>/dev/null
