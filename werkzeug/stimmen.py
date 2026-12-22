# Gemeinsame Sprachausgabe: bau(S, ordner, ende) mit S=[(sprecher 'm'/'f', untertitel, aussprache|None, pause_danach, szene?)]
# schreibt voice.wav (44100 Hz), t.json; Feld 'sp' = Sprecher, 'sc' = Szene
import numpy as np,soundfile as sf,json,os
from scipy.signal import resample_poly
d='vits-piper-de_DE-thorsten-high/'
from piper import PiperVoice,SynthesisConfig
import frau
V=PiperVoice.load(d+'de_DE-thorsten-high.onnx',config_path=d+'de_DE-thorsten-high.onnx.json');C=SynthesisConfig(length_scale=1.0,noise_scale=.6,noise_w_scale=.7);sr=44100
def mann(x):return resample_poly(np.concatenate([c.audio_float_array for c in V.synthesize(x,syn_config=C)]),2,1)
def bau(S,o,ende=2,start=.15):
    os.makedirs(o,exist_ok=True);A=[np.zeros(int(start*sr))];p=len(A[0]);T=[]
    for x in S:
        w,u,a,g=x[:4];y=mann(a or u) if w=='m' else frau.say(a or u,sp=.94)
        k=np.where(abs(y)>.012)[0];y=y[max(0,k[0]-600):k[-1]+2000];y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
        T.append(dict(sp=w,sc=x[4] if len(x)>4 else 0,txt=u,a=p/sr,b=(p+len(y))/sr));z=np.zeros(int(g*sr));A+=[y,z];p+=len(y)+len(z)
    v=np.concatenate(A+[np.zeros(int(ende*sr))]);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open(o+'/t.json','w'),ensure_ascii=False)
    for i,x in enumerate(T):print(i,x['sp'],x['sc'],round(x['a'],2),round(x['b'],2),x['txt'])
    print('Länge',round(len(v)/sr,1))
