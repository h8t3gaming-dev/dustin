import sherpa_onnx as so,soundfile as sf,json,sys,re,difflib
from scipy.signal import resample_poly
m='sherpa-onnx-whisper-small/small-';r=so.OfflineRecognizer.from_whisper(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',tokens=m+'tokens.txt',language='de',num_threads=1)
nrm=lambda s:re.sub(r'[^a-zäöüß0-9 ]','',s.lower())
for n in sys.argv[1:]:
    for x in json.load(open(f'lang/{n}/z.json')):
        a,sr=sf.read(f'lang/{n}/{x["i"]:03d}.wav');s=r.create_stream();s.accept_waveform(16000,resample_poly(a,160,441).astype('float32'));r.decode_stream(s);h=s.result.text
        q=difflib.SequenceMatcher(None,nrm(x['txt']),nrm(h)).ratio()
        if q<.93:print(n,x['i'],round(q,2),'|',x['txt'],'=>',h)
