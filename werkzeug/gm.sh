cd /home/claude/w
N=$(python3 -c "import soundfile as s;print(int(s.info('mining/mix.wav').duration*30))");H=$((N/2))
for f in '' '?q'; do o=hoch; [ -n "$f" ] && o=quer
python3 shotq.py "mining$f" r 0 $H a_$o.mp4 & python3 shotq.py "mining$f" r $H $N b_$o.mp4 & wait
printf "file a_$o.mp4\nfile b_$o.mp4\n" > mining/l_$o.txt
ffmpeg -y -loglevel error -f concat -i mining/l_$o.txt -i mining/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart mining/$o.mp4; echo fertig $o $(date +%T); done
