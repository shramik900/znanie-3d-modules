#!/data/data/com.termux/files/usr/bin/bash
termux-wake-lock 2>/dev/null
python ~/nonstop_guardian.py
termux-wake-unlock 2>/dev/null
