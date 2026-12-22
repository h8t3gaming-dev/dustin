#!/bin/bash
# bash go.sh ORDNER  -> ORDNER/clip.mp4 (braucht ORDNER/mix.wav und Server auf 8125)
O=$1;N=$(python3 -c "import soundfile as s;print(int(s.info('$O/mix.wav').duration*30))");H=$((N/2))
python3 shot.py $O r 0 $H a.mp4 & python3 shot.py $O r $H $N b.mp4 & wait
cd $O;printf "file a.mp4\nfile b.mp4\n">l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart clip.mp4;echo fertig $O
