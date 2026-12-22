#!/bin/bash
# bash werkzeug/hochladen.sh FERTIG.mp4 kurzname   (im Hauptordner des Repositorys aufrufen)
# Verkleinert den Clip, legt ihn in den Zweig „clips“ (nur die letzten 24, ohne Verlauf, damit das Repository klein bleibt) und gibt den Link für Metricool aus.
# Metricool kopiert das Video beim Einplanen, danach darf es hier verschwinden.
set -e
N=$(TZ=Europe/Berlin date +%F)_$2.mp4;H=$(git config --get remote.origin.url);W=$(mktemp -d)
ffmpeg -y -loglevel error -i "$1" -c:v libx264 -crf 23 -preset medium -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a copy -movflags +faststart $W/$N
cd $W; git init -q -b clips a; cd a; git remote add origin "$H"; git fetch -q --depth 1 origin clips 2>/dev/null && git checkout -q FETCH_HEAD -- . || true
mv ../$N .; ls -1t *.mp4 | tail -n +25 | xargs -r rm -f --; git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Aktuelle Clips"; git push -q -f origin clips
ls -lh $N | awk '{print $5}'; U=https://raw.githubusercontent.com/h8t3gaming-dev/dustin/clips/$N; curl -sSIL $U | grep -i content-length; echo $U
