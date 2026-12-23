# python3 asr_clip.py ORDNER  -> hört die fertige Mischung (clip.mp4) in 25-s-Stücken ab
import sys,subprocess,sherpa_onnx as so,soundfile as sf
o=sys.argv[1];subprocess.run(f'ffmpeg -y -loglevel error -i {o}/clip.mp4 -ar 16000 -ac 1 {o}/m.wav',shell=True)
m='sherpa-onnx-whisper-small/small-';r=so.OfflineRecognizer.from_whisper(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',tokens=m+'tokens.txt',language='de',num_threads=2)
a,sr=sf.read(o+'/m.wav',dtype='float32')
for i in range(0,len(a),25*sr):
    s=r.create_stream();s.accept_waveform(16000,a[i:i+25*sr]);r.decode_stream(s);print(s.result.text)
print('Pegel',abs(a).max())
