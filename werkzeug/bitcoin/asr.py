import sherpa_onnx as so,soundfile as sf,json,numpy as np
from scipy.signal import resample_poly
m='sherpa-onnx-whisper-small/small-';r=so.OfflineRecognizer.from_whisper(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',tokens=m+'tokens.txt',language='de',num_threads=2)
a,sr=sf.read('voice.wav')
for x in json.load(open('t.json')):
    s=r.create_stream();y=resample_poly(a[max(0,int((x['a']-.1)*sr)):int((x['b']+.1)*sr)],320,441);s.accept_waveform(16000,y.astype('float32'));r.decode_stream(s);print(x['txt'],'=>',s.result.text)
