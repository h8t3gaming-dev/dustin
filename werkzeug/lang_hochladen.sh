#!/bin/bash
# bash lang_hochladen.sh DATEI name  -> legt ein langes Video in den Zweig "lang" (wird nicht automatisch gelöscht) und gibt den Link aus
set -e
D=$(mktemp -d); U=$(git -C /home/claude/dustin remote get-url origin)
git clone -q --depth 1 --branch lang "$U" $D 2>/dev/null || { git init -q -b lang $D; git -C $D remote add origin "$U"; }
cp "$1" $D/$2.mp4; cd $D; git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "$2"; git push -q origin lang
echo https://raw.githubusercontent.com/h8t3gaming-dev/dustin/lang/$2.mp4; rm -rf $D
