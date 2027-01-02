#!/bin/bash
# bash werkzeug/hochladen.sh FERTIG.mp4 kurzname   (im Hauptordner des Repositorys aufrufen)
# Verkleinert den Clip, legt ihn in den Zweig „clips“ (nur die letzten 24, ohne Verlauf, damit das Repository klein bleibt) und gibt den Link für Metricool aus.
# Metricool kopiert das Video beim Einplanen, danach darf es hier verschwinden.
set -e
N=$(TZ=Europe/Berlin date +%F)_$2.mp4;H=$(git config --get remote.origin.url);W=$(mktemp -d);R=$(pwd)
ffmpeg -y -loglevel error -i "$1" -c:v libx264 -crf 23 -preset medium -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a copy -movflags +faststart $W/$N
cd $W; git init -q -b clips a; cd a; git remote add origin "$H"; git fetch -q --depth 1 origin clips 2>/dev/null && git checkout -q FETCH_HEAD -- . || true
mv ../$N .
# Aufräumen auf 24 Clips: nie den neuen und nie einen, der in youtube_nacht.json oder tiktok_warteliste.json noch gebraucht wird, sonst die ältesten nach Datum im Namen
python3 - "$R" "$N" <<'PY'
import glob,json,os,re,sys
r,n=sys.argv[1:];b={n}
for d in('youtube_nacht.json','tiktok_warteliste.json','tiktok_lang.json'):
    p=os.path.join(r,d)
    if os.path.exists(p):
        q=json.load(open(p))
        for x in(q if isinstance(q,list) else [q]):
            if not(isinstance(x,dict) and x.get('status')=='fertig'):b|=set(re.findall(r'[\w.-]+\.mp4',json.dumps(x,ensure_ascii=False)))
f=sorted(glob.glob('*.mp4'));import datetime;g=str(datetime.date.fromisoformat(n[:10])-datetime.timedelta(days=4));w=[x for x in f if x not in b and x[:10]<g]  # die letzten 4 Tage immer behalten, sie können noch bei Zernio geplant sein
for x in w[:max(0,len(f)-24)]:os.remove(x);print('entfernt',x)
PY
git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Aktuelle Clips"; git push -q -f origin clips
ls -lh $N | awk '{print $5}'; U=https://raw.githubusercontent.com/h8t3gaming-dev/dustin/clips/$N; curl -sSIL $U | grep -i content-length; echo $U
cd /; rm -rf "$W"
