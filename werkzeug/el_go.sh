O=$1;N=$(python3 -c "import soundfile as s;print(int(s.info('$O/mix.wav').duration*30))");H=$((N/2))
python3 shot.py $O r 0 $H a.mp4 & python3 shot.py $O r $H $N b.mp4 & wait
cd $O;printf "file a.mp4\nfile b.mp4\n">l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -crf 22 -preset fast -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart roh.mp4;echo fertig $O
