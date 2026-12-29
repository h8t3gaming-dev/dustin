python3 shotq.py 'hebel?q' r 0 2279 a_quer.mp4 & python3 shotq.py 'hebel?q' r 2279 4558 b_quer.mp4 & wait
cd hebel; printf 'file a_quer.mp4\nfile b_quer.mp4\n'>l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart quer.mp4; echo fertig > fertig.txt
