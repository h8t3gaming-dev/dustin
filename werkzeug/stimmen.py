# Gemeinsame Sprachausgabe: bau(S, ordner, ende) mit S=[(sprecher 'm'/'f', untertitel, aussprache|None, pause_danach, szene?)]
# schreibt voice.wav (44100 Hz), t.json; Feld 'sp' = Sprecher, 'sc' = Szene
import numpy as np,soundfile as sf,json,os
from scipy.signal import resample_poly
d='vits-piper-de_DE-thorsten-high/'
from piper import PiperVoice,SynthesisConfig
import frau
V=PiperVoice.load(d+'de_DE-thorsten-high.onnx',config_path=d+'de_DE-thorsten-high.onnx.json');C=SynthesisConfig(length_scale=1.0,noise_scale=.6,noise_w_scale=.7);sr=44100
from aussprache import aus
def mann(x):
    x=x if '[[' in x else aus(x)
    return resample_poly(np.concatenate([c.audio_float_array for c in V.synthesize(x,syn_config=C)]),2,1)
def fluessig(y,mx=.11):
    # Atempausen im Satz auf höchstens mx Sekunden kürzen, weich überblendet
    h=220;e=np.array([np.sqrt((y[i:i+h]**2).mean()) for i in range(0,len(y)-h,h)]);st=e<.035*np.percentile(e,95)*2;out=[];i=0;n=len(st);last=0
    while i<n:
        if st[i]:
            j=i
            while j<n and st[j]:j+=1
            if (j-i)*h/sr>mx and i>0 and j<n:
                k=int(mx*sr/2);a=y[last:i*h+k].copy();f=min(200,len(a));a[-f:]*=np.linspace(1,0,f);out.append(a);last=j*h-k;y=y.copy();y[last:last+200]*=np.linspace(0,1,200)
            i=j
        else:i+=1
    return np.concatenate(out+[y[last:]])
def bau(S,o,ende=2,start=.08,tempo_m=.93,tempo_f=1.08):
    # Pausen klein halten (0.05 bis 0.15), nur vor Pointen mehr
    C.length_scale=tempo_m
    os.makedirs(o,exist_ok=True);A=[np.zeros(int(start*sr))];p=len(A[0]);T=[]
    for x in S:
        w,u,a,g=x[:4];y=mann(a or u) if w=='m' else frau.say(a or u,sp=tempo_f)
        k=np.where(abs(y)>.012)[0];y=fluessig(y[max(0,k[0]-300):k[-1]+900]);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
        T.append(dict(sp=w,sc=x[4] if len(x)>4 else 0,txt=u,a=p/sr,b=(p+len(y))/sr));z=np.zeros(int(g*sr));A+=[y,z];p+=len(y)+len(z)
    v=np.concatenate(A+[np.zeros(int(ende*sr))]);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open(o+'/t.json','w'),ensure_ascii=False)
    for i,x in enumerate(T):print(i,x['sp'],x['sc'],round(x['a'],2),round(x['b'],2),x['txt'])
    print('Länge',round(len(v)/sr,1))
