# bash gk/go.sh  (in /home/claude/w) rendert das Querformat in 4 Teilen
N=$(python3 -c "import soundfile as s;print(int(s.info('gk/mix.wav').duration*30))"); rm -f gk/fertig.txt gk/l.txt
for i in 0 1 2 3; do python3 shotq.py 'gk?q' r $((N*i/4)) $((N*(i+1)/4)) t$i.mp4 & echo "file t$i.mp4" >> gk/l.txt; done; wait
cd gk; ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart quer.mp4 && echo fertig > fertig.txt
