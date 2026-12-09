#!/bin/bash
# Startet einen lokalen Webserver fuer die Offline-Spiegelung der Kursseite.
# Die Foliendateien der Vorlesungen verweisen auf absolute Pfade
# (/thm_wk-1208_softwaretechnik/...), deshalb braucht der Browser diesen Server.
cd "$(dirname "$0")" || exit 1
PORT=8765
echo "THM Softwaretechnik, Offline-Spiegelung"
echo "Startseite: http://127.0.0.1:$PORT/thm_wk-1208_softwaretechnik/"
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null' EXIT
sleep 1
open "http://127.0.0.1:$PORT/thm_wk-1208_softwaretechnik/"
echo "Beenden mit Strg+C."
wait $PID
