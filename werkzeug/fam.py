# Familie, alles gratis (Dustin 26.12.: keine Credits mehr). baue(Z,ordner,ende)  Z=[(figur,untertitel,aussprache|None,pause)]
# figur: m Schnulli, k Kevin, f Mama, o Oma, j Opa, d Ding (tief)
import os,json,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
import stimmen,frau
from stimmen import mann,C,fluessig
sr=44100
def hoch(y,h):return resample_poly(y,1000,int(1000*h))
def sag(s,x,tm=.93):
    C.length_scale=tm;x=x.replace('Kevin','Kewwin') if s not in 'fo' else x
    if s=='m':return mann(x)
    if s=='k':return frau.say(x,5,1.08)  # neue Kevin-Stimme 28.12.
    if s=='f':
        import mama;return mama.say(x,1.0)  # deutsche Muttersprachlerin seit 2.1.2027, kein Akzent
    if s=='o':return frau.say(x,4,1.0)
    if s=='j':return frau.say(x,8,.95)
    if s=='d':C.length_scale=tm*.93;return resample_poly(mann(x),110,100)
# Beste Fassung wählen: jeden Satz bis zu 5-mal sprechen, die Spracherkennung entscheidet (30.12.2026)
_r=None
def hoere(y):
    global _r
    import sherpa_onnx as so
    if _r is None:
        w='sherpa-onnx-whisper-small/small-';_r=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de',num_threads=2)
    s=_r.create_stream();z=np.zeros(int(.15*sr));s.accept_waveform(16000,resample_poly(np.r_[z,y,z],160,441).astype('float32'));_r.decode_stream(s);return s.result.text
def beste(s,x,ziel,n=5):
    import re,difflib
    k=lambda t:re.sub(r'[^a-zäöüß0-9]','',t.lower());B=(-1,None,'')
    for _ in range(n):
        y=sag(s,x);h=hoere(y);q=max(difflib.SequenceMatcher(None,k(h),k(t)).ratio() for t in ziel)
        if q>B[0]:B=(q,y,h)
        if q>.985:break
    print(' ',round(B[0],2),ziel[0],'' if B[0]>.985 else '=> '+B[2]);return B[1]
def baue(Z,o,ende,start=.08):
    os.makedirs(o,exist_ok=True);A=[np.zeros(int(start*sr))];p=len(A[0]);T=[]
    for s,u,a,g in Z:
        y=beste(s,a or u,[u,a or u]);k=np.where(abs(y)>.012)[0];y=fluessig(y[max(0,k[0]-300):k[-1]+900]);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
        T.append(dict(sp=s,sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));z=np.zeros(int(g*sr));A+=[y,z];p+=len(y)+len(z)
    v=np.concatenate(A+[np.zeros(int(ende*sr))]);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open(o+'/t.json','w'),ensure_ascii=False)
    subprocess.run(['python3','../lip.py'],cwd=o,check=True);subprocess.run(['cp','e028/k.html',o+'/k.html']);print(o,round(len(v)/sr,1),[(i,round(x['b']-x['a'],2)) for i,x in enumerate(T)])
